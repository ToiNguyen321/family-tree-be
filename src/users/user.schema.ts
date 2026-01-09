import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

export type UserDocument = HydratedDocument<User>;

@Schema({ timestamps: true })
export class User {
  @Prop({ unique: true, sparse: true })
  email?: string;

  @Prop({ unique: true, sparse: true })
  phone?: string;

  @Prop()
  avatarUrl?: string;

  @Prop({ required: true })
  passwordHash: string;

  @Prop({ type: Types.ObjectId, ref: 'Person', unique: true, sparse: true })
  personId: Types.ObjectId;

  @Prop({ default: 'active' })
  status: string;

  @Prop()
  emailVerifiedAt?: Date;
}

export const UserSchema = SchemaFactory.createForClass(User);
