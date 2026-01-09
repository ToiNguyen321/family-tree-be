import { Controller, Get, Request, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { JwtPayload } from '../common/interfaces/jwt-payload.interface';
import { ContextsService, FamilyTreeWithContextDto } from './contexts.service';

@Controller('contexts')
@UseGuards(JwtAuthGuard)
export class ContextsController {
  constructor(private readonly contextsService: ContextsService) {}

  @Get('my-family-trees')
  async getMyFamilyTrees(
    @Request() req: { user: JwtPayload },
  ): Promise<FamilyTreeWithContextDto[]> {
    const userId = req.user.sub;
    return await this.contextsService.getUserFamilyTrees(userId);
  }
}
