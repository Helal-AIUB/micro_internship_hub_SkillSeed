import {
  Injectable,
  UnauthorizedException,
  BadRequestException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UserEntity } from '../../entities/user.entity';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(UserEntity)
    private readonly userRepo: Repository<UserEntity>,
    private readonly jwtService: JwtService,
  ) {}

  async signup(userData: any) {
    const existingUser = await this.userRepo.findOne({
      where: { email: userData.email },
    });
    if (existingUser) throw new BadRequestException('This user already exists');

    const hashedPassword = await bcrypt.hash(userData.password, 10);

    const { fullName, email, phone, address, role } = userData;

    const user = this.userRepo.create({
      fullName,
      email,
      phone,
      address,
      role,
      password: hashedPassword,
    });

    return await this.userRepo.save(user);
  }

  async login(loginData: any) {
    const user = await this.userRepo.findOne({
      where: { email: loginData.email },
    });
    if (!user) throw new UnauthorizedException('Wrong Email or Password!');

    const isPasswordMatching = await bcrypt.compare(
      loginData.password,
      user.password,
    );
    if (!isPasswordMatching)
      throw new UnauthorizedException('Wrong Email or Password');

    const payload = { email: user.email, sub: user.userId, role: user.role };

    return {
      access_token: this.jwtService.sign(payload),
      user: {
        id: user.userId,
        fullName: user.fullName,
        role: user.role,
      },
    };
  }
}
