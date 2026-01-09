import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import {
  UserFamilyContext,
  UserFamilyContextSchema,
} from '../contexts/user-family-context.schema';
import { Event, EventSchema } from '../events/event.schema';
import {
  FamilyTree,
  FamilyTreeSchema,
} from '../family-trees/family-tree.schema';
import { Invitation, InvitationSchema } from '../invitations/invitation.schema';
import {
  FamilyMember,
  FamilyMemberSchema,
} from '../members/family-member.schema';
import { Person, PersonSchema } from '../persons/person.schema';
import { User, UserSchema } from '../users/user.schema';
import { DevController } from './dev.controller';
import { DevService } from './dev.service';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Person.name, schema: PersonSchema },
      { name: FamilyTree.name, schema: FamilyTreeSchema },
      { name: FamilyMember.name, schema: FamilyMemberSchema },
      { name: User.name, schema: UserSchema },
      { name: Event.name, schema: EventSchema },
      { name: Invitation.name, schema: InvitationSchema },
      { name: UserFamilyContext.name, schema: UserFamilyContextSchema },
    ]),
  ],
  controllers: [DevController],
  providers: [DevService],
})
export class DevModule {}
