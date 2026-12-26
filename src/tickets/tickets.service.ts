import { Injectable } from '@nestjs/common';
import { CreateTicketDto } from './dto/create-ticket.dto';
import { UpdateTicketDto } from './dto/update-ticket.dto';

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

  private nextId = 4;
  

  findAll(): Ticket[] {
    return this.tickets;
  }

  findOne(id: number){
    const ticket = this.tickets.find(ticket => ticket.id === id);

    if(!ticket){
      throw new Error(`Ticket with ID ${id} not found`);
    }
    // console.log('Controller theke asha id:', id);
    return ticket;
  }


  create(data: CreateTicketDto){
    const newTicket: Ticket = {
      id: this.nextId++,
      title: data.title,
      description: data.description,
      status: 'OPEN',
    };
    this.tickets.push(newTicket);
    return newTicket;
  }


  update(id:number, data: UpdateTicketDto){
    const ticket = this.findOne(id);

    ticket.title = data.title ?? ticket.title;
    ticket.description = data.description ?? ticket.description;
    ticket.status = data.status ?? ticket.status;
    
    return ticket;
  }


  remove(id: number){
    const ticket = this.findOne(id);
    const index  = this.tickets.indexOf(ticket);

    this.tickets.splice(index, 1);
    return ticket;
  }
}
