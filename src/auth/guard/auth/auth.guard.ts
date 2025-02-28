import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Request } from 'express';
import { jwtConstants } from 'src/auth/constants/jwt.constants';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    private readonly jwtservice : JwtService
  ){}

  async canActivate(context: ExecutionContext,): Promise<boolean> {

    const request = context.switchToHttp().getRequest();
    const token = this.extractTokenFromHeaders(request)
    if (!token) {
      throw new UnauthorizedException("token no venia papu")
    }
    try {
      const playload = await this.jwtservice.verifyAsync(token,{
        secret: jwtConstants.secret,
      })
      request.user = playload;
    } catch (error) {
      console.log(error)
      throw new UnauthorizedException("playload no coincide papu")
    }
    return true;
  }
  private extractTokenFromHeaders(request: Request) {
    const headersAuth = request.headers.authorization;
    const [type, token] = headersAuth?.split(" ") ?? []
    return type === "Bearer" ? token : undefined;

  }
}
