import { BadRequestException, Injectable, ParseUUIDPipe, UnauthorizedException } from '@nestjs/common';
import { UsersService } from 'src/users/users.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import * as bcryptjs from "bcryptjs"
import { JwtService } from '@nestjs/jwt';
import { RequestWithUser } from 'src/common/interfaces/requestWithUsers';
import { Role } from 'src/common/enum/role.enum';

@Injectable()
export class AuthService {

    constructor(  
        private readonly userservice:UsersService,
        private readonly jwtService: JwtService
    ) {}

    async login({email,password}:LoginDto){
        const user = await this.userservice.findOneEmailWithPasword(email)
        if (!user) {
            throw new UnauthorizedException("Invalid email");
        }
        const booleanPasword = await bcryptjs.compare(password, user.password)
        if (!booleanPasword){
            throw new UnauthorizedException("invalid password")
        }
        const payload = {email: user.email,role:user.role};
        const token = await this.jwtService.signAsync(payload)
        return  {...user, token}
    }
    async register( register :RegisterDto){
        const {name,password,email} = register;
        const user = await this.userservice.findbyEmail(email) 
        if (user) {
            throw new BadRequestException(" ya existe")
        }
        return await this.userservice.create({...register, password: await bcryptjs.hash(password,10)})
        
    }
    async zooup (user:RequestWithUser) {
        const {id} = await this.userservice.findbyEmail(user.email)
        await this.userservice.update(id,{role: Role.Zoo}) 
        const payload = {email: user.email, role: Role.Zoo};
        const token = await this.jwtService.signAsync(payload)
        return  {...user, token}
    }
}
