import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, OneToMany, JoinColumn } from 'typeorm';
import { User } from '../users/user.entity';
import { VestingSchedule } from '../vesting/vesting.entity';

@Entity('saft_agreements')
export class SaftAgreement {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'user_id' })
  userId: string;

  @Column({ name: 'agreement_name' })
  agreementName: string;

  @Column({ name: 'company_name' })
  companyName: string;

  @Column({ name: 'token_symbol' })
  tokenSymbol: string;

  @Column({ name: 'total_token_amount', type: 'decimal', precision: 27, scale: 18 })
  totalTokenAmount: string;

  @Column({ name: 'agreement_date', type: 'date' })
  agreementDate: Date;

  @Column({ nullable: true })
  notes: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @ManyToOne(() => User, user => user.agreements)
  @JoinColumn({ name: 'user_id' })
  user: User;

  @OneToMany(() => VestingSchedule, schedule => schedule.agreement)
  vestingSchedules: VestingSchedule[];
}