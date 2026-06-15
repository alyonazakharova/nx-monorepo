import z from 'zod';

export const telegramConfigSchema = z.object({
    apiToken: z.string(),
});
