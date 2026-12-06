import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { AuthDto } from './auth.dto';

@Injectable()
export class AuthService {
  private users: { id: number; username: string; hash: string }[] = [];
  constructor(private jwt: JwtService) {}

  async register(dto: AuthDto) {
    if (this.users.find((u) => u.username === dto.username))
      throw new ConflictException('Username sudah dipakai');
    const user = { id: this.users.length + 1, username: dto.username, hash: await bcrypt.hash(dto.password, 10) };
    this.users.push(user);
    return { id: user.id, username: user.username };
  }

  async login(dto: AuthDto) {
    const user = this.users.find((u) => u.username === dto.username);
    if (!user || !(await bcrypt.compare(dto.password, user.hash)))
      throw new UnauthorizedException('Username atau password salah');
    const access_token = await this.jwt.signAsync({ sub: user.id, username: user.username });
    return { access_token };
  }
}
