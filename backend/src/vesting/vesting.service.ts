import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { VestingSchedule } from './vesting.entity';
import { UpdateVestingDto } from './dto/update-vesting.dto';

@Injectable()
export class VestingService {
  constructor(
    @InjectRepository(VestingSchedule)
    private vestingRepository: Repository<VestingSchedule>,
  ) {}

  async updateReceipt(id: string, updateVestingDto: UpdateVestingDto): Promise<VestingSchedule> {
    const schedule = await this.vestingRepository.findOne({ 
      where: { id },
      relations: ['agreement']
    });

    if (!schedule) {
      throw new NotFoundException('Vesting schedule not found');
    }

    Object.assign(schedule, updateVestingDto);
    return this.vestingRepository.save(schedule);
  }

  async findByAgreement(agreementId: string): Promise<VestingSchedule[]> {
    return this.vestingRepository.find({
      where: { agreementId },
      order: { expectedDate: 'ASC' }
    });
  }
}