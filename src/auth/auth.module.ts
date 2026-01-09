import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { MongooseModule } from '@nestjs/mongoose';
import { PassportModule } from '@nestjs/passport';
import { MailModule } from '../common/mail/mail.module';
import { jwtConfig } from '../config/jwt.config';
import {
  UserFamilyContext,
  UserFamilyContextSchema,
} from '../contexts/user-family-context.schema';
import { Invitation, InvitationSchema } from '../invitations/invitation.schema';
import {
  FamilyMember,
  FamilyMemberSchema,
} from '../members/family-member.schema';
import { Person, PersonSchema } from '../persons/person.schema';
import { User, UserSchema } from '../users/user.schema';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import {
  EmailVerification,
  EmailVerificationSchema,
} from './email-verification.schema';
import { JwtStrategy } from './strategies/jwt.strategy';

@Module({
  imports: [
    PassportModule.register({ defaultStrategy: 'jwt' }),
    JwtModule.register(jwtConfig()),
    MailModule,
    MongooseModule.forFeature([
      { name: User.name, schema: UserSchema },
      { name: Person.name, schema: PersonSchema },
      { name: Invitation.name, schema: InvitationSchema },
      { name: UserFamilyContext.name, schema: UserFamilyContextSchema },
      { name: FamilyMember.name, schema: FamilyMemberSchema },
      { name: EmailVerification.name, schema: EmailVerificationSchema },
    ]),
  ],
  providers: [AuthService, JwtStrategy],
  controllers: [AuthController],
  exports: [AuthService],
})
export class AuthModule {}
