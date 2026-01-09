import {
  IsDateString,
  IsIn,
  IsInt,
  IsMongoId,
  IsOptional,
  IsString,
} from 'class-validator';

export class CreateEventDto {
  @IsIn(['birthday', 'death_notice', 'death_ritual', 'death_anniversary'])
  type: string;

  @IsMongoId()
  @IsOptional()
  personId?: string;

  @IsMongoId()
  @IsOptional()
  familyTreeId?: string;

  @IsDateString()
  @IsOptional()
  solarDate?: string;

  @IsInt()
  @IsOptional()
  lunarDay?: number;

  @IsInt()
  @IsOptional()
  lunarMonth?: number;

  @IsInt()
  @IsOptional()
  lunarYear?: number;

  @IsString()
  @IsOptional()
  ritualType?: string;
}
