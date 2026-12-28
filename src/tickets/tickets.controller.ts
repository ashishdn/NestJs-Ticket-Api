import { Body, Controller, Delete, Get, NotFoundException, Param, ParseIntPipe, Patch, Post, Query, Req, UseGuards } from '@nestjs/common';
import { TicketsService } from './tickets.service';
import { CreateTicketDto } from './dto/create-ticket.dto';
import { UpdateTicketDto } from './dto/update-ticket.dto';
import { QueryTicketDto } from './dto/query-ticket.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import type { AuthRequest } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { ApiBearerAuth } from '@nestjs/swagger';


@Controller('tickets')
@UseGuards(JwtAuthGuard, RolesGuard)  
@ApiBearerAuth()                          // শুধু এটা নতুন
@Controller('tickets')
@UseGuards(JwtAuthGuard, RolesGuard)
export class TicketsController {
  constructor(private readonly ticketsService: TicketsService) {}

  @Get()
findAll(@Query() query: QueryTicketDto, @Req() request: AuthRequest) {
  return this.ticketsService.findAll(query, request.user);
}

@Get(':id')
findOne(@Param('id', ParseIntPipe) id: number, @Req() request: AuthRequest) {
  return this.ticketsService.findOneForUser(id, request.user);
}


  @Post()
  create(@Body() body: CreateTicketDto, @Req() request: AuthRequest) {
  return this.ticketsService.create(body, request.user.sub);
}


  @Patch(':id')
update(
  @Param('id', ParseIntPipe) id: number,
  @Body() body: UpdateTicketDto,
  @Req() request: AuthRequest,
) {
  return this.ticketsService.update(id, body, request.user);
}

@Delete(':id')
@Roles(['ADMIN'])          // 👈 শুধু এটা নতুন
remove(@Param('id', ParseIntPipe) id: number) {
  return this.ticketsService.remove(id);
}

  
  
}
