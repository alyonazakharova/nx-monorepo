import { ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { TokenExpiredError } from '@nestjs/jwt';
import { AuthGuard } from '@nestjs/passport';
import type { Request, Response } from 'express';
import { PinoLogger } from 'nestjs-pino';

import { Config } from '../../../infrastructure/config/config';
import { AuthService } from '../auth.service';
import { IS_PUBLIC_KEY } from '../decorators';
import { StrategyType, Token } from '../enums';
import { UserTokenData } from '../interfaces';
import { setCookieOptions } from '../utils';

@Injectable()
export class AccessGuard extends AuthGuard(StrategyType.ACCESS) {
    public constructor(
        private readonly reflector: Reflector,
        private readonly authService: AuthService,
        private readonly logger: PinoLogger,
        private readonly config: Config,
    ) {
        super();
    }

    public override async canActivate(context: ExecutionContext): Promise<boolean> {
        const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
            context.getHandler(),
            context.getClass(),
        ]);

        const handler = context.getHandler().name;
        const controller = context.getClass().name;

        this.logger.debug(`Controller: ${controller}, Handler: ${handler}. Public: ${!!isPublic}`);

        if (isPublic) return true;
        try {
            const result = await super.canActivate(context);
            return !!result;
        } catch (e) {
            if (e instanceof TokenExpiredError) {
                const request = context.switchToHttp().getRequest<Request>();
                const response = context.switchToHttp().getResponse<Response>();
                const refreshToken = request.cookies?.[Token.REFRESH] as string;
                this.logger.info('Going to refresh token');

                const tokens = await this.authService.generateNewTokens(refreshToken);

                response.cookie(Token.ACCESS, tokens.accessToken, setCookieOptions(this.config.env));

                response.cookie(Token.REFRESH, tokens.refreshToken, setCookieOptions(this.config.env));

                request.cookies[Token.ACCESS] = tokens.accessToken;
                request.cookies[Token.REFRESH] = tokens.refreshToken;

                try {
                    const retryResult = await super.canActivate(context);
                    return !!retryResult;
                } catch (refreshError) {
                    this.logger.warn(refreshError, '❌ Token refresh failed');
                    response.clearCookie(Token.ACCESS);
                    response.clearCookie(Token.REFRESH);
                    throw refreshError;
                }
            }
            throw e;
        }
    }

    public override handleRequest<T extends UserTokenData>(
        err: unknown,
        payload: T,
        info: TokenExpiredError | undefined,
    ) {
        if (info instanceof TokenExpiredError) {
            this.logger.debug(`Token expired`);
            throw info;
        }
        if (err || !payload) {
            throw new UnauthorizedException();
        }
        return payload;
    }
}
