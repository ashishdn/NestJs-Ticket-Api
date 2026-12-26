import { Injectable } from '@nestjs/common';
import { CreateTicketDto } from './dto/create-ticket.dto';

export type TicketStatus = 'OPEN' | 'IN_PROGRESS' | 'CLOSED';

export interface Ticket {
  id: number;
  title: string;
  description: string;
  status: TicketStatus;
}

@Injectable()
export class TicketsService {
  private readonly tickets: Ticket[] = [
    {
      id: 1,
      title: 'Cannot log in',
      description: 'User gets an error after entering the correct password.',
      status: 'OPEN',
    },
    {
      id: 2,
      title: 'Invoice shows wrong amount',
      description: 'The December invoice total does not match the order.',
      status: 'IN_PROGRESS',
    },
    {
      id: 3,
      title: 'Password reset email not received',
      description: 'The reset email arrived after the mail server was fixed.',
      status: 'CLOSED',
    },
  ];

  findAll(): Ticket[] {
    return this.tickets;
  }

  findOne(id: number){
    // console.log('Controller theke asha id:', id);
    return this.tickets.find(ticket => ticket.id === id);
  }


  create(data: CreateTicketDto){
    const newTicket: Ticket = {
      id: this.tickets.length + 1,
      title: data.title,
      description: data.description,
      status: 'OPEN',
    };
    this.tickets.push(newTicket);
    return newTicket;
  }
}
