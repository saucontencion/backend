import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Request } from 'express';
import { UsersService } from 'src/users/users.service';
import { RequestWithUser } from 'src/common/interfaces/requestWithUsers';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    private readonly jwtservice: JwtService,
    private readonly usersService: UsersService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<Request>();
    const token = this.extractTokenFromHeaders(request);
    if (!token) {
      throw new UnauthorizedException('token no venia papu');
    }
    try {
      const payload = await this.jwtservice.verifyAsync<{ sub?: string }>(token);
      if (!payload.sub) {
        throw new UnauthorizedException('token sin sub');
      }
      // El rol y el id interno se resuelven desde la BD de Nest, nunca desde el token.
      const user = await this.usersService.findByAuthSub(payload.sub);
      if (!user) {
        throw new UnauthorizedException('usuario no vinculado');
      }
      (request as Request & { user: RequestWithUser }).user = {
        sub: user.authSub,
        userId: user.id,
        role: user.role,
      } as RequestWithUser;
    } catch {
      throw new UnauthorizedException('virifyAsync no coincide papu');
    }
    return true;
  }

  private extractTokenFromHeaders(request: Request) {
    const headersAuth = request.headers.authorization;
    const [type, token] = headersAuth?.split(' ') ?? [];
    return type === 'Bearer' ? token : undefined;
  }
}
