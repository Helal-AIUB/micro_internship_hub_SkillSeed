import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { UserEntity } from './user.entity';

@Entity('reports')
export class ReportEntity {
  @PrimaryGeneratedColumn('uuid')
  reportId: string;

  @ManyToOne(() => UserEntity, (user) => user.reportsCreated, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'reportedById' })
  reportedBy: UserEntity;

  @ManyToOne(() => UserEntity, (user) => user.reportsReceived, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'reportedAgainstId' })
  reportedAgainst: UserEntity;

  @Column({ type: 'varchar', length: 200 })
  reason: string;
}