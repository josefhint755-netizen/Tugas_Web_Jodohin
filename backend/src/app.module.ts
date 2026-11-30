
import { Module } from '@nestjs/common';
import { ProfilModule } from './profil/profil.module';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }), PrismaModule, AuthModule, ProfilModule],
})
export class AppModule {}
