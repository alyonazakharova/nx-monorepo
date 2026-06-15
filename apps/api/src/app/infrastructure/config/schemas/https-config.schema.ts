import z from 'zod';

export const httpsConfigSchema = z.object({
    key: z.string().nonempty(),
    cert: z.string().nonempty(),
    ca: z.string().nonempty(),
});
