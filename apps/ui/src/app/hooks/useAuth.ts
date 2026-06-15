import { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../stores/auth-store';
import { AuthService } from '../services/auth.service';
import { LoginRequest } from '@project/contract';

export const useAuth = () => {
    const navigate = useNavigate();
    const {
        user,
        token,
        isAuthenticated,
        isLoading,
        error,
        setUser,
        logout: logoutStore,
        setLoading,
        setError,
        clearError,
    } = useAuthStore();

    const login = useCallback(
        async (credentials: LoginRequest) => {
            try {
                setLoading(true);
                clearError();

                const response = await AuthService.login(credentials);

                setUser(
                    // FIXME
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    { id: (response as any).id, username: (response as any).username, role: (response as any).role },
                    '',
                );

                navigate('/');

                return { success: true };
            } catch (err) {
                const message = err instanceof Error ? err.message : 'Login failed';
                setError(message);
                return { success: false, error: message };
            } finally {
                setLoading(false);
            }
        },
        [navigate, setUser, setLoading, setError, clearError],
    );

    const logout = useCallback(async () => {
        try {
            await AuthService.logout();
        } catch (err) {
            console.error('Logout error:', err);
        } finally {
            logoutStore();
            navigate('/login');
        }
    }, [logoutStore, navigate]);

    return {
        user,
        token,
        isAuthenticated,
        isLoading,
        error,
        login,
        logout,
        clearError,
    };
};
