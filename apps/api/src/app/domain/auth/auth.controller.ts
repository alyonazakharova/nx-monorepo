import { Body, Controller, HttpCode, HttpStatus, Post, Req, Res } from '@nestjs/common';
import type { Request, Response } from 'express';

import { AuthService } from './auth.service';
import { CurrentUser, Public } from './decorators';

import { ApiNoContentResponse, ApiUnauthorizedResponse } from '@nestjs/swagger';
import { Config } from '../../infrastructure/config/config';
import { TokenPair } from './interfaces';
import { setCookieOptions } from './utils';
import { Token } from './enums';
import { LoginRequestDto, LoginResponseDto } from './dto';

@Controller('auth')
export class AuthController {
    public constructor(
        private readonly config: Config,
        private readonly authService: AuthService,
    ) {}

    @Public()
    @Post('login')
    @HttpCode(HttpStatus.OK)
    public async login(
        @Body() loginDto: LoginRequestDto,
        @Res({ passthrough: true }) response: Response,
    ): Promise<LoginResponseDto> {
        const { accessToken, refreshToken, ...loginResponse } = await this.authService.login(loginDto);
        this.setTokensInCookies({ accessToken, refreshToken }, response);
        return loginResponse;
    }

    @Post('logout')
    @HttpCode(HttpStatus.NO_CONTENT)
    @ApiNoContentResponse({ description: 'Successfully logged out' })
    @ApiUnauthorizedResponse({ description: 'No valid cookies found' })
    public async logout(
        @Req() req: Request,
        @CurrentUser('sub') userId: string,
        @Res({ passthrough: true }) response: Response,
    ) {
        await this.authService.logout(userId);
        this.clearCookies(response);
    }

    private setTokensInCookies(tokens: TokenPair, res: Response): void {
        res.cookie(Token.ACCESS, tokens.accessToken, setCookieOptions(this.config.env));
        res.cookie(Token.REFRESH, tokens.refreshToken, setCookieOptions(this.config.env));
    }

    private clearCookies(res: Response): void {
        res.clearCookie(Token.ACCESS);
        res.clearCookie(Token.REFRESH);
    }
}
