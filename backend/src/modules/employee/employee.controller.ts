import { Controller, Get, Patch, Post, Body, UseGuards, Req, ValidationPipe } from '@nestjs/common';
import { EmployeeService } from './employee.service';
import { JwtAuthGuard } from '.././auth/guards/jwt-auth.guard';
import { UpdateEmployeeDto } from './dto/update-employee.dto';
import { CreateApplicationDto } from './dto/create-application.dto';

@Controller('employee')
@UseGuards(JwtAuthGuard) 
export class EmployeeController {
    constructor(private readonly employeeService: EmployeeService) {}

    @Get('jobs/open') 
    getOpenJobs() {
        return this.employeeService.findAllOpenJobs();
    }

    @Patch('profile')
    updateProfile(@Req() req, @Body(ValidationPipe) updateDto: UpdateEmployeeDto) {
        return this.employeeService.updateProfile(req.user.userId, updateDto);
    }

    @Post('apply')
    applyToJob(@Req() req, @Body(ValidationPipe) dto: CreateApplicationDto) {
        return this.employeeService.applyForJob(req.user.userId, dto.jobId, dto.coverLetter);
    }

@Post('submit-work')
submitWork(@Req() req, @Body() body: { jobId: string; text: string; url: string }) {
    return this.employeeService.submitJobWork(req.user.userId, body.jobId, body.text, body.url);
}

@Get('my-applications')
getApplications(@Req() req) {
    return this.employeeService.getWorkerApplications(req.user.userId);
}

@Get('payments') 
getPaymentHistory(@Req() req) {
    return this.employeeService.getPayments(req.user.userId);
}

@Post('report')
reportCompany(@Req() req, @Body() body: { companyUserId: string; reason: string }) {
    return this.employeeService.createReport(req.user.userId, body.companyUserId, body.reason);
}
}