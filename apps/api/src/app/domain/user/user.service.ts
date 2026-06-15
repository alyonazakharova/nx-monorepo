import { BadRequestException, Injectable } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { UserRepository } from './repository/user.repository';
import { CreateUserDto } from './dto';
import { User } from './schemas/user.schema';
import { UserMapper } from './user.mapper';
import { PinoLogger } from 'nestjs-pino';

@Injectable()
export class UserService {
    public constructor(
        private readonly logger: PinoLogger,
        private readonly userRepository: UserRepository,
        private readonly mapper: UserMapper,
    ) {}

    public async createUser(createDto: CreateUserDto) {
        const existingUser = await this.userRepository.findByUsername(createDto.username);
        if (existingUser) {
            throw new BadRequestException(`User with username ${createDto.username} already exists`);
        }
        const hashedPassword = bcrypt.hashSync(createDto.password, 10);
        const userData = this.mapper.toCreateData(createDto, hashedPassword);
        this.logger.info(userData, `User data`);
        return await this.userRepository.insert(userData);
    }

    public async findAll() {
        const users = await this.userRepository.findAll();
        return users;
    }

    public async findUserById(id: string) {
        return await this.userRepository.findById(id);
    }

    public async findUserByUsername(username: string) {
        return await this.userRepository.findByUsername(username);
    }

    public async update(id: string, data: Partial<User>) {
        return await this.userRepository.update(id, data);
    }

    public async delete(id: string) {
        return await this.userRepository.delete(id);
    }
}
