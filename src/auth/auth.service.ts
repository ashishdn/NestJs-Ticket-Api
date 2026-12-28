import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { compare, hash } from 'bcryptjs';
import { UsersService } from '../users/users.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  async register(data: RegisterDto) {
    const existing = await this.usersService.findByEmail(data.email); // await ১

    if (existing) {
      throw new ConflictException('Email already registered');
    }

    const password = await hash(data.password, 10);
    const user = await this.usersService.create({ // await ২
      name: data.name,
      email: data.email,
      password,
    });

    return { id: user.id, name: user.name, email: user.email, role: user.role };
  }

  async login(data: LoginDto) {
    const user = await this.usersService.findByEmail(data.email); // await ৩

    if (!user) {
      throw new UnauthorizedException('Invalid email or password');
    }

    const isMatch = await compare(data.password, user.password);

    if (!isMatch) {
      throw new UnauthorizedException('Invalid email or password');
    }

    const token = await this.jwtService.signAsync({
      sub: user.id,
      role: user.role,
    });

    return { accessToken: token };
  }
}