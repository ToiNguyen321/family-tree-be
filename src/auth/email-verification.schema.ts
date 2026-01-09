import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type EmailVerificationDocument = HydratedDocument<EmailVerification>;

@Schema({ timestamps: true })
export class EmailVerification {
  @Prop({ index: true })
  email: string;

  @Prop()
  code: string;

  @Prop()
  expiresAt: Date;

  @Prop({ default: false })
  verified: boolean;
}

export const EmailVerificationSchema =
  SchemaFactory.createForClass(EmailVerification);
EmailVerificationSchema.index({ email: 1, verified: 1 }, { unique: false });
