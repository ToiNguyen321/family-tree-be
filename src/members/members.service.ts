import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import type { Model } from 'mongoose';
import { Types } from 'mongoose';
import { PersonDocument } from '../persons/person.schema';
import { CreateMemberDto } from './dto/create-member.dto';
import { FamilyMember } from './family-member.schema';

@Injectable()
export class MembersService {
  constructor(
    @InjectModel(FamilyMember.name)
    private readonly memberModel: Model<FamilyMember>,
    @InjectModel(Person.name)
    private readonly personModel: Model<Person>,
  ) {}

  create(data: CreateMemberDto) {
    return this.memberModel.create({
      familyTreeId: new Types.ObjectId(data.familyTreeId),
      personId: new Types.ObjectId(data.personId),
      fatherId: data.fatherId ? new Types.ObjectId(data.fatherId) : undefined,
      motherId: data.motherId ? new Types.ObjectId(data.motherId) : undefined,
      generation: data.generation,
      role: data.role,
    });
  }

  async findByFamilyTree(familyTreeId: string) {
    const members = await this.memberModel
      .find({ familyTreeId: new Types.ObjectId(familyTreeId) })
      .populate<{ personId: PersonDocument }>('personId')
      .lean();

    return members.map((member) => ({
      _id: member._id.toString(),
      familyTreeId: member.familyTreeId.toString(),
      personId: member.personId._id.toString(),
      person: {
        fullName: member.personId.fullName,
        avatarUrl: member.personId.avatarUrl,
        occupation: member.personId.occupation,
        notes: member.personId.notes,
      },
      fatherId: member.fatherId?.toString(),
      motherId: member.motherId?.toString(),
      generation: member.generation,
      role: member.role,
      createdAt: (member as unknown as { createdAt: Date }).createdAt,
      updatedAt: (member as unknown as { updatedAt: Date }).updatedAt,
    }));
  }
}
