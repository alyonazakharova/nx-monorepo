import z from 'zod';

export const mongoConfigSchema = z.object({
    uri: z.url(),
});
