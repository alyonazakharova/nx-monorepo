import 'reflect-metadata';
import { input, password } from '@inquirer/prompts';
import { NestFactory } from '@nestjs/core';
import { createUserRequestSchema } from '@project/contract';
import { AppModule } from './app/app.module';
import { UserService } from './app/domain/user/user.service';

async function createAdmin() {
    const credentials = createUserRequestSchema.parse({
        username: await input({
            message: 'Admin email',
            validate: (value) => createUserRequestSchema.shape.username.safeParse(value).success || 'Enter a valid email.',
        }),
        password: await password({
            message: 'Password',
            validate: (value) =>
                createUserRequestSchema.shape.password.safeParse(value).success ||
                'Use 6–100 characters with uppercase, lowercase, a number and a symbol from @$!%*?&.',
        }),
    });

    const app = await NestFactory.createApplicationContext(AppModule, { logger: false, abortOnError: false });
    try {
        const admin = await app.get(UserService).createUser(credentials);
        console.log(`Created administrator ${admin.login}`);
    } finally {
        await app.close();
    }
}

createAdmin().catch((error: unknown) => {
    console.error(error instanceof Error ? error.message : 'Could not create administrator');
    process.exitCode = 1;
});
