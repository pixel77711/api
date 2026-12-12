import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma.service.js';
import { CreateSystemDto } from './dto/create-system.dto/create-system.dto.js';

@Injectable()
export class SystemsService {
  async findOne(id: string) {
  const system = await this.prisma.solarSystem.findUnique({
    where: { id },
    include: {
      appliances: true,
    },
  });

  if (!system) {
    throw new NotFoundException('Solar system not found');
  }

  return system;
}
  constructor(private readonly prisma: PrismaService) {}

  async create(createSystemDto: CreateSystemDto) {
    return this.prisma.solarSystem.create({
      data: createSystemDto,
    });
  }
}
