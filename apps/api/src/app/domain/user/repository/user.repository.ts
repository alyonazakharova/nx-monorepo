import { Injectable, NotFoundException } from '@nestjs/common';

import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User, UserDocument } from '../schemas/user.schema';

@Injectable()
export class UserRepository {
    public constructor(@InjectModel(User.name) private readonly userModel: Model<UserDocument>) {}

    public async insert(data: User) {
        return await this.userModel.insertOne(data);
    }

    public async findAll(): Promise<User[]> {
        return await this.userModel.find();
    }

    public async findById(id: string): Promise<User | null> {
        return await this.userModel.findById(id);
    }

    public async findByUsername(username: string): Promise<UserDocument | null> {
        return await this.userModel.findOne({ login: username });
    }

    public async update(id: string, data: Partial<User>): Promise<UserDocument | null> {
        return await this.userModel.findByIdAndUpdate(id, { $set: data }, { new: true });
    }

    public async delete(id: string): Promise<void> {
        const res = await this.userModel.findByIdAndDelete(id);
        if (!res) {
            throw new NotFoundException(`User with id ${id} not found`);
        }
    }
}
