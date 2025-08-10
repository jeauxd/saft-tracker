import { Controller, Patch, Param, Body, UseGuards } from '@nestjs/common';
import { VestingService } from './vesting.service';
import { UpdateVestingDto } from './dto/update-vesting.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('api/vesting')
@UseGuards(JwtAuthGuard)
export class VestingController {
  constructor(private readonly vestingService: VestingService) {}

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateVestingDto: UpdateVestingDto) {
    return this.vestingService.updateReceipt(id, updateVestingDto);
  }
}