import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from './entities/user.entity';

@Injectable()
export class UsersService {
  private readonly users: User[]= [{id:1, name:"estrong",email:"mail1@gmail.com"},{id:2, name:"dis",email:"mail2@mail.com"}] 

  create(createUserDto: CreateUserDto) {
    let iter = this.users.length +1
    const newUser = {id: iter, name:`create`,email: `mail${iter}@gmail.xom`}
    return this.users ;
  }

  findAll() {
    return `This action returns all users`;
  }

  findOne(id: number) {
    return `This action returns a #${id} user`;
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    return `This action updates a #${id} user`;
  }

  remove(id: number) {
    return `This action removes a #${id} user`;
  }
}
