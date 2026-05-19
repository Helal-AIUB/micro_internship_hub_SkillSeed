// src/modules/application/application.service.ts
import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ApplicationEntity } from '../../entities/application.entity';

import { JobStatus } from '../../entities/job.entity';

@Injectable()
export class ApplicationService {
  constructor(
    @InjectRepository(ApplicationEntity)
    private readonly applicationRepo: Repository<ApplicationEntity>,
  ) {}

  async createApplication(dto: {
    jobId: string;
    employeeId: string;
    status?: string;
  }) {
    try {
      const existing = await this.applicationRepo.findOne({
        where: {
          job: { jobId: dto.jobId } as any,
          employee: { employeeId: dto.employeeId } as any,
        },
      });

      if (existing) {
        throw new BadRequestException(
          'You have already applied for this position.',
        );
      }

      const insertResult = await this.applicationRepo
        .createQueryBuilder()
        .insert()
        .into(ApplicationEntity)
        .values({
          job: dto.jobId as any,
          employee: dto.employeeId as any,
          status: (dto.status || 'pending') as any,
        })
        .execute();

      return insertResult.generatedMaps[0];
    } catch (error: any) {
      console.error('Database Driver Error Details:', error.detail);
      throw new BadRequestException(
        error.detail || 'You have already applied for this position.',
      );
    }
  }

 async findByEmployee(employeeId: string) {
  try {
    return await this.applicationRepo
      .createQueryBuilder('application')
      .leftJoinAndSelect('application.job', 'job') 
      .where('application.employeeId = :employeeId', { employeeId })
      .orderBy('application.createdAt', 'DESC')
      .getMany();
  } catch (error: any) {
    throw new BadRequestException('Failed to fetch applications: ' + error.message);
  }
}

  async getDashboardStats(employeeId: string) {
    try {
      const totalApplied = await this.applicationRepo
        .createQueryBuilder('application')
        .where('application.employeeId = :employeeId', { employeeId })
        .getCount();

      const pendingReview = await this.applicationRepo
        .createQueryBuilder('application')
        .where(
          'application.employeeId = :employeeId AND application.status = :status',
          {
            employeeId,
            status: 'pending',
          },
        )
        .getCount();

      const completedTasks = await this.applicationRepo
        .createQueryBuilder('application')
        .where(
          'application.employeeId = :employeeId AND application.status = :status',
          {
            employeeId,
            status: 'approved',
          },
        )
        .getCount();

      return {
        appliedTasks: totalApplied,
        pendingReview: pendingReview,
        completedTasks: completedTasks,
      };
    } catch (error: any) {
      throw new BadRequestException(
        'Failed to fetch dashboard stats: ' + error.message,
      );
    }
  }
}
