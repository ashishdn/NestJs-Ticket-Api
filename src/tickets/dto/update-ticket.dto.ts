import { PartialType } from "@nestjs/mapped-types";
import { CreateTicketDto } from "./create-ticket.dto";
import { IsIn, IsOptional } from "class-validator";

export class UpdateTicketDto extends PartialType(CreateTicketDto) {
    @IsOptional()
    @IsIn(['OPEN', 'IN_PROGRESS', 'CLOSED'])
    status?: 'OPEN' | 'IN_PROGRESS' | 'CLOSED';
}
