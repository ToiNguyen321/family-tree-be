import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { CreateMemberDto } from './dto/create-member.dto';
import { MembersService } from './members.service';

@Controller('members')
export class MembersController {
  constructor(private readonly service: MembersService) {}

  @Post()
  create(@Body() dto: CreateMemberDto) {
    return this.service.create(dto);
  }

  @Get('family-tree/:familyTreeId')
  findByFamilyTree(@Param('familyTreeId') familyTreeId: string) {
    return this.service.findByFamilyTree(familyTreeId);
  }
}
