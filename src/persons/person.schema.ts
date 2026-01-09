import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type PersonDocument = HydratedDocument<Person>;

@Schema({ timestamps: true })
export class Person {
  @Prop({ required: true })
  fullName: string;

  @Prop()
  avatarUrl?: string;

  @Prop({ enum: ['male', 'female', 'other'] })
  gender?: string;

  @Prop()
  occupation?: string;

  @Prop()
  dateOfBirth?: Date;

  @Prop()
  dateOfDeath?: Date;

  @Prop()
  notes?: string;
}

export const PersonSchema = SchemaFactory.createForClass(Person);
