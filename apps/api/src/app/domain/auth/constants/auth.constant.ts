import { CookieOptions } from 'express';

export const localCookieOptions: CookieOptions = {
    sameSite: 'lax',
    secure: false,
    httpOnly: true,
};

export const cookieOptions: CookieOptions = {
    sameSite: 'none',
    secure: true,
    httpOnly: true,
};
