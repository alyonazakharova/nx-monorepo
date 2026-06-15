import { ArgumentsHost, Catch, ExceptionFilter, HttpException, HttpStatus } from '@nestjs/common';
import { Request, Response } from 'express';
import { PinoLogger } from 'nestjs-pino';

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
    public constructor(private readonly logger: PinoLogger) {}

    public async catch(exception: unknown, host: ArgumentsHost) {
        this.logger.info(exception);

        const ctx = host.switchToHttp();
        const response = ctx.getResponse<Response>();
        const request = ctx.getRequest<Request>();

        let status = HttpStatus.INTERNAL_SERVER_ERROR;
        let title = 'Error';
        let errorDetails = undefined;

        if (exception instanceof HttpException) {
            status = exception.getStatus();
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            const resp = exception.getResponse() as any;
            title = exception.message;
            errorDetails = resp.error;
        } else {
            this.logger.error(exception, 'Unexpected error');
            const err = exception as Error;
            title = 'Internal server error';
            errorDetails = err?.message;
        }

        response.status(status).json(this.constructResponse(request, status, title, errorDetails));

        this.logger.info(response);
    }

    private constructResponse(req: Request, status: HttpStatus, title: string, details?: string) {
        return {
            status,
            title,
            details,
            path: req.url,
            method: req.method,
            body: req.body,
            timestamp: new Date().toISOString(),
        };
    }
}
