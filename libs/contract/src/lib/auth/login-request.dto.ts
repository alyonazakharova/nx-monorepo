import { z } from 'zod';

export const loginRequestSchema = z.object({
    username: z.string().meta({ example: 'admin' }),
    password: z.string().meta({ example: 'password' }),
});

export type LoginRequest = z.infer<typeof loginRequestSchema>;
