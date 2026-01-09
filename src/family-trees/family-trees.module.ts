import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { FamilyTree, FamilyTreeSchema } from './family-tree.schema';
import { FamilyTreesService } from './family-trees.service';
import { FamilyTreesController } from './family-trees.controller';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: FamilyTree.name, schema: FamilyTreeSchema },
    ]),
  ],
  controllers: [FamilyTreesController],
  providers: [FamilyTreesService],
  exports: [MongooseModule, FamilyTreesService],
})
export class FamilyTreesModule {}
