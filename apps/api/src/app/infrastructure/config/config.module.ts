import { Global, Module } from '@nestjs/common';

import { Config, configSchema } from './config';
import { plainConfig } from './plain-config';
import { $ZodIssue } from 'zod/v4/core';

@Global()
@Module({
    providers: [
        {
            provide: Config,
            useFactory: () => {
                const result = configSchema.safeParse(plainConfig);
                if (!result.success) {
                    const formattedErrors = ConfigModule.formatErrors(result.error.issues);
                    throw new Error(`Configuration validation failed:\n${formattedErrors}`);
                }
                return result.data;
            },
        },
    ],
    exports: [Config],
})
export class ConfigModule {
    static formatErrors(errors: $ZodIssue[]) {
        return errors
            .map((err) => {
                const path = err.path.join('.');
                const message = err.message;
                return `Path: "${path}", Error: ${message}`;
            })
            .join('\n');
    }
}
