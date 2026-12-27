import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { RegisterDto } from './dto/register.dto';
import { compare, hash } from 'bcryptjs';
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
    constructor(private readonly usersService: UsersService, private readonly jwtService: JwtService,) {}

    async register(data: RegisterDto){
          // ক) email আগে আছে?
        const existing = this.usersService.findByEmail(data.email);
        
        if(existing){
                  throw new ConflictException('Email already registered'); // 409, এখানেই শেষ

        }

    // খ) পাসওয়ার্ড লুকাও  
    const password = await hash(data.password, 10);

    const user = this.usersService.create({
      name: data.name,
      email: data.email,
      password,
    });

    return { id: user.id, name: user.name, email: user.email, role: user.role };

    }



    async login(data: LoginDto){
      // ১. এই email-এর কেউ আছে?
      const user = this.usersService.findByEmail(data.email)

      if((!user)){
        throw new UnauthorizedException('Invalid email or password');
      }


      // ২. পাসওয়ার্ড মিলছে কি না?
      const isMatch = await compare(data.password, user.password)

      if(!isMatch){
        throw new UnauthorizedException('Invalid email or password');
      }

      // ৩. JWT token বানাও
      const token = await this.jwtService.signAsync({
        sub: user.id,
        role: user.role,
      })

      return {accessToken : token}
    }

}
