import { Body, Controller, Post } from '@nestjs/common';
import { CreateInvitationDto } from './dto/create-invitation.dto';
import { InvitationsService } from './invitations.service';

@Controller('invitations')
export class InvitationsController {
  constructor(private readonly service: InvitationsService) {}

  @Post()
  create(@Body() dto: CreateInvitationDto) {
    return this.service.create(dto);
  }

  @Post('send')
  createAndSend(@Body() dto: CreateInvitationDto) {
    return this.service.createAndSend(dto);
  }
}
