import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AgreementsService } from './agreements.service';
import { AgreementsController } from './agreements.controller';
import { SaftAgreement } from './agreement.entity';
import { VestingSchedule } from '../vesting/vesting.entity';

@Module({
  imports: [TypeOrmModule.forFeature([SaftAgreement, VestingSchedule])],
  controllers: [AgreementsController],
  providers: [AgreementsService],
})
export class AgreementsModule {}