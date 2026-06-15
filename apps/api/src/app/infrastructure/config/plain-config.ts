/* eslint-disable @typescript-eslint/no-non-null-assertion */
import { Config } from './config';
import 'dotenv/config';
import { Environment, LogLevel } from './enum';

export const plainConfig: Config = {
    env: process.env.ENV as Environment,
    logLevel: process.env.LOG_LEVEL as LogLevel,
    port: Number(process.env.PORT),
    jwtSecrets: {
        access: process.env.JWT_ACCESS_SECRET!,
        refresh: process.env.JWT_REFRESH_SECRET!,
    },
    mongo: {
        uri: process.env.MONGO_URI!,
    },
    email: {
        host: process.env.MAIL_HOST!,
        port: Number(process.env.MAIL_PORT),
        user: process.env.MAIL_USER!,
        password: process.env.MAIL_PASS!,
    },
    telegram: {
        apiToken: process.env.API_TOKEN!,
    },
};
