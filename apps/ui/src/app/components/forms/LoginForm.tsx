import { zodResolver } from '@hookform/resolvers/zod';
import { Eye, EyeOff } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Alert, Button, Card, Container, Form, FormControl, FormGroup, FormLabel } from 'react-bootstrap';
import { useForm } from 'react-hook-form';
import { useAuth } from '../../hooks/useAuth';
import { LoginRequest, loginRequestSchema } from '@project/contract';

export default function LoginForm() {
    const { login, isLoading, error, clearError } = useAuth();
    const [showPassword, setShowPassword] = useState(false);
    const passwordRef = useRef<HTMLInputElement>(null);

    const {
        register,
        handleSubmit,
        formState: { errors, isValid, isDirty },
        reset,
        watch,
    } = useForm<LoginRequest>({
        resolver: zodResolver(loginRequestSchema),
        mode: 'onChange',
        defaultValues: {
            username: '',
            password: '',
        },
    });

    // Watch form values to determine if submit button should be enabled
    const formValues = watch();
    const canSubmit =
        isValid &&
        isDirty &&
        formValues.username?.trim() !== '' &&
        formValues.password?.trim() !== ''

    useEffect(() => {
        return () => {
            clearError();
            reset();
        };
    }, [clearError, reset]);

    const onSubmit = async (data: LoginRequest) => {
        try {
            await login(data);
            // Login successful - form will be unmounted by navigation
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
        } catch (err: any) {
            console.error('Login error:', err);
        }
    };

    const handleUsernameKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            passwordRef.current?.focus();
        }
    };

    // Register password field separately to get the ref
    const { ref: passwordRegisterRef, ...passwordRegister } = register('password');

    return (
        <div
            className="d-flex align-items-center justify-content-center"
            style={{
                minHeight: '100vh',
                background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
            }}
        >
            <Container style={{ maxWidth: '480px' }}>
                <Card
                    className="border-0 shadow-lg"
                    style={{
                        backgroundColor: '#25273c',
                        borderRadius: '16px',
                    }}
                >
                    <Card.Body className="p-5">
                        <div style={{ marginBottom: '1rem' }}>
                            {error && (
                                <Alert
                                    variant="danger"
                                    dismissible
                                    onClose={clearError}
                                    className="mb-0"
                                    style={{
                                        backgroundColor: 'rgba(239, 68, 68, 0.15)',
                                        border: '1px solid rgba(239, 68, 68, 0.3)',
                                        color: '#fca5a5',
                                        borderRadius: '8px',
                                    }}
                                >
                                    {error}
                                </Alert>
                            )}
                        </div>

                        <Form onSubmit={handleSubmit(onSubmit)}>
                            <>
                                <FormGroup className="mb-3">
                                    <FormLabel className="text-white-50 mb-2 ms-2">Логин</FormLabel>
                                    <FormControl
                                        type="text"
                                        placeholder="Введите логин"
                                        autoComplete="username"
                                        {...register('username')}
                                        onKeyDown={handleUsernameKeyDown}
                                        isInvalid={!!errors.username}
                                        disabled={isLoading}
                                        style={{
                                            backgroundColor: '#1f2132',
                                            border: '1px solid #2a2a3e',
                                            color: 'white',
                                            padding: '0.75rem',
                                            borderRadius: '8px',
                                        }}
                                        className="form-control-dark"
                                    />
                                    <FormControl.Feedback type="invalid">
                                        {errors.username?.message}
                                    </FormControl.Feedback>
                                </FormGroup>

                                <FormGroup className="mb-4">
                                    <FormLabel className="text-white-50 mb-2 ms-2">Пароль</FormLabel>
                                    <div className="position-relative">
                                        <FormControl
                                            {...passwordRegister}
                                            ref={(e) => {
                                                passwordRegisterRef(e);
                                                passwordRef.current = e;
                                            }}
                                            type={showPassword ? 'text' : 'password'}
                                            placeholder="Введите пароль"
                                            autoComplete="current-password"
                                            isInvalid={!!errors.password}
                                            disabled={isLoading}
                                            style={{
                                                backgroundColor: '#1f2132',
                                                border: '1px solid #2a2a3e',
                                                color: 'white',
                                                padding: '0.75rem',
                                                paddingRight: '3rem',
                                                borderRadius: '8px',
                                            }}
                                            className="form-control-dark"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            disabled={isLoading}
                                            className="border-0 bg-transparent position-absolute"
                                            style={{
                                                right: '0.75rem',
                                                top: '50%',
                                                transform: 'translateY(-50%)',
                                                cursor: 'pointer',
                                                color: '#6b7280',
                                                padding: '0.25rem',
                                                display: 'flex',
                                                alignItems: 'center',
                                            }}
                                            aria-label={showPassword ? 'Скрыть пароль' : 'Показать пароль'}
                                        >
                                            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                        </button>
                                        <FormControl.Feedback type="invalid">
                                            {errors.password?.message}
                                        </FormControl.Feedback>
                                    </div>
                                </FormGroup>
                            </>

                            <div className="d-grid gap-2">
                                <Button
                                    type="submit"
                                    disabled={!canSubmit || isLoading}
                                    className="border-0 py-3 fw-semibold"
                                    style={{
                                        background:
                                            canSubmit && !isLoading
                                                ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                                                : 'linear-gradient(135deg, #4a5568 0%, #4a5568 100%)',
                                        borderRadius: '8px',
                                        transition: 'all 0.2s ease',
                                        cursor: canSubmit && !isLoading ? 'pointer' : 'not-allowed',
                                    }}
                                    onMouseOver={(e) => {
                                        if (!isLoading && canSubmit) {
                                            e.currentTarget.style.transform = 'translateY(-1px)';
                                            e.currentTarget.style.boxShadow = '0 8px 20px rgba(102, 126, 234, 0.4)';
                                        }
                                    }}
                                    onMouseOut={(e) => {
                                        e.currentTarget.style.transform = 'translateY(0)';
                                        e.currentTarget.style.boxShadow = 'none';
                                    }}
                                >
                                    {isLoading ? (
                                        <>
                                            <span className="spinner-border spinner-border-sm me-2" />
                                            {'Вход...'}
                                        </>
                                    ) : 'Войти'}
                                </Button>
                            </div>
                        </Form>
                    </Card.Body>
                </Card>

                <style>{`
                    .form-control-dark:focus {
                        background-color: #1f2132 !important;
                        border-color: #667eea !important;
                        color: white !important;
                        box-shadow: 0 0 0 0.2rem rgba(102, 126, 234, 0.25) !important;
                    }

                    .form-control-dark::placeholder {
                        color: #6b7280;
                    }

                    .form-control-dark:disabled {
                        opacity: 0.6;
                    }
                    
                    .position-relative button:hover:not(:disabled) {
                        color: #9ca3af !important;
                    }
                `}</style>
            </Container>
        </div>
    );
}
