import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import {
  FamilyTree,
  FamilyTreeDocument,
} from '../family-trees/family-tree.schema';
import {
  FamilyMember,
  FamilyMemberDocument,
} from '../members/family-member.schema';
import {
  UserFamilyContext,
  UserFamilyContextDocument,
} from './user-family-context.schema';

export class FamilyTreeWithContextDto {
  familyTreeId: string;
  familyTreeName: string;
  asMemberId?: string;
  asMemberName?: string;
  role: string;
  side: string;
  createdAt: Date;
  updatedAt: Date;
}

@Injectable()
export class ContextsService {
  constructor(
    @InjectModel(UserFamilyContext.name)
    private userFamilyContextModel: Model<UserFamilyContextDocument>,
    @InjectModel(FamilyTree.name)
    private familyTreeModel: Model<FamilyTreeDocument>,
    @InjectModel(FamilyMember.name)
    private familyMemberModel: Model<FamilyMemberDocument>,
  ) {}

  async getUserFamilyTrees(
    userId: string,
  ): Promise<FamilyTreeWithContextDto[]> {
    const contexts = await this.userFamilyContextModel
      .find({ userId: new Types.ObjectId(userId) })
      .populate('familyTreeId')
      .populate({
        path: 'asMemberId',
        populate: {
          path: 'personId',
          select: 'fullName',
        },
      })
      .exec();

    return contexts
      .map((context) => {
        const familyTree =
          context.familyTreeId as unknown as FamilyTreeDocument | null;
        const familyMember = context.asMemberId as unknown as
          | (FamilyMemberDocument & { personId?: { fullName?: string } })
          | null;

        // Skip contexts with missing family tree
        if (!familyTree) {
          return null;
        }

        return {
          familyTreeId: familyTree._id.toString(),
          familyTreeName: familyTree.name,
          asMemberId: familyMember?._id?.toString(),
          asMemberName: familyMember?.personId?.fullName,
          role: context.role,
          side: context.side,
          createdAt: (context as unknown as { createdAt: Date }).createdAt,
          updatedAt: (context as unknown as { updatedAt: Date }).updatedAt,
        };
      })
      .filter(Boolean) as FamilyTreeWithContextDto[];
  }
}
