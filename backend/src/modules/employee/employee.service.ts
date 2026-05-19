import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { EmployeeEntity } from '../../entities/employee.entity'; 
import { ApplicationEntity, ApplicationStatus } from '../../entities/application.entity';
import { JobEntity, JobStatus } from '../../entities/job.entity'; 
import { UpdateEmployeeDto } from './dto/update-employee.dto';
import { SubmissionEntity, SubmissionStatus } from '../../entities/submission.entity';
import { PaymentEntity } from '../../entities/payment.entity';
import { ReportEntity } from '../../entities/report.entity';
import { UserEntity } from '../../entities/user.entity';

@Injectable()
export class EmployeeService {
  constructor(
    @InjectRepository(EmployeeEntity)
    private readonly employeeRepo: Repository<EmployeeEntity>,
    @InjectRepository(JobEntity)
    private readonly jobRepo: Repository<JobEntity>,
    @InjectRepository(ApplicationEntity)
    private readonly applicationRepo: Repository<ApplicationEntity>,
    @InjectRepository(SubmissionEntity) 
    private readonly submissionRepo: Repository<SubmissionEntity>,
    @InjectRepository(PaymentEntity)
    private readonly paymentRepo: Repository<PaymentEntity>,
    @InjectRepository(ReportEntity)
    private readonly reportRepo: Repository<ReportEntity>,
    @InjectRepository(UserEntity)
    private readonly userRepo: Repository<UserEntity>,

  ) {}

  async findAllOpenJobs() {
    return await this.jobRepo.find({ where: { status: JobStatus.OPEN } });
  }

  async updateProfile(userId: string, updateDto: UpdateEmployeeDto) {
    const employee = await this.employeeRepo.findOne({ where: { user: { userId } } });
    if (!employee) throw new NotFoundException('Worker profile not found'); // ৪ মার্কের রিকয়ারমেন্ট [cite: 7]
    
    Object.assign(employee, updateDto);
    return await this.employeeRepo.save(employee);
  }

  async applyForJob(userId: string, jobId: string, coverLetter: string) {
    const job = await this.jobRepo.findOne({ where: { jobId, status: JobStatus.OPEN } });
    if (!job) throw new BadRequestException('Job is no longer open');

    const employee = await this.employeeRepo.findOne({ where: { user: { userId } } });

    const application = this.applicationRepo.create({
      job,
      employee,
      coverLetter,
      status: ApplicationStatus.PENDING, 
    });

    return await this.applicationRepo.save(application);
  }
async submitJobWork(userId: string, jobId: string, submissionText: string, fileUrl: string) {
    const employee = await this.employeeRepo.findOne({ where: { user: { userId } } });
    const job = await this.jobRepo.findOne({ where: { jobId } });

    if (!job) throw new NotFoundException('can not find this job');

    const submission = this.submissionRepo.create({
        employee,
        submissionText,
        fileUrl,
        status: SubmissionStatus.SUBMITTED
    });

    return await this.submissionRepo.save(submission);
}

async getWorkerApplications(userId: string) {
    const applications = await this.applicationRepo.find({
        where: { employee: { user: { userId } } },
        relations: ['job'] 
    });
    
    if (applications.length === 0) throw new NotFoundException('you do not apply to any job');
    return applications;
}

async getPayments(userId: string) {
    const payments = await this.paymentRepo.find({
        where: { employeeUser: { userId } }
    });
    
    if (!payments) throw new NotFoundException('কোনো পেমেন্ট রেকর্ড পাওয়া যায়নি');
    return payments;
}

async createReport(userId: string, companyUserId: string, reason: string) {
    const reporter = await this.userRepo.findOne({ where: { userId } });
    const against = await this.userRepo.findOne({ where: { userId: companyUserId } });

    if (!against) throw new NotFoundException('not exists company profile');

    const report = this.reportRepo.create({
        reportedBy: reporter,
        reportedAgainst: against,
        reason: reason
    });

    return await this.reportRepo.save(report);
}


}