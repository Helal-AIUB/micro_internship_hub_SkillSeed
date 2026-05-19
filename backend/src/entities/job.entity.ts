import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  JoinColumn,
} from 'typeorm';
import { ApplicationEntity } from './application.entity';
import { CompanyEntity } from './company.entity'; 

export enum JobStatus {
  OPEN = 'open',
  ASSIGNED = 'assigned',
  IN_PROGRESS = 'in_progress',
  SUBMITTED = 'submitted',
  APPROVED = 'approved',
  REJECTED = 'rejected',
  PAID = 'paid',
  REMOVED = 'removed',
}

@Entity('jobs')
export class JobEntity {
  @PrimaryGeneratedColumn('uuid')
  jobId: string; 

  @Column({ type: 'varchar', length: 200 })
  title: string; 

  @Column({ type: 'text' })
  description: string; 

  @Column({ type: 'decimal', precision: 12, scale: 2 })
  budget: number; 

  @Column({ type: 'date' })
  deadline: Date; 

  @Column({
    type: 'enum',
    enum: JobStatus,
    default: JobStatus.OPEN,
  })
  status: JobStatus; 

  @ManyToOne(() => CompanyEntity, (company) => company.jobs, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'companyId' })
  company: CompanyEntity;

  @OneToMany(() => ApplicationEntity, (application) => application.job)
  applications: ApplicationEntity[];
}