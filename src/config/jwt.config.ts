import type { JwtModuleOptions } from '@nestjs/jwt';

export function jwtConfig(): JwtModuleOptions {
  return {
    secret: process.env.JWT_SECRET ?? 'dev_secret',
    signOptions: { expiresIn: '7d' },
  };
}
