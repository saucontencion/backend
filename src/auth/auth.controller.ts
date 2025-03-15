import { Body, Controller, Get, Post, Request, UseGuards } from '@nestjs/common';
import { LoginDto } from './dto/login.dto';
import {RequestWithUser} from '../common/interfaces/requestWithUsers'
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { Auth } from './decorators/auth.decorators';
import { Role } from '../common/enum/role.enum';
import { ActiveUser } from 'src/common/decorator/activeUser.decorator';
import { ApiBearerAuth } from '@nestjs/swagger';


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

    @ApiBearerAuth()
    @Get("profile")
    @Auth(Role.User)
    profile(@ActiveUser() user: RequestWithUser ){
        return this.authService.zooup(user)
    }
}
