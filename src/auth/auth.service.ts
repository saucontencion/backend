import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { UsersService } from 'src/users/users.service';

@Injectable()
export class AuthService {

    constructor(  
        private readonly userservice:UsersService
    ) {}

    login(loginDto){
        this.userservice.findbyEmail(loginDto)
        return
    }
    signup(signupDto){
        this.userservice.create(signupDto)
    }
}
