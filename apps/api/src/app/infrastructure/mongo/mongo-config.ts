import { Type } from '@nestjs/common';

export type MongoConfig = {
    url: string;
};

export interface MongoModuleAsyncOptions<T = unknown> {
    useFactory: (...args: T[]) => Promise<MongoConfig> | MongoConfig;
    inject?: Array<Type<unknown> | string | symbol>;
}
