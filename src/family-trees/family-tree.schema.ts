import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

export type FamilyTreeDocument = HydratedDocument<FamilyTree>;

@Schema({ timestamps: true })
export class FamilyTree {
  @Prop({ required: true })
  name: string;

  @Prop({ enum: ['north', 'central', 'south'], default: 'north' })
  region: string;

  @Prop({ type: Types.ObjectId, ref: 'Person', required: true })
  rootPersonId: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'User' })
  createdBy: Types.ObjectId;
}

export const FamilyTreeSchema = SchemaFactory.createForClass(FamilyTree);
