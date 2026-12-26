import { Body, Controller, Get, NotFoundException, Param, ParseIntPipe, Post } from '@nestjs/common';
import { Ticket, TicketsService } from './tickets.service';
import { CreateTicketDto } from './dto/create-ticket.dto';

@Controller('tickets')
export class TicketsController {
  constructor(private readonly ticketsService: TicketsService) {}

  @Get()
  findAll(): Ticket[] {
    return this.ticketsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number){
    const ticket = this.ticketsService.findOne(id);

    if(!ticket){
      throw new NotFoundException(`Ticket with ID ${id} not found`);
    }

    return ticket;
  }


  @Post()
  create(@Body() body: CreateTicketDto){
    return this.ticketsService.create(body)
  }
}
