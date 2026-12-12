import { Test, TestingModule } from '@nestjs/testing';
import { EnergyEngineController } from './energy-engine.controller.js';

describe('EnergyEngineController', () => {
  let controller: EnergyEngineController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [EnergyEngineController],
    }).compile();

    controller = module.get<EnergyEngineController>(EnergyEngineController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
