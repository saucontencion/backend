import { Injectable } from '@nestjs/common';
import { UsersService } from 'src/users/users.service';

@Injectable()
export class AuthService {

    constructor(  
        private readonly userservice:UsersService
    ) {}

    login(loginDto){
        this.userservice.findbyEmail(loginDto)
        return "holiis"
    }
    register(registerDto){
        this.userservice.create(registerDto)
        return "register"
    }
}
