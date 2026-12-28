import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateTicketDto } from './dto/create-ticket.dto';
import { UpdateTicketDto } from './dto/update-ticket.dto';
import { QueryTicketDto } from './dto/query-ticket.dto';
import { JwtPayload } from '../auth/guards/jwt-auth.guard';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '../generated/prisma/client';

export type TicketStatus = 'OPEN' | 'IN_PROGRESS' | 'CLOSED';


@Injectable()
export class TicketsService {
 

constructor(private readonly prisma: PrismaService) {}

  // findAll(): Ticket[] {
  //   return this.tickets;
  // }

  //  findAll(query: QueryTicketDto): Ticket[] {
  //   if(!query.status){
  //     return this.tickets;
  //   }
  //   return this.tickets.filter(ticket => ticket.status === query.status);
  // } 

 async findAll(query: QueryTicketDto, user: JwtPayload) {
  // ১. শর্তের খালি তালিকা
  const where: Prisma.TicketWhereInput = {};

  // ২. একটা একটা করে শর্ত যোগ
  if (user.role === 'USER') {
    where.createdBy = user.sub;
  }

  if (query.status) {
    where.status = query.status;
  }

  if (query.search) {
    where.OR = [
      { title: { contains: query.search, mode: 'insensitive' } },
      { description: { contains: query.search, mode: 'insensitive' } },
    ];
  }

  const page = query.page ?? 1;
  const limit = query.limit ?? 10;

  // ৩. ডাটাবেস থেকে আনো
  const data = await this.prisma.ticket.findMany({
    where,
    orderBy: { id: 'asc' },
    skip: (page - 1) * limit,
    take: limit,
    include: { creator: { select: { id: true, name: true } } },
  });
  const total = await this.prisma.ticket.count({ where });

  return { data, total, page, limit };
}


async findOne(id: number) {
  const ticket = await this.prisma.ticket.findUnique({ where: { id }, include: { creator: { select: { id: true, name: true } } }, });

  if (!ticket) {
    throw new NotFoundException(`Ticket ${id} not found`);
  }

  return ticket;
}

async findOneForUser(id: number, user: JwtPayload) {
  const ticket = await this.findOne(id);

  if (user.role === 'USER' && ticket.createdBy !== user.sub) {
    throw new ForbiddenException('This is not your ticket');
  }

  return ticket;
}



// Create a new ticket and associate it with the user who created it
async create(data: CreateTicketDto, userId: number) {
  return this.prisma.ticket.create({
    data: {
      title: data.title,
      description: data.description,
      createdBy: userId,
    },
  });
}




async update(id: number, data: UpdateTicketDto, user: JwtPayload) {
  await this.findOneForUser(id, user);

  if (user.role === 'USER' && data.status) {
    throw new ForbiddenException('You cannot change the status');
  }

  return this.prisma.ticket.update({
    where: { id },
    data: {
      title: data.title ?? undefined,
      description: data.description ?? undefined,
      status: data.status ?? undefined,
    },
  });
}

async remove(id: number) {
  await this.findOne(id);

  return this.prisma.ticket.delete({ where: { id } });
}
}
