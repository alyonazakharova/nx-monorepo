import z from 'zod';

export const emailConfigSchema = z.object({
    host: z.string().nonempty(),
    port: z.number().int().positive(),
    user: z.string().nonempty(),
    password: z.string().nonempty(),
});
