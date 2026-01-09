import { IsEmail, IsMongoId, IsOptional, IsString } from 'class-validator';

export class CreateInvitationDto {
  @IsMongoId()
  familyTreeId: string;

  @IsEmail()
  @IsOptional()
  email?: string;

  @IsMongoId()
  @IsOptional()
  targetMemberId?: string;

  @IsString()
  @IsOptional()
  side?: string;

  @IsString()
  @IsOptional()
  role?: string;

  @IsString()
  @IsOptional()
  token?: string;
}
