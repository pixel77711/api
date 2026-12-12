import {
  Controller,
  Get,
  Param,
  Query,
} from '@nestjs/common';

import { EnergyEngineService } from './energy-engine.service.js';
import { PrismaService } from '../prisma.service.js';
import { Weather } from './weather.enum.js';
import {
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';


@Controller('systems')
export class EnergyEngineController {
  constructor(
    private readonly energyEngineService: EnergyEngineService,
    private readonly prisma: PrismaService,
  ) {}

  @Get(':id/simulate')
  async simulate(
    @Param('id') id: string,
    @Query('weather') weather: Weather = Weather.SUNNY,
  ) {
    const system = await this.prisma.solarSystem.findUnique({
      where: { id },
      include: {
        appliances: true,
      },
    });

    if (!system) {
      throw new NotFoundException({ message: 'Solar system not found' });
    }

    if (!Object.values(Weather).includes(weather as Weather)) {
      throw new BadRequestException(
        'Invalid weather. Use SUNNY, PARTLY_CLOUDY, or RAINY.',
      );
    }

    return this.energyEngineService.simulate(system,weather);
  }
}
