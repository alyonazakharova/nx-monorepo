import { Module } from '@nestjs/common';
import { LoggerModule as PinoLoggerModule } from 'nestjs-pino';
import pino from 'pino';

import { Config } from '../config/config';
import { Environment } from '../config/enum';

const pinoConfigsObj: Record<Environment, pino.LoggerOptions> = {
    prod: {},
    dev: {},
    local: {
        transport: {
            target: 'pino-pretty',
            options: {
                singleLine: true,
            },
        },
    },
};

@Module({
    imports: [
        PinoLoggerModule.forRootAsync({
            inject: [Config],
            useFactory: (config: Config) => ({
                pinoHttp: {
                    ...pinoConfigsObj[config.env],
                    level: config.logLevel,
                    serializers: {
                        req: (req) => ({
                            method: req.method,
                            url: req.url,
                            // This only logs body, not form-data
                            body: req.raw.body,
                        }),
                        res: (res) => ({
                            statusCode: res.statusCode,
                        }),
                    },
                },
                forRoutes: ['*'],
            }),
        }),
    ],
})
export class LoggerModule {}
