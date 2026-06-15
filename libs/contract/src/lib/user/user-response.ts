import { z } from 'zod';
import { UserRole } from './enum';

export const userResponseSchema = z.object({
    login: z.email(),
    role: z.enum(UserRole),
});

export type UserResponseType = z.infer<typeof userResponseSchema>;
