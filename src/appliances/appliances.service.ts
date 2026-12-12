import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma.service.js';
import { CreateApplianceDto } from './dto/create-appliance.dto/create-appliance.dto.js';
import { UpdateApplianceDto } from './dto/update-appliance.dto/update-appliance.dto.js';

@Injectable()
export class AppliancesService {
  constructor(private readonly prisma: PrismaService) {}

  private get applianceDelegate(): any {
    return (this.prisma as any).appliance;
  }

  async create(systemId: string, createApplianceDto: CreateApplianceDto) {
    const system = await this.prisma.solarSystem.findUnique({
      where: { id: systemId },
    });

    if (!system) {
      throw new NotFoundException('Solar system not found');
    }

    return this.applianceDelegate.create({
      data: {
        ...createApplianceDto,
        systemId,
      },
    });
  }

  async update(id: string, updateApplianceDto: UpdateApplianceDto) {
    const appliance = await this.applianceDelegate.findUnique({
      where: { id },
    });

    if (!appliance) {
      throw new NotFoundException('Appliance not found');
    }

    return this.applianceDelegate.update({
      where: { id },
      data: updateApplianceDto,
    });
  }
}