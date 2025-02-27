import { BadRequestException, Injectable } from '@nestjs/common';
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
        return await this.userservice.findbyEmail(email)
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
