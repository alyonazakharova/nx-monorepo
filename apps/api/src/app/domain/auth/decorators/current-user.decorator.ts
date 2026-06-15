import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { Request } from 'src/app/domain/auth/express';

import { UserTokenData } from '../interfaces';

export const CurrentUser = createParamDecorator((data: keyof UserTokenData | undefined, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest<Request>();
    const user = request.user as UserTokenData | undefined;

    // eslint-disable-next-line @typescript-eslint/no-unsafe-return
    return data ? user?.[data] : user;
});
