import { Injectable } from '@nestjs/common';
import { CreateUserDto, UserDto } from './dto';
import { UserRole } from '@project/contract';
import { User } from './schemas/user.schema';

@Injectable()
export class UserMapper {
    public toCreateData(createDto: CreateUserDto, hashedPassword: string): User {
        return {
            login: createDto.username,
            password: hashedPassword,
            role: UserRole.ADMIN,
        };
    }

    public toResponseDto(user: User): UserDto {
        return {
            login: user.login,
            role: user.role as UserRole,
        };
    }
}
