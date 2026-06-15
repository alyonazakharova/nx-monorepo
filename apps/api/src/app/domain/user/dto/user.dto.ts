import { createZodDto } from 'nestjs-zod';
import { userResponseSchema } from '@project/contract';

export class UserDto extends createZodDto(userResponseSchema) {}
