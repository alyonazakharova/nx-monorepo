import { createZodDto } from 'nestjs-zod';
import { createUserRequestSchema } from '@project/contract';

export class CreateUserDto extends createZodDto(createUserRequestSchema) {}
