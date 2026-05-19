// src/modules/employee/employee.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
// import { EmployeeController } from './employee.controller';
import { EmployeeService } from './employee.service';
import { UserEntity } from '../../entities/user.entity';
import { EmployeeEntity } from '../../entities/employee.entity';
import { JobEntity } from '../../entities/job.entity';
import { ApplicationEntity } from '../../entities/application.entity';
import { SubmissionEntity } from '../../entities/submission.entity';
import { PaymentEntity } from '../../entities/payment.entity';
import { ReportEntity } from '../../entities/report.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      UserEntity, 
      EmployeeEntity, 
      JobEntity, 
      ApplicationEntity, 
      SubmissionEntity,
      PaymentEntity,
      SubmissionEntity, 
      PaymentEntity, 
      ReportEntity, 
      UserEntity
    ])
  ],
  controllers: [],
  providers: [EmployeeService],
})
export class EmployeeModule {}