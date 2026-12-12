import { Module } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { SystemsModule } from './systems/systems.module.js';
import { PrismaService } from './prisma.service.js';
import { PrismaModule } from './prisma/prisma.module.js';
import { AppliancesService } from './appliances/appliances.service.js';
import { AppliancesController } from './appliances/appliances.controller.js';
import { EnergyEngineModule } from './energy-engine/energy-engine.module.js';


export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    // Distributed tracing, auto-correlated logs, request/job metrics, error
    // telemetry, alarms, and more — out of the box. Sign up at https://observe.nestjs.com,
    // then run `npx @nestjs/observe link` to write your key pair into .env.
    ObserveModule.forRoot({
      appKey: process.env.OBSERVE_APP_KEY ?? 'YOUR_APP_KEY',
      appSecret: process.env.OBSERVE_APP_SECRET ?? 'YOUR_APP_SECRET',
      serviceId: 'api',
    }),
    SystemsModule,
    PrismaModule,
    EnergyEngineModule,
  ],
  controllers: [AppController, AppliancesController],
  providers: [AppService, PrismaService, AppliancesService],
})
export class AppModule {}
