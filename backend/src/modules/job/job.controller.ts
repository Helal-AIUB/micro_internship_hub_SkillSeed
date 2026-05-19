// src/modules/job/job.controller.ts
import { Controller, Get, Param } from '@nestjs/common';
import { JobService } from './job.service';

@Controller('jobs')
export class JobController {
  constructor(private readonly jobService: JobService) {}

  @Get()
  getAllJobs() {
    return this.jobService.findAll();
  }

  @Get(':jobId')
  getJobById(@Param('jobId') jobId: string) {
    return this.jobService.findOne(jobId);
  }
}