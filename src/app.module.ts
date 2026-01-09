import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { databaseConfig } from './config/database.config';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { PersonsModule } from './persons/persons.module';
import { FamilyTreesModule } from './family-trees/family-trees.module';
import { MembersModule } from './members/members.module';
import { ContextsModule } from './contexts/contexts.module';
import { EventsModule } from './events/events.module';
import { InvitationsModule } from './invitations/invitations.module';
import { DevModule } from './dev/dev.module';

@Module({
  imports: [
    MongooseModule.forRootAsync({ useFactory: databaseConfig }),
    AuthModule,
    UsersModule,
    PersonsModule,
    FamilyTreesModule,
    MembersModule,
    ContextsModule,
    EventsModule,
    InvitationsModule,
    DevModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
