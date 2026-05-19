import { 
  Entity, 
  PrimaryGeneratedColumn, 
  Column, 
  ManyToOne, 
  JoinColumn, 
  CreateDateColumn 
} from 'typeorm';
import { UserEntity } from './user.entity';
import { JobEntity } from './job.entity';

export enum PaymentStatus {
  PENDING = 'pending',
  HELD = 'held',
  RELEASED = 'released',
  FAILED = 'failed',
}

@Entity('payments')
export class PaymentEntity {
  @PrimaryGeneratedColumn('uuid')
  paymentId: string; 

  @ManyToOne(() => UserEntity, (user) => user.companyPayments, {
    onDelete: 'SET NULL',
    nullable: true,
  })
  @JoinColumn({ name: 'companyUserId' })
  companyUser: UserEntity;

  @ManyToOne(() => UserEntity, (user) => user.employeePayments, {
    onDelete: 'SET NULL',
    nullable: true,
  })
  @JoinColumn({ name: 'employeeUserId' })
  employeeUser: UserEntity;

  @Column({ type: 'decimal', precision: 12, scale: 2 })
  amount: number; 

  @Column({
    type: 'enum',
    enum: PaymentStatus,
    default: PaymentStatus.PENDING,
  })
  paymentStatus: PaymentStatus; 

  @Column({ type: 'varchar', nullable: true })
  transactionId: string;

  @CreateDateColumn()
  paidAt: Date;
}