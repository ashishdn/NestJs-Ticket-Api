import { Body, Controller, Get, Param, ParseIntPipe, Post, Req, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import type { AuthRequest } from '../auth/guards/jwt-auth.guard';
import { CommentsService } from './comments.service';
import { CreateCommentDto } from './dto/create-comment.dto';
import { ApiBearerAuth } from '@nestjs/swagger';

@Controller('tickets/:ticketId/comments')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()                          // শুধু এটা নতুন
@Controller('tickets/:ticketId/comments')
@UseGuards(JwtAuthGuard)
export class CommentsController {
  constructor(private readonly commentsService: CommentsService) {}

  @Post()
  create(
    @Param('ticketId', ParseIntPipe) ticketId: number,
    @Body() body: CreateCommentDto,
    @Req() request: AuthRequest,
  ) {
    return this.commentsService.create(ticketId, body, request.user);
  }

  @Get()
  findAll(
    @Param('ticketId', ParseIntPipe) ticketId: number,
    @Req() request: AuthRequest,
  ) {
    return this.commentsService.findAll(ticketId, request.user);
  }
}