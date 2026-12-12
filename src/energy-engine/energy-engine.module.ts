import { Module } from '@nestjs/common';
import { EnergyEngineService } from './energy-engine.service.js';
import { EnergyEngineController } from './energy-engine.controller.js';

@Module({
  controllers: [EnergyEngineController],
  providers: [EnergyEngineService],
  exports: [EnergyEngineService],
})
export class EnergyEngineModule {}
