import { Module } from '@nestjs/common';
import { ConfigModule } from './config/config.module';
import { LoggerModule } from './logger/logger.module';
import { MongoModule } from './mongo/mongo.module';
import { Config } from './config/config';

@Module({
    imports: [
        ConfigModule,
        LoggerModule,
        MongoModule.forRootAsync<Config>({
            useFactory: (config: Config) => ({ url: config.mongo.uri }),
            inject: [Config],
        }),
    ],
})
export class InfrastructureModule {}
