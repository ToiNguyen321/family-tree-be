import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import type { Model } from 'mongoose';
import { Types } from 'mongoose';
import { CreateEventDto } from './dto/create-event.dto';
import { Event } from './event.schema';

@Injectable()
export class EventsService {
  constructor(
    @InjectModel(Event.name)
    private readonly eventModel: Model<Event>,
  ) {}

  create(data: CreateEventDto) {
    return this.eventModel.create({
      type: data.type,
      personId: data.personId ? new Types.ObjectId(data.personId) : undefined,
      familyTreeId: data.familyTreeId
        ? new Types.ObjectId(data.familyTreeId)
        : undefined,
      solarDate: data.solarDate ? new Date(data.solarDate) : undefined,
      lunarDay: data.lunarDay,
      lunarMonth: data.lunarMonth,
      lunarYear: data.lunarYear,
      ritualType: data.ritualType,
    });
  }
}
