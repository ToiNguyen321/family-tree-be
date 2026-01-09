import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

export type FamilyMemberDocument = HydratedDocument<FamilyMember>;

@Schema({ timestamps: true })
export class FamilyMember {
  @Prop({ type: Types.ObjectId, ref: 'FamilyTree', index: true })
  familyTreeId: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'Person', index: true })
  personId: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'FamilyMember' })
  fatherId?: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'FamilyMember' })
  motherId?: Types.ObjectId;

  @Prop({ required: true })
  generation: number;

  @Prop({ enum: ['root', 'normal', 'spouse'], default: 'normal' })
  role: string;

  @Prop()
  notes?: string;
}

export const FamilyMemberSchema = SchemaFactory.createForClass(FamilyMember);
FamilyMemberSchema.index({ familyTreeId: 1, personId: 1 }, { unique: true });
