import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

export type UserFamilyContextDocument = HydratedDocument<UserFamilyContext>;

@Schema({ timestamps: true })
export class UserFamilyContext {
  @Prop({ type: Types.ObjectId, ref: 'User', index: true })
  userId: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'FamilyTree', index: true })
  familyTreeId: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'FamilyMember' })
  asMemberId: Types.ObjectId;

  @Prop({
    enum: ['paternal', 'maternal', 'spouse_paternal', 'spouse_maternal'],
  })
  side: string;

  @Prop({ enum: ['owner', 'editor', 'viewer'], default: 'viewer' })
  role: string;
}

export const UserFamilyContextSchema =
  SchemaFactory.createForClass(UserFamilyContext);
UserFamilyContextSchema.index(
  { userId: 1, familyTreeId: 1, asMemberId: 1, side: 1 },
  { unique: true },
);
