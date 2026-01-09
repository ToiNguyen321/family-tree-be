import {
  BadRequestException,
  ConflictException,
  Injectable,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectModel } from '@nestjs/mongoose';
import * as bcrypt from 'bcryptjs';
import type { Model } from 'mongoose';
import { MailService } from '../common/mail/mail.service';
import { UserFamilyContext } from '../contexts/user-family-context.schema';
import { Invitation } from '../invitations/invitation.schema';
import { FamilyMember } from '../members/family-member.schema';
import { Person } from '../persons/person.schema';
import { User } from '../users/user.schema';
import { LoginDto } from './dto/login.dto';
import { RegisterWithTokenDto } from './dto/register-with-token.dto';
import { RequestOtpDto } from './dto/request-otp.dto';
import { VerifyOtpDto } from './dto/verify-otp.dto';
import { EmailVerification } from './email-verification.schema';

@Injectable()
export class AuthService {
  constructor(
    @InjectModel(User.name) private readonly userModel: Model<User>,
    @InjectModel(Person.name) private readonly personModel: Model<Person>,
    @InjectModel(Invitation.name)
    private readonly invitationModel: Model<Invitation>,
    @InjectModel(UserFamilyContext.name)
    private readonly contextModel: Model<UserFamilyContext>,
    @InjectModel(FamilyMember.name)
    private readonly memberModel: Model<FamilyMember>,
    @InjectModel(EmailVerification.name)
    private readonly emailVerificationModel: Model<EmailVerification>,
    private readonly mailService: MailService,
    private readonly jwtService: JwtService,
  ) {}

  register() {
    throw new BadRequestException('token_required');
  }

  async registerWithToken(dto: RegisterWithTokenDto) {
    if (!dto.email && !dto.phone) {
      throw new BadRequestException('email_or_phone_required');
    }
    const verification = await this.emailVerificationModel
      .findById(dto.verificationId)
      .lean();
    if (
      !verification ||
      verification.email !== dto.email ||
      !verification.verified ||
      (verification.expiresAt &&
        new Date(verification.expiresAt).getTime() < Date.now())
    ) {
      throw new BadRequestException('email_not_verified');
    }
    const invite = await this.invitationModel.findOne({
      token: dto.token,
      status: 'pending',
    });
    if (!invite) {
      throw new BadRequestException('invalid_or_used_token');
    }
    const member = await this.memberModel
      .findById(invite.targetMemberId)
      .select('personId');
    if (!member) {
      throw new BadRequestException('target_member_not_found');
    }
    const personId = member.personId;
    const existingUserWithPerson = await this.userModel
      .findOne({ personId })
      .lean();
    if (existingUserWithPerson) {
      throw new ConflictException('person_already_linked');
    }
    const existingByEmailOrPhone = await this.userModel
      .findOne({
        $or: [
          ...(dto.email ? [{ email: dto.email }] : []),
          ...(dto.phone ? [{ phone: dto.phone }] : []),
        ],
      })
      .lean();
    if (existingByEmailOrPhone) {
      throw new ConflictException('email_or_phone_in_use');
    }
    const user = await this.userModel.create({
      email: dto.email,
      phone: dto.phone,
      passwordHash: await bcrypt.hash(dto.password, 10),
      personId,
      status: 'active',
      emailVerifiedAt: new Date(),
    });
    await this.invitationModel.updateOne(
      { _id: invite._id },
      { $set: { status: 'accepted' } },
    );
    await this.contextModel.create({
      userId: user._id,
      familyTreeId: invite.familyTreeId,
      asMemberId: invite.targetMemberId,
      side: invite.side,
      role: invite.role ?? 'viewer',
    });
    return user;
  }

  async login(dto: LoginDto) {
    const query: Record<string, unknown> = {};
    if (dto.email) query.email = dto.email;
    if (dto.phone) query.phone = dto.phone;
    const user = await this.userModel.findOne(query).lean();
    if (!user) return null;
    const match = await bcrypt.compare(dto.password, user.passwordHash);
    if (!match) return null;
    const payload = { sub: String(user._id), personId: String(user.personId) };
    return { accessToken: this.jwtService.sign(payload) };
  }

  async requestOtp(dto: RequestOtpDto) {
    const existingUser = await this.userModel
      .findOne({ email: dto.email })
      .lean();
    if (existingUser) {
      throw new ConflictException('email_in_use');
    }
    const last = await this.emailVerificationModel
      .findOne({ email: dto.email })
      .sort({ createdAt: -1 });
    if (
      last &&
      Date.now() -
        new Date((last as unknown as { createdAt: Date }).createdAt).getTime() <
        60_000
    ) {
      throw new BadRequestException('otp_rate_limited');
    }
    const code = String(Math.floor(100000 + Math.random() * 900000));
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000);
    const ev = await this.emailVerificationModel.create({
      email: dto.email,
      code,
      expiresAt,
    });
    await this.mailService.send({
      to: dto.email,
      subject: 'Your verification code',
      text: `Your OTP is ${code}. It expires in 10 minutes.`,
    });
    return { verificationId: String(ev._id) };
  }

  async verifyOtp(dto: VerifyOtpDto) {
    const ev = await this.emailVerificationModel
      .findOne({ email: dto.email })
      .sort({ createdAt: -1 })
      .lean();
    if (
      !ev ||
      ev.code !== dto.otp ||
      (ev.expiresAt && new Date(ev.expiresAt).getTime() < Date.now())
    ) {
      throw new BadRequestException('otp_invalid');
    }
    await this.emailVerificationModel.updateOne(
      { _id: ev._id },
      { $set: { verified: true } },
    );
    return { verificationId: String(ev._id) };
  }
}
