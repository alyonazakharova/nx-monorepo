import type { CookieOptions } from 'express';

import { Environment } from '../../../infrastructure/config/enum';
import { cookieOptions, localCookieOptions } from '../constants';

export function setCookieOptions(env: Environment): CookieOptions {
    return env === Environment.LOCAL ? localCookieOptions : cookieOptions;
}
