import { Body, Controller, Delete, Get, NotFoundException, Param, ParseIntPipe, Patch, Post, Query } from '@nestjs/common';
import { Ticket, TicketsService } from './tickets.service';
import { CreateTicketDto } from './dto/create-ticket.dto';
import { UpdateTicketDto } from './dto/update-ticket.dto';
import { QueryTicketDto } from './dto/query-ticket.dto';

@Controller('tickets')
export class TicketsController {
  constructor(private readonly ticketsService: TicketsService) {}

  @Get()
  findAll(@Query() query: QueryTicketDto){
    return this.ticketsService.findAll(query);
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


  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() body: UpdateTicketDto){
    return this.ticketsService.update(id, body)
  }


  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number){
    return this.ticketsService.remove(id)
  }
  
}
