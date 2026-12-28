import { Module } from '@nestjs/common';
import { CommentsService } from './comments.service';
import { CommentsController } from './comments.controller';
import { TicketsModule } from '../tickets/tickets.module';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  providers: [CommentsService],
  controllers: [CommentsController],
  imports: [PrismaModule, TicketsModule],
})
export class CommentsModule {}
