import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from './entities/user.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class UsersService {
  @InjectRepository(User)
  private readonly userRepository: Repository<User>

  private readonly users: User[]= [{id:1, name:"estrong",email:"mail1@gmail.com",password:"abc123",rol:"User"},{id:2, name:"dis",email:"mail2@mail.com",password:"abc123",rol:"Admin"}] 

  async create(createUserDto: CreateUserDto) {
    const newUser = await this.userRepository.save(createUserDto)
    return newUser ;
  }

  async findbyEmail(email:string) : Promise<User[]>| undefined {
    const finded = await this.userRepository.findBy({email})
    console.log(this.users.find(user => user.email == email))
    return finded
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
