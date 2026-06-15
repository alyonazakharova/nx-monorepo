import { Module } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';

import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { AccessGuard } from './guards';
import { JwtAccessStrategy } from './strategies';
import { TokenService } from './token.service';
import { UserModule } from '../user/user.module';

@Module({
    imports: [UserModule, PassportModule.register({ defaultStrategy: 'jwt' }), JwtModule.register({ global: true })],
    controllers: [AuthController],
    providers: [TokenService, AuthService, JwtAccessStrategy, { provide: APP_GUARD, useClass: AccessGuard }],
    exports: [AuthService, TokenService, JwtModule],
})
export class AuthModule {}
