import { PartialType } from '@nestjs/mapped-types';
import { CreateApplianceDto } from '../create-appliance.dto/create-appliance.dto.js';

export class UpdateApplianceDto extends PartialType(CreateApplianceDto) {}