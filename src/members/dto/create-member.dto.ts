import { IsIn, IsInt, IsMongoId, IsOptional } from 'class-validator';

export class CreateMemberDto {
  @IsMongoId()
  familyTreeId: string;

  @IsMongoId()
  personId: string;

  @IsMongoId()
  @IsOptional()
  fatherId?: string;

  @IsMongoId()
  @IsOptional()
  motherId?: string;

  @IsInt()
  generation: number;

  @IsIn(['root', 'normal', 'spouse'])
  role: string;
}
