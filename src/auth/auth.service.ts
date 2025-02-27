import { BadRequestException, Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from 'src/users/users.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import * as bcryptjs from "bcryptjs"

@Injectable()
export class AuthService {

    constructor(  
        private readonly userservice:UsersService
    ) {}

    async login({email,password}:LoginDto){
        const user = await this.userservice.findbyEmail(email)
        if (!user) {
            throw new UnauthorizedException("Invalid email");
        }
        const booleanPasword = await bcryptjs.compare(password, user.password)
        if (!booleanPasword){
            throw new UnauthorizedException("invalid password")
        }
        return  {...user,msg :"(auth): implementar endpoint de login con validación de credenciales", status: 200}
    }
    async register( register :RegisterDto){
        const {name,password,email} = register;
        const user = await this.userservice.findbyEmail(email) 
        if (user) {
            throw new BadRequestException(" ya existe")
        }
        return await this.userservice.create({...register, password: await bcryptjs.hash(password,10)})
        
    }
}
