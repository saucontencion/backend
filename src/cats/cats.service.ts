import {
  BadRequestException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { Cat, Prisma } from '@prisma/client';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateCatDto } from './dto/create-cat.dto';
import { UpdateCatDto } from './dto/update-cat.dto';
import { ZookeeperService } from 'src/zookeeper/zookeeper.service';
import { RequestWithUser } from 'src/common/interfaces/requestWithUsers';
import { Role } from 'src/common/enum/role.enum';

@Injectable()
export class CatsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly zookeeperService: ZookeeperService,
  ) {}

  async findAll(user: RequestWithUser): Promise<Cat[] | Partial<Cat>[]> {
    if (user.role === Role.Admin) {
      return this.prisma.cat.findMany({
        where: { deletedAt: null },
        include: { zookeeper: true },
      });
    }
    if (user.role === Role.User) {
      throw new BadRequestException(
        'nececitas ser zoo para ver todos los cats',
      );
    }
    return this.prisma.cat.findMany({
      where: { deletedAt: null, zookeeper: { userEmail: user.email } },
      select: {
        id: true,
        name: true,
        age: true,
        isadopted: true,
        favoriteToys: true,
        nicknameForEnv: true,
        breedType: true,
      },
    });
  }

  async create(createCatDto: CreateCatDto): Promise<Cat> {
    if (!createCatDto || Object.keys(createCatDto).length === 0) {
      throw new BadRequestException('El DTO de creación de gato está vacío');
    }
    if (!createCatDto.name || !createCatDto.age) {
      throw new BadRequestException(
        'Faltan campos requeridos en el DTO (name, age)',
      );
    }
    const zookeeper = await this.validateZoo(createCatDto.zookeeper);
    const { id: _id, zookeeper: _zookeeperId, ...data } = createCatDto;

    return this.prisma.cat.create({
      data: {
        ...data,
        zookeeper: { connect: { id: zookeeper.id } },
      },
    });
  }

  async findOne(id: number, user: RequestWithUser): Promise<Cat> {
    const catfinded = await this.prisma.cat.findFirst({
      where: { id, deletedAt: null },
      include: { zookeeper: true },
    });
    if (!catfinded) {
      throw new BadRequestException('michi no existe broder');
    }
    this.validateOwnership(catfinded, user);
    return catfinded;
  }

  async update(
    id: number,
    updateCatDto: UpdateCatDto,
    user: RequestWithUser,
  ): Promise<Cat> {
    await this.findOne(id, user);
    if (updateCatDto.zookeeper !== undefined) {
      await this.validateZoo(updateCatDto.zookeeper);
    }
    const { id: _id, zookeeper: zookeeperId, ...data } = updateCatDto;

    return this.prisma.cat.update({
      where: { id },
      data: {
        ...data,
        ...(zookeeperId !== undefined && {
          zookeeper: { connect: { id: zookeeperId } },
        }),
      },
    });
  }

  async remove(id: number): Promise<string> {
    const cat = await this.prisma.cat.findFirst({
      where: { id, deletedAt: null },
    });
    if (cat) {
      await this.prisma.cat.update({
        where: { id },
        data: { deletedAt: new Date() },
      });
      return `Cat with id ${id} has been removed`;
    }
  }

  private validateOwnership(
    cat: Prisma.CatGetPayload<{ include: { zookeeper: true } }>,
    user: RequestWithUser,
  ) {
    if (user.role !== Role.Admin && cat.zookeeper.userEmail !== user.email) {
      throw new UnauthorizedException('este gatito no esta asignado a ti');
    }
  }

  private async validateZoo(zoo: number) {
    const zooEntity = await this.zookeeperService.findOne({ id: zoo });
    if (!zooEntity) {
      throw new BadRequestException('zoo not found');
    }
    return zooEntity;
  }
}
