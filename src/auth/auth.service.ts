import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from 'src/users/users.service';
import { SyncUserDto } from './dto/sync-user.dto';
import { JwtService } from '@nestjs/jwt';
import { RequestWithUser } from 'src/common/interfaces/requestWithUsers';
import { Role } from 'src/common/enum/role.enum';

@Injectable()
export class AuthService {
  constructor(
    private readonly userservice: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  async getRole(sub: string) {
    const user = await this.userservice.findByAuthSub(sub);
    if (!user) {
      throw new UnauthorizedException('Invalid sub');
    }
    return { sub: user.authSub, role: user.role };
  }

  async syncUser({ sub, name }: SyncUserDto) {
    const trimmedName = name?.trim();
    let user = await this.userservice.findByAuthSub(sub);

    if (!user) {
      user = await this.userservice.create({
        authSub: sub,
        name: trimmedName || 'Usuario',
        role: Role.User,
      });
    } else if (trimmedName && !user.name) {
      await this.userservice.update(user.id, { name: trimmedName });
      user.name = trimmedName;
    }

    return {
      id: user.id,
      sub: user.authSub,
      name: user.name,
      role: user.role,
    };
  }

  // TODO(limpieza): demo sin uso, solo llamado desde GET /auth/profile; cambia el rol a zoo.
  async zooup(user: RequestWithUser) {
    await this.userservice.update(user.userId, { role: Role.Zoo });
    const payload = { sub: user.sub, role: Role.Zoo };
    const token = await this.jwtService.signAsync(payload);
    return { ...user, token };
  }
}
