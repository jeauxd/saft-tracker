import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SaftAgreement } from './agreement.entity';
import { VestingSchedule } from '../vesting/vesting.entity';
import { CreateAgreementDto } from './dto/create-agreement.dto';
import { UpdateAgreementDto } from './dto/update-agreement.dto';

@Injectable()
export class AgreementsService {
  constructor(
    @InjectRepository(SaftAgreement)
    private agreementRepository: Repository<SaftAgreement>,
    @InjectRepository(VestingSchedule)
    private vestingRepository: Repository<VestingSchedule>,
  ) {}

  async create(userId: string, createAgreementDto: CreateAgreementDto): Promise<SaftAgreement> {
    console.log('Creating agreement with data:', createAgreementDto);
    
    const { vestingSchedules, ...agreementData } = createAgreementDto;
    
    console.log('Vesting schedules to create:', vestingSchedules);
    console.log('Agreement data:', agreementData);
    
    // Create agreement
    const agreement = this.agreementRepository.create({
      ...agreementData,
      userId,
    });
    
    const savedAgreement = await this.agreementRepository.save(agreement);
    console.log('Saved agreement:', savedAgreement);

    // Create vesting schedules
    if (vestingSchedules && vestingSchedules.length > 0) {
      console.log('Creating vesting schedules...');
      const schedules = vestingSchedules.map(schedule => {
        console.log('Creating schedule:', schedule);
        
        // Convert empty strings to undefined for optional fields
        const cleanedSchedule = {
          agreementId: savedAgreement.id,
          expectedDate: schedule.expectedDate,
          expectedTokenAmount: schedule.expectedTokenAmount,
          expectedPricePerToken: schedule.expectedPricePerToken || undefined,
          notes: schedule.notes || undefined,
          isReceived: schedule.isReceived || false,
          transactionId: schedule.transactionId || undefined,
          actualAmount: schedule.actualAmount || undefined,
        };
        
        return this.vestingRepository.create(cleanedSchedule);
      });
      console.log('Schedules to save:', schedules);
      
      try {
        const savedSchedules = await this.vestingRepository.save(schedules);
        console.log('Saved schedules:', savedSchedules);
      } catch (error) {
        console.error('Error saving vesting schedules:', error);
        throw error;
      }
    } else {
      console.log('No vesting schedules to create');
    }

    return this.findOne(savedAgreement.id, userId);
  }

  async findAll(userId: string): Promise<SaftAgreement[]> {
    return this.agreementRepository.find({
      where: { userId },
      relations: ['vestingSchedules'],
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: string, userId: string): Promise<SaftAgreement> {
    const agreement = await this.agreementRepository.findOne({
      where: { id, userId },
      relations: ['vestingSchedules'],
    });

    if (!agreement) {
      throw new NotFoundException('Agreement not found');
    }

    return agreement;
  }

  async update(id: string, userId: string, updateAgreementDto: UpdateAgreementDto): Promise<SaftAgreement> {
    const agreement = await this.findOne(id, userId);
    
    Object.assign(agreement, updateAgreementDto);
    await this.agreementRepository.save(agreement);
    
    return this.findOne(id, userId);
  }

  async remove(id: string, userId: string): Promise<void> {
    const agreement = await this.findOne(id, userId);
    await this.agreementRepository.remove(agreement);
  }
}