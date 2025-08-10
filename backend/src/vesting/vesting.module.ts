import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { VestingService } from './vesting.service';
import { VestingController } from './vesting.controller';
import { VestingSchedule } from './vesting.entity';

@Module({
  imports: [TypeOrmModule.forFeature([VestingSchedule])],
  controllers: [VestingController],
  providers: [VestingService],
})
export class VestingModule {}