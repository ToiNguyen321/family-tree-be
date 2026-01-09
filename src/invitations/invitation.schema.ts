import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

export type InvitationDocument = HydratedDocument<Invitation>;

@Schema({ timestamps: true })
export class Invitation {
  @Prop({ type: Types.ObjectId, ref: 'FamilyTree' })
  familyTreeId: Types.ObjectId;

  @Prop()
  email?: string;

  @Prop({ type: Types.ObjectId, ref: 'FamilyMember' })
  targetMemberId: Types.ObjectId;

  @Prop()
  side: string;

  @Prop()
  role: string;

  @Prop()
  token: string;

  @Prop({ default: 'pending' })
  status: string;
}

export const InvitationSchema = SchemaFactory.createForClass(Invitation);
InvitationSchema.index({ token: 1 }, { unique: true });
