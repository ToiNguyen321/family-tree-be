import { IsEmail, IsOptional, IsString, MinLength } from 'class-validator';

export class RegisterWithTokenDto {
  @IsString()
  token: string;

  @IsOptional()
  @IsEmail()
  email?: string;

  @IsOptional()
  @IsString()
  phone?: string;

  @IsString()
  @MinLength(6)
  password: string;

  @IsString()
  verificationId: string;
}
