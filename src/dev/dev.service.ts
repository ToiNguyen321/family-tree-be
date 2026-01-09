import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import * as bcrypt from 'bcryptjs';
import type { Model } from 'mongoose';
import { Types } from 'mongoose';
import { UserFamilyContext } from '../contexts/user-family-context.schema';
import { Event } from '../events/event.schema';
import { FamilyTree } from '../family-trees/family-tree.schema';
import { Invitation } from '../invitations/invitation.schema';
import { FamilyMember } from '../members/family-member.schema';
import { Person } from '../persons/person.schema';
import { User } from '../users/user.schema';

type SeedRequest = {
  families?: number;
  membersPerFamily?: number;
  withInvitations?: boolean;
  withUsers?: boolean;
};

@Injectable()
export class DevService {
  constructor(
    @InjectModel(Person.name) private readonly personModel: Model<Person>,
    @InjectModel(FamilyTree.name)
    private readonly treeModel: Model<FamilyTree>,
    @InjectModel(FamilyMember.name)
    private readonly memberModel: Model<FamilyMember>,
    @InjectModel(User.name) private readonly userModel: Model<User>,
    @InjectModel(Event.name) private readonly eventModel: Model<Event>,
    @InjectModel(Invitation.name)
    private readonly invitationModel: Model<Invitation>,
    @InjectModel(UserFamilyContext.name)
    private readonly contextModel: Model<UserFamilyContext>,
  ) {}

  private rand(arr: string[]) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  private name() {
    const first = this.rand([
      'Nguyen',
      'Tran',
      'Le',
      'Pham',
      'Hoang',
      'Phan',
      'Vu',
    ]);
    const middle = this.rand(['Van', 'Thi', 'Duc', 'Quang', 'Minh', 'Thanh']);
    const last = this.rand([
      'An',
      'Binh',
      'Chi',
      'Dung',
      'Hoa',
      'Khanh',
      'Lan',
      'My',
      'Nam',
      'Phong',
      'Quyen',
      'Son',
      'Tam',
      'Vy',
    ]);
    return `${first} ${middle} ${last}`;
  }

  private occupation() {
    return this.rand([
      'Engineer',
      'Teacher',
      'Doctor',
      'Farmer',
      'Designer',
      'Developer',
      'Artist',
      'Manager',
      'Nurse',
    ]);
  }

  private avatar() {
    const seed = Math.floor(Math.random() * 1000);
    return `https://api.dicebear.com/7.x/identicon/svg?seed=${seed}`;
  }

