import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Request } from 'src/app/domain/auth/express';
import { ExtractJwt, Strategy } from 'passport-jwt';

import { Config } from '../../../infrastructure/config/config';
import { StrategyType, Token } from '../enums';
import { UserTokenData } from '../interfaces';

@Injectable()
export class JwtAccessStrategy extends PassportStrategy(Strategy, StrategyType.ACCESS) {
    public constructor(config: Config) {
        super({
            jwtFromRequest: ExtractJwt.fromExtractors([
                (request: Request) => {
                    const token = request.cookies?.[Token.ACCESS] as string | null;
                    return token;
                },
            ]),
            ignoreExpiration: false,
            secretOrKey: config.jwtSecrets.access,
        });
    }

    public validate(payload: UserTokenData): UserTokenData {
        // Возвращает то что попадает в req.user/@CurrentUser
        return payload;
    }
}
