// src/modules/application/application.controller.ts
import { Controller, Post, Get, Body, Param } from '@nestjs/common';
import { ApplicationService } from './application.service';

@Controller('applications') // রুট পাথ: http://localhost:3000/applications
export class ApplicationController {
  constructor(private readonly applicationService: ApplicationService) {}

  // 🚀 আপনার ফ্রন্টএন্ডের "Apply Now" বাটন এই এন্ডপয়েন্টে হিট করবে (POST)
  @Post()
  async applyForJob(
    @Body() body: { jobId: string; employeeId: string; status?: string },
  ) {
    return await this.applicationService.createApplication(body);
  }

  // 🚀 একজন নির্দিষ্ট কর্মীর সব আবেদন করা লিস্ট দেখার এন্ডপয়েন্ট (GET)
  @Get('employee/:employeeId')
  async getEmployeeApplications(@Param('employeeId') employeeId: string) {
    return await this.applicationService.findByEmployee(employeeId);
  }
  @Get('stats/:employeeId')
  async getDashboardStats(@Param('employeeId') employeeId: string) {
    return this.applicationService.getDashboardStats(employeeId);
  }
}
