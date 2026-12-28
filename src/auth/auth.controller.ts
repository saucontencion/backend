import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { LoginDto } from './dto/login.dto';
import {RequestWithUser} from '../common/interfaces/requestWithUsers'
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { SyncUserDto } from './dto/sync-user.dto';
import { SetPasswordDto } from './dto/set-password.dto';
import { ClearPasswordDto } from './dto/clear-password.dto';
import { Auth } from './decorators/auth.decorators';
import { Role } from '../common/enum/role.enum';
import { ActiveUser } from 'src/common/decorator/activeUser.decorator';
import { ApiBearerAuth } from '@nestjs/swagger';
import { AuthGuard } from './guard/auth/auth.guard';
import { InternalGuard } from './guard/internal/internal.guard';


@Controller('auth')
export class AuthController {

    constructor( private readonly authService : AuthService){}

    @Post('login')
    login(@Body() loginDto:LoginDto){
        return this.authService.login(loginDto)
    }

    @Post('register')
    register(@Body() registerDto: RegisterDto){
        return this.authService.register(registerDto)
    }

    @Post('sync')
    @UseGuards(InternalGuard)
    sync(@Body() syncUserDto: SyncUserDto) {
        return this.authService.syncUser(syncUserDto)
    }

    @Post('clear-password')
    @UseGuards(InternalGuard)
    clearPassword(@Body() clearPasswordDto: ClearPasswordDto) {
        return this.authService.clearPassword(clearPasswordDto.email)
    }

    // TODO(limpieza): endpoint demo sin uso desde el frontend; además muta el rol a zoo.
    @ApiBearerAuth()
    @Get("profile")
    @Auth(Role.User)
    profile(@ActiveUser() user: RequestWithUser ){
        return this.authService.zooup(user)
    }

    @ApiBearerAuth()
    @Get("role")
    @UseGuards(AuthGuard)
    role(@ActiveUser() user: RequestWithUser) {
        return this.authService.getRole(user.email)
    }

    @ApiBearerAuth()
    @Post("set-password")
    @Auth(Role.User)
    setPassword(@ActiveUser() user: RequestWithUser, @Body() dto: SetPasswordDto) {
        return this.authService.setPassword(user.email, dto.password)
    }
}
