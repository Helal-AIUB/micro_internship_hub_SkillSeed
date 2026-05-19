import { IsNotEmpty, IsUUID, IsString, MinLength } from 'class-validator';

export class CreateApplicationDto {
    @IsNotEmpty()
    @IsUUID()
    jobId: string;

    @IsNotEmpty()
    @IsString()
    @MinLength(50, { message: 'Cover letter must be at least 50 characters long' })
    coverLetter: string; 
}