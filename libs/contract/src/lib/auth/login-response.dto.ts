import { z } from 'zod';

export const loginResponseSchema = z.object({
    username: z.string().optional().meta({ example: 'admin' }),
    role: z.string().optional().meta({ example: 'admin' }),
    twoFATokenRequired: z.boolean().optional().meta({ example: false }),
});

export type LoginResponse = z.infer<typeof loginResponseSchema>;
