import { loginResponseSchema } from '@project/contract';
import { createZodDto } from 'nestjs-zod';

export class LoginResponseDto extends createZodDto(loginResponseSchema) {}
