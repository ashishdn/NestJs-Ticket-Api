import { Injectable } from '@nestjs/common';
import type { JwtPayload } from '../auth/guards/jwt-auth.guard';
import { PrismaService } from '../prisma/prisma.service';
import { TicketsService } from '../tickets/tickets.service';
import { CreateCommentDto } from './dto/create-comment.dto';

@Injectable()
export class CommentsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly ticketsService: TicketsService,
  ) {}

  async create(ticketId: number, data: CreateCommentDto, user: JwtPayload) {
    await this.ticketsService.findOneForUser(ticketId, user);

    return this.prisma.comment.create({
      data: { message: data.message, ticketId, authorId: user.sub },
    });
  }

  async findAll(ticketId: number, user: JwtPayload) {
    await this.ticketsService.findOneForUser(ticketId, user);

    return this.prisma.comment.findMany({
      where: { ticketId },
      orderBy: { id: 'asc' },
      include: { author: { select: { id: true, name: true, role: true } } },
    });
  }
}