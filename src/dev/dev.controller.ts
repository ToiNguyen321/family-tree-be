import { Body, Controller, Delete, Post } from '@nestjs/common';
import { DevService } from './dev.service';

type SeedRequest = {
  families?: number;
  membersPerFamily?: number;
  withInvitations?: boolean;
  withUsers?: boolean;
};

@Controller('dev')
export class DevController {
  constructor(private readonly dev: DevService) {}

  @Post('seed')
  seed(@Body() body: SeedRequest) {
    return this.dev.seed(body);
  }

  @Delete('clean')
  clean() {
    return this.dev.clean();
  }

  // @Post('dev/nuke')
  // nuke() {
  //   return this.dev.nuke();
  // }
}
