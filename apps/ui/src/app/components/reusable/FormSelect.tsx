import { Form } from "react-bootstrap";

interface Option {
    id: number | string;
    name: string;
}

interface FormSelectProps<T extends Option> {
    label: string;
    value: number | string | null;
    options: T[];
    required?: boolean;
    disabled?: boolean;
    loading?: boolean;
    error?: string;
    placeholder?: string;
    onChange: (value: number | null) => void;
    valueType?: 'number' | 'string';
}

export default function FormSelect<T extends Option>({
    label,
    value,
    options,
    required = false,
    disabled = false,
    loading = false,
    error,
    placeholder = '--- Выберите опцию ---',
    onChange,
    valueType = 'number'
}: FormSelectProps<T>) {
    const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const val = e.target.value;
        if (!val) {
            onChange(null);
            return;
        }
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        onChange(valueType === 'number' ? Number(val) : val as any);
    };

    return (
        <Form.Group className="mb-3">
            <Form.Label className="text-white">
                {label} {required && <span className="text-danger">*</span>}
            </Form.Label>
            {loading ? (
                <div className="text-white-50">Loading...</div>
            ) : (
                <>
                    <Form.Select
                        value={value ?? ''}
                        onChange={handleChange}
                        required={required}
                        disabled={disabled}
                        isInvalid={!!error}
                        style={{
                            backgroundColor: '#3a4047',
                            color: 'white',
                            border: '1px solid #6c757d'
                        }}
                    >
                        <option value="">{placeholder}</option>
                        {options.map(option => (
                            <option key={option.id} value={option.id}>
                                {option.name}
                            </option>
                        ))}
                    </Form.Select>
                    {error && (
                        <small className="text-danger d-block mt-1">{error}</small>
                    )}
                </>
            )}
        </Form.Group>
    );
}
