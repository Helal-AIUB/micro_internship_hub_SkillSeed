import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, OneToMany } from 'typeorm';
import { EmployeeEntity } from './employee.entity';
import { WorkVerificationEntity } from './work-verification.entity';

export enum SubmissionStatus { SUBMITTED = 'submitted', APPROVED = 'approved', REJECTED = 'rejected' }

@Entity('submissions')
export class SubmissionEntity {
  @PrimaryGeneratedColumn('uuid')
  submissionId: string;

  @ManyToOne(() => EmployeeEntity, (employee) => employee.submissions, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'employeeId' })
  employee: EmployeeEntity; 

  @Column({ type: 'text', nullable: true })
  submissionText: string;

  @Column({ type: 'varchar', nullable: true })
  fileUrl: string;

  @Column({ type: 'enum', enum: SubmissionStatus, default: SubmissionStatus.SUBMITTED })
  status: SubmissionStatus;

  @OneToMany(() => WorkVerificationEntity, (verification) => verification.submission)
  verifications: WorkVerificationEntity[];
}