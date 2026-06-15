import { Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';

import { TokenService } from './token.service';
import { UserService } from '../user/user.service';

import { Config } from '../../infrastructure/config/config';
import { LoginRequestDto } from './dto';

@Injectable()
export class AuthService {
    public constructor(
        private readonly userService: UserService,
        private readonly tokenService: TokenService,
        private readonly config: Config,
    ) {}

    public async login({ username, password }: LoginRequestDto) {
        const user = await this.userService.findUserByUsername(username);

        if (!user) {
            throw new UnauthorizedException(`Invalid login or/and password`);
        }

        const isPasswordValid = await this.verifyPassword(password, user.password);
        if (!isPasswordValid) {
            throw new UnauthorizedException(`Invalid login or/and password`);
        }

        const tokens = await this.tokenService.generateTokens({
            sub: user._id.toString(),
            username: user.login,
            role: 'admin', // TODO: add role to user and return real role here
        });

        await this.updateRefreshTokenHash(user.id, tokens.refreshToken);

        return {
            ...tokens,
            id: user.id,
            username: user.login,
            role: user.role,
        };
    }

    public async logout(userId: string): Promise<void> {
        const logoutResult = await this.userService.update(userId, {
            refreshToken: null,
        });

        if (!logoutResult) {
            throw new NotFoundException();
        }
    }

    /**
     * @throws if refresh token is not found or doesn't match
     * @returns new pair of tokens
     */
    public async generateNewTokens(refreshToken: string) {
        const userInfo = this.tokenService.verifyToken(refreshToken, this.config.jwtSecrets.refresh);
        if (!userInfo) {
            throw new UnauthorizedException('No token');
        }
        const userId = userInfo.sub;
        const user = await this.userService.findUserById(userId);
        if (!user) {
            throw new UnauthorizedException('No token');
        }
        if (!user.refreshToken) {
            throw new UnauthorizedException('No refresh token');
        }

        const tokensMatch = await this.tokenService.compareRefreshTokens(refreshToken, user.refreshToken);
        if (!tokensMatch) {
            throw new UnauthorizedException(`Refresh token doesn't match`);
        }

        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const { iat, exp, ...cleanPayload } = userInfo;
        const tokens = await this.tokenService.generateTokens(cleanPayload);
        await this.updateRefreshTokenHash(userId, tokens.refreshToken);
        return tokens;
    }

    private async updateRefreshTokenHash(userId: string, refreshToken: string): Promise<void> {
        const hashedToken = await this.tokenService.hash(refreshToken);
        await this.userService.update(userId, {
            refreshToken: hashedToken,
        });
    }

    private async verifyPassword(password: string, hashedPassword: string): Promise<boolean> {
        return await bcrypt.compare(password, hashedPassword);
    }
}
