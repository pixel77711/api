
import {
  IsString,
  IsNotEmpty,
  IsNumber,
  IsPositive,
  IsEnum,
} from 'class-validator';
import { BatteryChemistry } from '@prisma/client';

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

  @IsEnum(['LEAD_ACID', 'LIFEPO4'])
batteryChemistry: 'LEAD_ACID' | 'LIFEPO4';
}
export class batteryCapacityDto {
  @IsNumber()
  @IsPositive()
  batteryCapacityAh: number;
}
