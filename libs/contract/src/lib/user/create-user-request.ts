import { z } from 'zod';

export const createUserRequestSchema = z.object({
    username: z
        .email()
        .transform((value) => value.toLowerCase().trim())
        .meta({ example: 'johndoe@example.com' }),
    password: z
        .string()
        .min(6)
        .max(100)
        .meta({
            description:
                'Password longer than 6 characters containing at least one lowercase letter, one uppercase letter, one number, and one special character',
            example: 'ZXCasd123!',
        })
        .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/),
});

export type CreateUserRequestType = z.infer<typeof createUserRequestSchema>;
