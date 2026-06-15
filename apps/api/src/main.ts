import 'tsconfig-paths/register';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app/app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { NestExpressApplication } from '@nestjs/platform-express';
import { Config } from './app/infrastructure/config/config';
import 'multer';
import cookieParser from 'cookie-parser';

function setupSwagger(app: NestExpressApplication, path: string) {
    const swaggerConfig = new DocumentBuilder().build();

    const document = SwaggerModule.createDocument(app, swaggerConfig, {
        operationIdFactory: (controllerKey: string, methodKey: string) => methodKey,
        deepScanRoutes: true,
    });

    SwaggerModule.setup(path, app, document, {
        swaggerOptions: {
            persistAuthorization: true, // Keep auth when page refreshes
            tagsSorter: 'alpha',
            operationsSorter: 'alpha',
            docExpansion: 'none', // Don't expand by default
            filter: true, // Enable search
            tryItOutEnabled: true,
            displayRequestDuration: true,
        },
        customSiteTitle: 'Traxx360 API Documentation',
    });
}

async function bootstrap() {
    const app = await NestFactory.create<NestExpressApplication>(AppModule);

    const config = app.get(Config);

    const swaggerPath = 'swagger';
    setupSwagger(app, swaggerPath);

    app.enableCors({
        origin: ['http://localhost:4200'],
        credentials: true,
    });

    app.use(cookieParser());

    await app.listen(config.port);

    console.log(`App is running on port ${config.port}`);

    console.log(`📚 Swagger documentation available at: http://127.0.0.1:${config.port}/${swaggerPath}`);
}
void bootstrap();
