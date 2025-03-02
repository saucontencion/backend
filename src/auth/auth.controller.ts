import { Body, Controller, Get, Post, Request, UseGuards } from '@nestjs/common';
import { LoginDto } from './dto/login.dto';
import {RequestWithUser} from '../common/interfaces/requestWithUsers'
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { AuthGuard } from './guard/auth/auth.guard';
import { Roles } from './decorators/roles.decorators';
import { Role } from 'src/common/enum/role.enum';
import { RolesGuard } from './guard/roles.guard';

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


    @Get("profile")
    @Roles(Role.User)
    @UseGuards(AuthGuard, RolesGuard)
    profile(@Request() req: RequestWithUser ){

        return req.user
    }
}
