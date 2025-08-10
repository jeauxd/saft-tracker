import { IsString, IsNotEmpty, IsDateString, IsOptional, IsArray, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { CreateVestingScheduleDto } from '../../vesting/dto/create-vesting.dto';

export class CreateAgreementDto {
  @IsString()
  @IsNotEmpty()
  agreementName: string;

  @IsString()
  @IsNotEmpty()
  companyName: string;

  @IsString()
  @IsNotEmpty()
  tokenSymbol: string;

  @IsString()
  @IsNotEmpty()
  totalTokenAmount: string;

  @IsDateString()
  agreementDate: string;

  @IsOptional()
  @IsString()
  notes: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateVestingScheduleDto)
  vestingSchedules: CreateVestingScheduleDto[];
}