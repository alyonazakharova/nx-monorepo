import { Body, Controller, Delete, ForbiddenException, Get, HttpCode, HttpStatus, Param, Patch, Post } from '@nestjs/common';
import {
    ApiBadRequestResponse,
    ApiBody,
    ApiForbiddenResponse,
    ApiUnauthorizedResponse,
    ApiCreatedResponse,
    ApiNoContentResponse,
    ApiNotFoundResponse,
    ApiOkResponse,
} from '@nestjs/swagger';

import { UserService } from './user.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UserDto } from './dto';
import { UserRole } from '@project/contract';
import { CurrentUser } from '../auth/decorators';
import { UserMapper } from './user.mapper';

@Controller('users')
export class UserController {
    public constructor(
        private readonly userService: UserService,
        private readonly mapper: UserMapper,
    ) {}

    @Get()
    @ApiOkResponse({ type: UserDto, isArray: true })
    public async findAll(): Promise<UserDto[]> {
        const users = await this.userService.findAll();
        return users.map((user) => this.mapper.toResponseDto(user));
    }

    @Post()
    @ApiUnauthorizedResponse({ description: 'Login required' })
    @ApiForbiddenResponse({ description: 'Administrator access required' })
    @ApiBody({ type: CreateUserDto })
    @ApiCreatedResponse({ type: UserDto })
    @ApiBadRequestResponse({ description: 'User with such username already exists' })
    public async create(@CurrentUser('sub') id: string, @Body() createUserDto: CreateUserDto): Promise<UserDto> {
        const caller = await this.userService.findUserById(id);
        if (caller?.role !== UserRole.ADMIN) {
            throw new ForbiddenException('Administrator access required');
        }

        const user = await this.userService.createUser(createUserDto);
        return this.mapper.toResponseDto(user);
    }

    @Patch(':id')
    @ApiOkResponse({ type: UserDto })
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    public async update(@Param('id') id: string) {
        // TODO
    }

    @Delete(':id')
    @HttpCode(HttpStatus.NO_CONTENT)
    @ApiNoContentResponse({ description: 'Successfully deleted' })
    @ApiNotFoundResponse({ description: 'Not found by id' })
    public async delete(@Param('id') id: string): Promise<void> {
        await this.userService.delete(id);
    }
}
