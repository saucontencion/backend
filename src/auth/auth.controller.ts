import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { RequestWithUser } from '../common/interfaces/requestWithUsers';
import { AuthService } from './auth.service';
import { SyncUserDto } from './dto/sync-user.dto';
import { Auth } from './decorators/auth.decorators';
import { Role } from '../common/enum/role.enum';
import { ActiveUser } from 'src/common/decorator/activeUser.decorator';
import { ApiBearerAuth } from '@nestjs/swagger';
import { AuthGuard } from './guard/auth/auth.guard';
import { InternalGuard } from './guard/internal/internal.guard';
import { InternalScope } from './decorators/internal-scope.decorator';

// La identidad (email, contraseña, sesión) vive en Next/Neon.
// Nest solo recibe el sub opaco desde el BFF y resuelve el usuario de negocio.
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('sync')
  @InternalScope('auth:sync')
  @UseGuards(InternalGuard)
  sync(@Body() syncUserDto: SyncUserDto) {
    return this.authService.syncUser(syncUserDto);
  }

  // TODO(limpieza): endpoint demo sin uso desde el frontend; además muta el rol a zoo.
  @ApiBearerAuth()
  @Get('profile')
  @Auth(Role.User)
  profile(@ActiveUser() user: RequestWithUser) {
    return this.authService.zooup(user);
  }

  @ApiBearerAuth()
  @Get('role')
  @UseGuards(AuthGuard)
  role(@ActiveUser() user: RequestWithUser) {
    return this.authService.getRole(user.sub);
  }
}
