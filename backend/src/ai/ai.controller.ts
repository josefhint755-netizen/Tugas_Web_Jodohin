import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { AiService } from './ai.service';
import { DraftProfileDto } from './dto/draft-profile.dto';

@Controller('ai')
@UseGuards(JwtAuthGuard)
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Post('draft-profile')
  createDraft(@Body() dto: DraftProfileDto) {
    return this.aiService.createDraft(dto.deskripsi);
  }
}
