import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import type { Request } from 'express';

export interface JwtPayload {
  sub: number;
  role: 'USER' | 'AGENT' | 'ADMIN';
}

export interface AuthRequest extends Request {
  user: JwtPayload;
}

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(private readonly jwtService: JwtService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    // ১. request-টা হাতে নাও
    const request = context.switchToHttp().getRequest<AuthRequest>();

    // ২. "Bearer eyJ..." থেকে token আলাদা করো
    const [type, token] = request.headers.authorization?.split(' ') ?? [];

    if (type !== 'Bearer' || !token) {
      throw new UnauthorizedException('Token missing');
    }

    // ৩. সিল মেলাও, মিললে তথ্যটা request-এ লিখে রাখো
    try {
      request.user = await this.jwtService.verifyAsync<JwtPayload>(token);
    } catch {
      throw new UnauthorizedException('Invalid or expired token');
    }

    // ৪. ঢুকতে দাও
    return true;
  }
}