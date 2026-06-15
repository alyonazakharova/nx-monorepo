import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, Patch, Post } from '@nestjs/common';
import {
    ApiBadRequestResponse,
    ApiBody,
    ApiCreatedResponse,
    ApiNoContentResponse,
    ApiNotFoundResponse,
    ApiOkResponse,
} from '@nestjs/swagger';

import { UserService } from './user.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UserDto } from './dto';
import { Public } from '../auth/decorators';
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

    @Public()
    @Post()
    @ApiBody({ type: CreateUserDto })
    @ApiCreatedResponse({ type: UserDto })
    @ApiBadRequestResponse({ description: 'User with such username already exists' })
    public async create(@Body() createUserDto: CreateUserDto): Promise<UserDto> {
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
