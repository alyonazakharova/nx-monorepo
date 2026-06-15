import { UserTokenData } from './user-token-data.interface';

export type TokenSignPayload = Omit<UserTokenData, 'iat' | 'exp'>;
