
import {
  IsString,
  IsNotEmpty,
  IsNumber,
  IsPositive,
  IsEnum,
} from 'class-validator';
import { Prisma } from '@prisma/client';
export class CreateSystemDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsNumber()
  @IsPositive()
  panelWatts: number;

  @IsNumber()
  @IsPositive()
  peakSunHours: number;

  @IsNumber()
  @IsPositive()
  systemEfficiency: number;

  @IsNumber()
  @IsPositive()
  batteryVoltage: number;

  @IsNumber()
  @IsPositive()
  batteryCapacityAh: number;

  @isEnum(Prisma.BatteryChemistry)
  batteryChemistry: Prisma.BatteryChemistry;
}
export class batteryCapacityDto {
  @IsNumber()
  @IsPositive()
  batteryCapacityAh: number;
}
