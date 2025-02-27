import { Injectable } from '@nestjs/common';
import { UsersService } from 'src/users/users.service';

@Injectable()
export class AuthService {

    constructor(  
        private readonly userservice:UsersService
    ) {}

    async login(loginDto){
        return await this.userservice.findbyEmail(loginDto)
    }
    async register(registerDto){
        return await this.userservice.create(registerDto)
        
    }
}
