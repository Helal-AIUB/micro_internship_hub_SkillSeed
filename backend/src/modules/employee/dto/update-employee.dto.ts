import { IsString, IsOptional, IsUrl, MinLength } from 'class-validator';

export class UpdateEmployeeDto {
    @IsOptional()
    @IsString()
    @MinLength(10)
    skills: string;

    @IsOptional()
    @IsString()
    experience: string; 

    @IsOptional()
    @IsUrl()
    portfolio: string;
}