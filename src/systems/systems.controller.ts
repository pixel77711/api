import { Controller, Post, Body, Get, Param } from '@nestjs/common';
import { SystemsService } from './systems.service.js';
import { CreateSystemDto } from './dto/create-system.dto/create-system.dto.js';

@Controller('systems')
export class SystemsController {
  constructor(private readonly systemsService: SystemsService) {}

  @Post()
  create(@Body() createSystemDto: CreateSystemDto) {
    return this.systemsService.create(createSystemDto);
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return await this.systemsService.findOne(id);
  }
  
}
