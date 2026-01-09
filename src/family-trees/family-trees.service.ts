import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import type { Model } from 'mongoose';
import { Types } from 'mongoose';
import { CreateFamilyTreeDto } from './dto/create-family-tree.dto';
import { FamilyTree } from './family-tree.schema';

@Injectable()
export class FamilyTreesService {
  constructor(
    @InjectModel(FamilyTree.name)
    private readonly familyTreeModel: Model<FamilyTree>,
  ) {}

  create(data: CreateFamilyTreeDto) {
    return this.familyTreeModel.create({
      name: data.name,
      region: data.region ?? 'north',
      rootPersonId: new Types.ObjectId(data.rootPersonId),
      createdBy: data.createdBy
        ? new Types.ObjectId(data.createdBy)
        : undefined,
    });
  }
}
