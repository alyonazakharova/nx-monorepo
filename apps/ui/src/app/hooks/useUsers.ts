import { CreateUserDto, UpdateUserDto, UserDto } from '@project/contract';
import { useState, useEffect, useCallback } from 'react';
import axiosInstance from '../axiosInstance';

export const useUsers = () => {
    const [users, setUsers] = useState<UserDto[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const loadUsers = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);
            const response = await axiosInstance.get('/users');
            const data = response.data;
            setUsers(data);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to load users');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadUsers();
    }, [loadUsers]);

    const createUser = async (userData: CreateUserDto) => {
        setLoading(true);
        try {
            await axiosInstance.post('/users', userData);
            await loadUsers();
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to create user');
        } finally {
            setLoading(false);
        }
    };

    const updateUser = async (id: number, userData: UpdateUserDto) => {
        setLoading(true);
        try {
            await axiosInstance.patch(`/users/${id}`, userData);
            await loadUsers();
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to update user');
        } finally {
            setLoading(false);
        }
    };

    const deleteUser = async (id: number) => {
        setLoading(true);
        try {
            await axiosInstance.delete(`/users/${id}`);
            await loadUsers();
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to delete user');
        } finally {
            setLoading(false);
        }
    };

    return { users, loading, error, createUser, updateUser, deleteUser, reload: loadUsers };
};
