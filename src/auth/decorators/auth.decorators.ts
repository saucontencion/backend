import { applyDecorators, UseGuards } from '@nestjs/common';
import { AuthGuard } from '../guard/auth/auth.guard';
import { RolesGuard } from '../guard/roles.guard';
import { Roles } from './roles.decorators';
import { Role } from 'src/common/enum/role.enum';

export function Auth(role: Role) {
  return applyDecorators(Roles(role), UseGuards(AuthGuard, RolesGuard));
}