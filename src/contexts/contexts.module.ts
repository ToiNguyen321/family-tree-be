import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import {
  FamilyTree,
  FamilyTreeSchema,
} from '../family-trees/family-tree.schema';
import {
  FamilyMember,
  FamilyMemberSchema,
} from '../members/family-member.schema';
import { ContextsController } from './contexts.controller';
import { ContextsService } from './contexts.service';
import {
  UserFamilyContext,
  UserFamilyContextSchema,
} from './user-family-context.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: UserFamilyContext.name, schema: UserFamilyContextSchema },
      { name: FamilyTree.name, schema: FamilyTreeSchema },
      { name: FamilyMember.name, schema: FamilyMemberSchema },
    ]),
  ],
  controllers: [ContextsController],
  providers: [ContextsService],
  exports: [ContextsService],
})
export class ContextsModule {}
