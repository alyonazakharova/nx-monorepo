import { LoginRequestDto, LoginResponseDto } from '@project/contract';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080';

export class AuthService {
    static async login(credentials: LoginRequestDto): Promise<LoginResponseDto> {
        const response = await fetch(`${API_URL}/auth/login`, {
            method: 'POST',
            credentials: 'include',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(credentials),
        });

        if (!response.ok) {
            const error = await response.json().catch(() => ({}));
            throw new Error(error.message || 'Login failed');
        }

        return response.json();
    }

    static async logout(): Promise<void> {
        await fetch(`${API_URL}/auth/logout`, {
            method: 'POST',
            credentials: 'include',
        });
    }

    static async refreshToken(token: string): Promise<{ token: string }> {
        const response = await fetch(`${API_URL}/auth/refresh`, {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });

        if (!response.ok) {
            throw new Error('Token refresh failed');
        }

        return response.json();
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    static async getCurrentUser(token: string): Promise<any> {
        const response = await fetch(`${API_URL}/auth/me`, {
            method: 'GET',
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });

        if (!response.ok) {
            throw new Error('Failed to get user');
        }

        return response.json();
    }
}
