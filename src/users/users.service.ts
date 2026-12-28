import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from './entities/user.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class UsersService {
  
  constructor(
  @InjectRepository(User)
  private readonly userRepository: Repository<User>
  ) {}
  
  async create(createUserDto: CreateUserDto) {
    const newUser = await this.userRepository.save(createUserDto)
    return newUser ;
  }

  async findbyEmail(email:string) : Promise<User>| undefined {
    const finded = await this.userRepository.findOneBy({email})
    return finded
  }
  async findOneEmailWithPasword(email:string): Promise<User> {
    return await this.userRepository.findOne({
      where: {email},
      select:[ 'id', 'name', 'email', 'password', 'role']
     })
  }

  // TODO(limpieza): stubs sin uso, solo referenciados por UsersController (/users CRUD).
  findAll() {
    return `This action returns all users`;
  }

  // TODO(limpieza): stub sin uso.
  findOne(id: number) {
    return `This action returns a #${id} user`;
  }

  async update(id: number, updateUserDto: UpdateUserDto) {
    return await this.userRepository.update(id,updateUserDto) ;
  }

  // TODO(limpieza): stub sin uso.
  remove(id: number) {
    return `This action removes a #${id} user`;
  }
}
