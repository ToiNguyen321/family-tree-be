import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import type { Model } from 'mongoose';
import { Types } from 'mongoose';
import { MailService } from '../common/mail/mail.service';
import { CreateInvitationDto } from './dto/create-invitation.dto';
import { Invitation } from './invitation.schema';

@Injectable()
export class InvitationsService {
  constructor(
    @InjectModel(Invitation.name)
    private readonly invitationModel: Model<Invitation>,
    private readonly mailService: MailService,
  ) {}

  create(data: CreateInvitationDto) {
    const token =
      data.token ??
      Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2);
    return this.invitationModel.create({
      familyTreeId: new Types.ObjectId(data.familyTreeId),
      email: data.email,
      targetMemberId: data.targetMemberId
        ? new Types.ObjectId(data.targetMemberId)
        : undefined,
      side: data.side,
      role: data.role,
      token,
      status: 'pending',
    });
  }

  async createAndSend(data: CreateInvitationDto) {
    const inv = await this.create(data);
    if (inv.email) {
      const link =
        (process.env.APP_URL ?? 'http://localhost:3333') +
        '/register?token=' +
        inv.token;
      await this.mailService.send({
        to: inv.email,
        subject: 'Invitation to join family tree',
        text: `Use this token to register: ${inv.token}\nLink: ${link}`,
      });
    }
    return inv;
  }
}
