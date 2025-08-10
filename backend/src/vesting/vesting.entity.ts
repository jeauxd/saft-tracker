import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { SaftAgreement } from '../agreements/agreement.entity';

@Entity('vesting_schedules')
export class VestingSchedule {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'agreement_id' })
  agreementId: string;

  @Column({ name: 'expected_date', type: 'date' })
  expectedDate: Date;

  @Column({ name: 'expected_token_amount', type: 'decimal', precision: 27, scale: 18 })
  expectedTokenAmount: string;

  @Column({ name: 'expected_price_per_token', type: 'decimal', precision: 27, scale: 18, nullable: true })
  expectedPricePerToken: string;

  @Column({ nullable: true })
  notes: string;

  @Column({ name: 'is_received', default: false })
  isReceived: boolean;

  @Column({ name: 'transaction_id', nullable: true })
  transactionId: string;

  @Column({ name: 'actual_amount', type: 'decimal', precision: 27, scale: 18, nullable: true })
  actualAmount: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @ManyToOne(() => SaftAgreement, agreement => agreement.vestingSchedules)
  @JoinColumn({ name: 'agreement_id' })
  agreement: SaftAgreement;
}