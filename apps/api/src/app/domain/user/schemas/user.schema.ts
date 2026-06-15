import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type UserDocument = User & Document;

@Schema({ collection: 'users' })
export class User {
    @Prop({ required: true })
    public login!: string;

    @Prop({ required: true })
    public password!: string;

    @Prop({ required: false, type: String, default: null })
    public refreshToken?: string | null;

    @Prop({ required: true })
    public role!: string;

    // // FIXME type
    // @Prop({ required: true })
    // public subscriptions!: string[];

    // // FIXME enum
    // @Prop({ required: false })
    // public type?: string;
}

export const UserSchema = SchemaFactory.createForClass(User);
