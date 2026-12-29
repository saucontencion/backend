import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateZookeeperDto } from './dto/create-zookeeper.dto';
import { UpdateZookeeperDto } from './dto/update-zookeeper.dto';
import { RequestWithUser } from '../common/interfaces/requestWithUsers';
import { Role } from '../common/enum/role.enum';

@Injectable()
export class ZookeeperService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createZookeeperDto: CreateZookeeperDto, user: RequestWithUser) {
    return this.prisma.zookeeper.create({
      data: { ...createZookeeperDto, userEmail: user.email },
    });
  }

  async findAll() {
    return this.prisma.zookeeper.findMany();
  }

  async findOne(where: { id?: number; userEmail?: string }) {
    return this.prisma.zookeeper.findFirst({ where });
  }

  async update(
    id: number,
    updateZookeeperDto: UpdateZookeeperDto,
    user: RequestWithUser,
  ) {
    if (user.role === Role.Admin) {
      return this.prisma.zookeeper.update({
        where: { id },
        data: updateZookeeperDto,
      });
    }

    const own = await this.prisma.zookeeper.findFirst({
      where: { id, userEmail: user.email },
    });
    if (!own) {
      return `This action updates a #${id} zookeeper, y algo fallo quizas?`;
    }
    return this.prisma.zookeeper.update({
      where: { id },
      data: updateZookeeperDto,
    });
  }

  async remove(id: number) {
    return this.prisma.zookeeper.delete({ where: { id } });
  }
}
