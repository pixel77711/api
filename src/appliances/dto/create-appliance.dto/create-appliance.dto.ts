import {
  IsString,
  IsNotEmpty,
  IsNumber,
  IsPositive,
  IsBoolean,
  IsOptional,
  Min,
  Max,
} from 'class-validator';

export class CreateApplianceDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsNumber()
  @IsPositive()
  watts: number;

  @IsNumber()
  @Min(0)
  @Max(24)
  dayHours: number;

  @IsNumber()
  @Min(0)
  @Max(24)
  nightHours: number;

  @IsOptional()
  @IsBoolean()
  isEssential?: boolean;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}
