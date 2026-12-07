import { Module } from "@nestjs/common";
import { SystemsService } from "./systems.service.js";
import { SystemsController } from "./systems.controller.js";

@Module({
  providers: [SystemsService],
  controllers: [SystemsController],
})
export class SystemsModule {}
