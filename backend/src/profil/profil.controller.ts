import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
  UseGuards,
  Request,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

import { ProfilService } from './profil.service';
import { CreateProfilDto } from './dto/create-profil.dto';
import { UpdateProfilDto } from './dto/update-profil.dto';

@Controller('profil')
@UseGuards(JwtAuthGuard)
export class ProfilController {
  constructor(private readonly profilService: ProfilService) {}

  @Post()
  create(@Body() createProfilDto: CreateProfilDto, @Request() req: any) {
    return this.profilService.create(createProfilDto, req.user.sub);
  }

  @Get()
  findAll(@Request() req: any) {
    return this.profilService.findAll(req.user.sub);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number, @Request() req: any) {
    return this.profilService.findOne(id, req.user.sub);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateProfilDto: UpdateProfilDto,
    @Request() req: any,
  ) {
    return this.profilService.update(id, updateProfilDto, req.user.sub);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number, @Request() req: any) {
    return this.profilService.remove(id, req.user.sub);
  }
}
