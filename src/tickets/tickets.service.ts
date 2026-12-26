import { Injectable } from '@nestjs/common';
import { CreateTicketDto } from './dto/create-ticket.dto';
import { UpdateTicketDto } from './dto/update-ticket.dto';
import { QueryTicketDto } from './dto/query-ticket.dto';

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
    { id: 1, title: 'Internet slow', description: 'Sokal theke net khub slow', status: 'OPEN' },
{ id: 2, title: 'Printer problem', description: 'Machine on hocche na', status: 'OPEN' },
{ id: 3, title: 'Login hocche na', description: 'Password dile error ase', status: 'IN_PROGRESS' },
{ id: 4, title: 'Email jacche na', description: 'Client ke mail pathano jay na', status: 'CLOSED' },
{ id: 5, title: 'Laptop gorom hoy', description: '10 minute por bondho hoye jay', status: 'OPEN' },
{ id: 6, title: 'Paper sesh', description: 'Printer e paper nai', status: 'OPEN' },
{ id: 7, title: 'Mouse nosto', description: 'Click kaj kore na', status: 'CLOSED' },
{ id: 8, title: 'Software update', description: 'Notun version lagbe', status: 'IN_PROGRESS' },
{ id: 9, title: 'Monitor kalo', description: 'Screen e kichu ase na', status: 'OPEN' },
{ id: 10, title: 'Printer er kali sesh', description: 'Notun cartridge lagbe', status: 'CLOSED' },
{ id: 11, title: 'VPN connect hoy na', description: 'Basa theke office e dhuka jay na', status: 'OPEN' },
{ id: 12, title: 'Keyboard nosto', description: 'Kichu button kaj kore na', status: 'IN_PROGRESS' },
  ];

private nextId = 13;  

  // findAll(): Ticket[] {
  //   return this.tickets;
  // }

  //  findAll(query: QueryTicketDto): Ticket[] {
  //   if(!query.status){
  //     return this.tickets;
  //   }
  //   return this.tickets.filter(ticket => ticket.status === query.status);
  // } 

  findAll(query: QueryTicketDto){
   let result = this.tickets;

   if(query.status){
    result = result.filter(ticket => ticket.status === query.status);
   }

   if(query.search){
      const search = query.search.toLowerCase();
       result = result.filter(
       (ticket) =>
       ticket.title.toLowerCase().includes(search) ||
       ticket.description.toLowerCase().includes(search),
  );
   }
   const page = query.page ?? 1;
const limit = query.limit ?? 10;
const start = (page - 1) * limit;

return {
  data: result.slice(start, start + limit),
  total: result.length,
  page,
  limit,
};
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
