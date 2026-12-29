import { Injectable } from '@nestjs/common';
import { User } from '@prisma/client';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createUserDto: CreateUserDto): Promise<User> {
    return this.prisma.user.create({
      data: {
        authSub: createUserDto.authSub!,
        email: createUserDto.email ?? null,
        name: createUserDto.name || createUserDto.email || createUserDto.authSub!,
        password: createUserDto.password ?? null,
        role: createUserDto.role ?? 'user',
      },
    });
  }

  async findByAuthSub(authSub: string): Promise<User | null> {
    return this.prisma.user.findFirst({
      where: { authSub, deletedAt: null },
    });
  }

  async findbyEmail(email: string): Promise<User | null> {
    return this.prisma.user.findFirst({
      where: { email, deletedAt: null },
    });
  }

  async findOneEmailWithPasword(email: string): Promise<User | null> {
    return this.prisma.user.findFirst({
      where: { email, deletedAt: null },
    });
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
    return this.prisma.user.update({
      where: { id },
      data: {
        ...(updateUserDto.name !== undefined && { name: updateUserDto.name }),
        ...(updateUserDto.authSub !== undefined && {
          authSub: updateUserDto.authSub,
        }),
        ...(updateUserDto.email !== undefined && {
          email: updateUserDto.email,
        }),
        ...(updateUserDto.password !== undefined && {
          password: updateUserDto.password,
        }),
        ...(updateUserDto.role !== undefined && { role: updateUserDto.role }),
      },
    });
  }

  // TODO(limpieza): stub sin uso.
  remove(id: number) {
    return `This action removes a #${id} user`;
  }
}
