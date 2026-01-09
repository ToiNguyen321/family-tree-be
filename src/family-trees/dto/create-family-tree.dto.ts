import { IsIn, IsMongoId, IsOptional, IsString } from 'class-validator';

export class CreateFamilyTreeDto {
  @IsString()
  name: string;

  @IsIn(['north', 'central', 'south'])
  @IsOptional()
  region?: string;

  @IsMongoId()
  rootPersonId: string;

  @IsMongoId()
  @IsOptional()
  createdBy?: string;
}
