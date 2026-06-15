import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

import { TokenPair, TokenSignPayload, UserTokenData } from './interfaces';
import { Config } from '../../infrastructure/config/config';
import { ExpirationTime } from './enums';

@Injectable()
export class TokenService {
    private readonly accessToken: string;
    private readonly refreshToken: string;

    public constructor(
        private readonly jwtService: JwtService,
        private readonly config: Config,
    ) {
        this.accessToken = this.config.jwtSecrets.access;
        this.refreshToken = this.config.jwtSecrets.refresh;
    }

    public async generateTokens(payload: TokenSignPayload): Promise<TokenPair> {
        const [accessToken, refreshToken] = await Promise.all([
            this.createAccessToken(payload),
            this.createRefreshToken(payload),
        ]);

        return { accessToken, refreshToken };
    }

    public verifyToken(token: string, secret: string): UserTokenData | null {
        try {
            return this.jwtService.verify<UserTokenData>(token, { secret });
        } catch {
            return null;
        }
    }

    public async compareRefreshTokens(refreshToken: string, storedHashedToken: string) {
        return await bcrypt.compare(refreshToken, storedHashedToken);
    }

    public async hash(value: string, rounds = 10) {
        return await bcrypt.hash(value, rounds);
    }

    private async createAccessToken(payload: TokenSignPayload) {
        return await this.createToken(payload, ExpirationTime.TEN_MINUTES, this.accessToken);
    }

    private async createRefreshToken(payload: TokenSignPayload) {
        return await this.createToken(payload, ExpirationTime.TWELVE_HOURS, this.refreshToken);
    }

    private async createToken(payload: object, time: ExpirationTime, secret: string): Promise<string> {
        return await this.jwtService.signAsync(payload, {
            secret,
            expiresIn: time,
        });
    }
}
