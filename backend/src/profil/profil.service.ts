
import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';
import { CreateProfilDto } from './dto/create-profil.dto';
import { UpdateProfilDto } from './dto/update-profil.dto';

@Injectable()
export class ProfilService {
  constructor(private prisma: PrismaService) {}

  async create(createProfilDto: CreateProfilDto, userId: number) {
    const duplicate = await this.prisma.profil.findFirst({
      where: {
        nama: {
          equals: createProfilDto.nama,
          mode: 'insensitive',
        },
        userId,
      },
    });

    if (duplicate) {
      throw new ConflictException('Nama profil sudah terdaftar');
    }

    return this.prisma.profil.create({
      data: { ...createProfilDto, userId },
    });
  }

  async findAll(userId: number) {
    return this.prisma.profil.findMany({ where: { userId }, orderBy: { createdAt: 'desc' } });
  }

  async findOne(id: number, userId: number) {
    const data = await this.prisma.profil.findUnique({
      where: { id, userId },
    });

    if (!data) {
      throw new NotFoundException('Profil tidak ditemukan');
    }

    return data;
  }

  async update(id: number, updateProfilDto: UpdateProfilDto, userId: number) {
    await this.findOne(id, userId);

    const namaBaru = updateProfilDto.nama;

    if (namaBaru !== undefined) {
      const duplicate = await this.prisma.profil.findFirst({
        where: {
          nama: {
            equals: namaBaru,
            mode: 'insensitive',
          },
          NOT: { id },
          userId,
        },
      });

      if (duplicate) {
        throw new ConflictException('Nama profil sudah digunakan');
      }
    }

    return this.prisma.profil.update({
      where: { id },
      data: updateProfilDto,
    });
  }

  async remove(id: number, userId: number) {
    await this.findOne(id, userId);

    return this.prisma.profil.delete({
      where: { id },
    });
  }
}
