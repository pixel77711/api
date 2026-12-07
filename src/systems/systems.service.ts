import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service.js';
import { CreateSystemDto } from './dto/create-system.dto/create-system.dto.js';

@Injectable()
export class SystemsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createSystemDto: CreateSystemDto) {
    return this.prisma.solarSystem.create({
      data: createSystemDto,
    });
  }
}
