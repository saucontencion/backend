import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Observable } from 'rxjs';
import { Role } from 'src/common/enum/role.enum';
import { ROLES_KEY } from '../constants/roles_key';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(
    private readonly reflector :Reflector 
  ){}
  canActivate(context: ExecutionContext): boolean  {
    const role = this.reflector.getAllAndOverride<Role>(ROLES_KEY,[
      context.getHandler(),
      context.getClass(),
    ])
    if (!role) {
      return true;
    }

    const { user } = context.switchToHttp().getRequest();

    if(user.role === Role.Admin) {
      return true;
    }
    if(user.role === Role.Zoo) { return true}
      
    return role === user.role;
  }
}
