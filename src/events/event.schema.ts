import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

export type EventDocument = HydratedDocument<Event>;

@Schema({ timestamps: true })
export class Event {
  @Prop({
    enum: ['birthday', 'death_notice', 'death_ritual', 'death_anniversary'],
  })
  type: string;

  @Prop({ type: Types.ObjectId, ref: 'Person' })
  personId: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'FamilyTree' })
  familyTreeId: Types.ObjectId;

  @Prop()
  solarDate?: Date;

  @Prop()
  lunarDay?: number;

  @Prop()
  lunarMonth?: number;

  @Prop()
  lunarYear?: number;

  @Prop()
  ritualType?: string;
}

export const EventSchema = SchemaFactory.createForClass(Event);
