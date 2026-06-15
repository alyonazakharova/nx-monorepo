import z from 'zod';
import { createZodDto } from 'nestjs-zod';
import { Environment, LogLevel } from './enum';
import { emailConfigSchema, jwtConfigSchema, mongoConfigSchema, telegramConfigSchema } from './schemas';

export const configSchema = z.object({
    env: z.enum(Environment),
    logLevel: z.enum(LogLevel),
    port: z.number().int().positive(),
    jwtSecrets: jwtConfigSchema,
    mongo: mongoConfigSchema,
    email: emailConfigSchema,
    telegram: telegramConfigSchema,
});

export class Config extends createZodDto(configSchema) {}
