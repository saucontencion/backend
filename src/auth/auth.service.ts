import { Injectable, UnauthorizedException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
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

  async syncUser({ sub, name, email }: SyncUserDto) {
    const trimmedName = name?.trim();
    const normalizedEmail = email?.trim().toLowerCase() || null;
    let user = await this.userservice.findByAuthSub(sub);

    if (!user) {
      const data = {
        authSub: sub,
        name: trimmedName || 'Usuario',
        role: Role.User,
        email: normalizedEmail,
      };
      const emailOwner = normalizedEmail
        ? await this.userservice.findbyEmail(normalizedEmail)
        : null;

      try {
        user = await this.userservice.create(
          emailOwner ? { ...data, email: null } : data,
        );
      } catch (error) {
        if (!normalizedEmail || !this.isUniqueConstraintError(error)) {
          throw error;
        }
        user = await this.userservice.create({ ...data, email: null });
      }
    } else {
      if (trimmedName && !user.name) {
        await this.userservice.update(user.id, { name: trimmedName });
        user.name = trimmedName;
      }

      if (normalizedEmail && normalizedEmail !== user.email) {
        const emailOwner = await this.userservice.findbyEmail(normalizedEmail);
        if (!emailOwner || emailOwner.id === user.id) {
          try {
            await this.userservice.update(user.id, { email: normalizedEmail });
            user.email = normalizedEmail;
          } catch (error) {
            if (!this.isUniqueConstraintError(error)) {
              throw error;
            }
          }
        }
      }
    }

    return {
      id: user.id,
      sub: user.authSub,
      name: user.name,
      role: user.role,
    };
  }

  private isUniqueConstraintError(error: unknown): boolean {
    return (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === 'P2002'
    );
  }

  // TODO(limpieza): demo sin uso, solo llamado desde GET /auth/profile; cambia el rol a zoo.
  async zooup(user: RequestWithUser) {
    await this.userservice.update(user.userId, { role: Role.Zoo });
    const payload = { sub: user.sub, role: Role.Zoo };
    const token = await this.jwtService.signAsync(payload);
    return { ...user, token };
  }
}
