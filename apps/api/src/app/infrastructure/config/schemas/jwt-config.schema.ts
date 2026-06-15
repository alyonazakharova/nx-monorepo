import { z } from 'zod';

export const jwtConfigSchema = z.object({
    access: z.string().nonempty(),
    refresh: z.string().nonempty(),
});
