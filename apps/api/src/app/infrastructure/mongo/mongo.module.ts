import { DynamicModule, Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import { MongoModuleAsyncOptions } from './mongo-config';

export const MONGO_CONFIG = 'MONGO_CONFIG';

@Module({})
export class MongoModule {
    public static forRootAsync<T = unknown>(options: MongoModuleAsyncOptions<T>): DynamicModule {
        return {
            module: MongoModule,
            imports: [
                MongooseModule.forRootAsync({
                    useFactory: async (...args: T[]) => {
                        const { url } = await options.useFactory(...args);
                        return {
                            uri: url,
                        };
                    },
                    inject: options.inject || [],
                }),
            ],
            providers: [
                {
                    provide: MONGO_CONFIG,
                    useFactory: options.useFactory,
                    inject: options.inject || [],
                },
            ],
            global: true,
        };
    }
}
