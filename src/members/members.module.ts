import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { FamilyMember, FamilyMemberSchema } from './family-member.schema';
import { MembersService } from './members.service';
import { MembersController } from './members.controller';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: FamilyMember.name, schema: FamilyMemberSchema },
    ]),
  ],
  controllers: [MembersController],
  providers: [MembersService],
  exports: [MongooseModule, MembersService],
})
export class MembersModule {}
