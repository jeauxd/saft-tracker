import { IsString, IsNotEmpty, IsDateString, IsOptional, IsBoolean } from 'class-validator';

export class CreateVestingScheduleDto {
  @IsDateString()
  expectedDate: string;

  @IsString()
  @IsNotEmpty()
  expectedTokenAmount: string;

  @IsOptional()
  @IsString()
  expectedPricePerToken: string;

  @IsOptional()
  @IsString()
  notes: string;

  @IsOptional()
  @IsBoolean()
  isReceived: boolean;

  @IsOptional()
  @IsString()
  transactionId: string;

  @IsOptional()
  @IsString()
  actualAmount: string;
}