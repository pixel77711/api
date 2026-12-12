import { Controller, Post, Body, Param, Patch } from '@nestjs/common';
import { AppliancesService } from './appliances.service.js';
import { CreateApplianceDto } from './dto/create-appliance.dto/create-appliance.dto.js';
import { UpdateApplianceDto } from './dto/update-appliance.dto/update-appliance.dto.js';

@Controller()
export class AppliancesController {
  constructor(private readonly appliancesService: AppliancesService) {}

  @Post('systems/:systemId/appliances')
  create(
    @Param('systemId') systemId: string,
    @Body() createApplianceDto: CreateApplianceDto,
  ) {
    return this.appliancesService.create(systemId, createApplianceDto);
  }

  @Patch('appliances/:id')
  update(
    @Param('id') id: string,
    @Body() updateApplianceDto: UpdateApplianceDto,
  ) {
    return this.appliancesService.update(id, updateApplianceDto);
  }
}
