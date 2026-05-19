import { Controller, Post, Body, ValidationPipe } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('signup')
  signup(@Body(ValidationPipe) userData: any) {
    return this.authService.signup(userData);
  }

  @Post('login')
  login(@Body() loginData: any) {
    return this.authService.login(loginData);
  }
}