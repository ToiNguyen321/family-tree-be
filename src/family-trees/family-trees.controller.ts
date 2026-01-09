import { Body, Controller, Post } from '@nestjs/common';
import { FamilyTreesService } from './family-trees.service';
import { CreateFamilyTreeDto } from './dto/create-family-tree.dto';

@Controller('family-trees')
export class FamilyTreesController {
  constructor(private readonly service: FamilyTreesService) {}

  @Post()
  create(@Body() dto: CreateFamilyTreeDto) {
    return this.service.create(dto);
  }
}