  async seed(req: SeedRequest = {}) {
    const families = req.families ?? 3;
    const membersPerFamily = req.membersPerFamily ?? 40;
    const withInvitations = req.withInvitations ?? true;
    const withUsers = req.withUsers ?? true;

    const result: any[] = [];
    for (let f = 0; f < families; f++) {
      const rootPerson = await this.personModel.create({
        fullName: this.name(),
        gender: this.rand(['male', 'female']),
        avatarUrl: this.avatar(),
        occupation: this.occupation(),
        notes: 'Root person',
      });
      const tree = await this.treeModel.create({
        name: `Gia phả ${f + 1}`,
        region: this.rand(['north', 'central', 'south']),
        rootPersonId: rootPerson._id,
      });

      const persons: Types.ObjectId[] = [rootPerson._id];
      for (let i = 1; i < membersPerFamily; i++) {
        const p = await this.personModel.create({
          fullName: this.name(),
          gender: this.rand(['male', 'female']),
          avatarUrl: this.avatar(),
          occupation: this.occupation(),
          notes: `Member ${i}`,
          dateOfBirth: new Date(
            1950 + Math.floor(Math.random() * 60),
            Math.floor(Math.random() * 12),
            Math.floor(Math.random() * 28) + 1,
          ),
        });
        persons.push(p._id);
      }

      const members: Types.ObjectId[] = [];
      const rootMember = await this.memberModel.create({
        familyTreeId: tree._id,
        personId: rootPerson._id,
        generation: 1,
        role: 'root',
        notes: 'Founder',
      });
      members.push(rootMember._id);

      for (let i = 1; i < persons.length; i++) {
        const gen = 1 + Math.floor(Math.random() * 5);
        const role = this.rand(['normal', 'spouse']);
        const father =
          Math.random() > 0.7
            ? members[Math.floor(Math.random() * members.length)]
            : undefined;
        const mother =
          Math.random() > 0.7
            ? members[Math.floor(Math.random() * members.length)]
            : undefined;
        const m = await this.memberModel.create({
          familyTreeId: tree._id,
          personId: persons[i],
          generation: gen,
          role,
          fatherId: father,
          motherId: mother,
          notes: 'Auto generated',
        });
        members.push(m._id);

        if (Math.random() > 0.5) {
          await this.eventModel.create({
            type: 'birthday',
            personId: persons[i],
            familyTreeId: tree._id,
            solarDate: new Date(
              1950 + Math.floor(Math.random() * 60),
              Math.floor(Math.random() * 12),
              Math.floor(Math.random() * 28) + 1,
            ),
          });
        }
      }

      if (withInvitations) {
        for (let k = 0; k < Math.min(10, members.length); k++) {
          const memberId = members[k];
          const inv = await this.invitationModel.create({
            familyTreeId: tree._id,
            targetMemberId: memberId,
            email: `user${f}_${k}@example.com`,
            side: this.rand([
              'paternal',
              'maternal',
              'spouse_paternal',
              'spouse_maternal',
            ]),
            role: this.rand(['owner', 'editor', 'viewer']),
            token:
              Math.random().toString(36).slice(2) +
              Math.random().toString(36).slice(2),
            status: 'pending',
          });
          result.push(inv);
        }
      }

      if (withUsers) {
        for (let u = 0; u < Math.min(5, members.length); u++) {
          const memberId = members[u];
          const member = await this.memberModel
            .findById(memberId)
            .select('personId');
          if (!member) continue;
          const user = await this.userModel.create({
            email: `linked${f}_${u}@example.com`,
            passwordHash: await bcrypt.hash('password123', 10),
            personId: member.personId,
            status: 'active',
            avatarUrl: this.avatar(),
            emailVerifiedAt: new Date(),
          });
          await this.contextModel.create({
            userId: user._id,
            familyTreeId: tree._id,
            asMemberId: memberId,
            side: this.rand([
              'paternal',
              'maternal',
              'spouse_paternal',
              'spouse_maternal',
            ]),
            role: this.rand(['owner', 'editor', 'viewer']),
          });
          result.push(user);
        }
      }
    }
    return { ok: true, created: result.length };
  }

  async clean() {
    const dbName = this.personModel.db.name;

    const results = {
      db: dbName,
      context: (await this.contextModel.deleteMany({})).deletedCount,
      invitations: (await this.invitationModel.deleteMany({})).deletedCount,
      events: (await this.eventModel.deleteMany({})).deletedCount,
      members: (await this.memberModel.deleteMany({})).deletedCount,
      trees: (await this.treeModel.deleteMany({})).deletedCount,
      persons: (await this.personModel.deleteMany({})).deletedCount,
      users: (await this.userModel.deleteMany({})).deletedCount,
    };

    return {
      ok: true,
      message: 'Clean completed',
      results,
    };
  }

  /* =======================
     NUKE (DEV ONLY)
     ======================= */
  // async nuke() {
  //   const db = this.personModel.db;
  //   const collections = await db.collections();

  //   const deleted: Record<string, number> = {};

  //   for (const collection of collections) {
  //     const res = await collection.deleteMany({});
  //     deleted[collection.collectionName] = res.deletedCount ?? 0;
  //   }

  //   return {
  //     ok: true,
  //     db: db.name,
  //     deleted,
  //   };
  // }
}
