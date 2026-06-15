/* eslint-disable @typescript-eslint/no-explicit-any */
export interface UserTokenData {
    iat?: any;
    exp?: any;
    /** User id */
    sub: string;
    username: string;
    role: string;
}
