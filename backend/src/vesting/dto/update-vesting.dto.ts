import { PartialType } from '@nestjs/mapped-types';
import { CreateVestingScheduleDto } from './create-vesting.dto';

export class UpdateVestingDto extends PartialType(CreateVestingScheduleDto) {}