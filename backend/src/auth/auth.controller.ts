import { Body, Controller, HttpException, HttpStatus, Post, Req } from '@nestjs/common';
import type { Request } from 'express';
import { CredentialsDto } from './dto/credentials.dto';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  private attempts = new Map<string, { count: number; resetAt: number }>();
  constructor(private auth: AuthService) {}

  @Post('register')
  register(@Body() body: CredentialsDto) {
    return this.auth.register(body.email, body.password);
  }

  @Post('login')
  login(@Body() body: CredentialsDto, @Req() req: Request) {
    const key = req.ip || 'unknown';
    const now = Date.now();
    const entry = this.attempts.get(key);
    if (entry && now < entry.resetAt && entry.count >= 10) {
      throw new HttpException('Terlalu banyak percobaan. Coba lagi setelah 15 menit.', HttpStatus.TOO_MANY_REQUESTS);
    }
    if (!entry || now >= entry.resetAt) this.attempts.set(key, { count: 1, resetAt: now + 15 * 60_000 });
    else entry.count++;
    return this.auth.login(body.email, body.password);
  }
}
