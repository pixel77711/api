import { Test, TestingModule } from '@nestjs/testing';
import { EnergyEngineService } from './energy-engine.service.js';

describe('EnergyEngineService', () => {
  let service: EnergyEngineService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [EnergyEngineService],
    }).compile();

    service = module.get<EnergyEngineService>(EnergyEngineService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
