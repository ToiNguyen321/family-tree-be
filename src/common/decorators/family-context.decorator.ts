import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import type { Request } from 'express';

interface FamilyRequest extends Request {
  familyContext?: unknown;
}

export const FamilyContext = createParamDecorator(
  (data: unknown, ctx: ExecutionContext) => {
    const req = ctx.switchToHttp().getRequest<FamilyRequest>();
    return req.familyContext;
  },
);
