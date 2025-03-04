import { Injectable } from '@nestjs/common';
import { CreateZookeeperDto } from './dto/create-zookeeper.dto';
import { UpdateZookeeperDto } from './dto/update-zookeeper.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Zookeeper } from './entities/zookeeper.entity';
import { Repository } from 'typeorm';
import { RequestWithUser } from '../common/interfaces/requestWithUsers';
import { Role } from '../common/enum/role.enum';

@Injectable()
export class ZookeeperService {
  
  constructor(
    @InjectRepository(Zookeeper)
    private readonly zooRepository: Repository<Zookeeper> 
  ) {}

  async create(createZookeeperDto: CreateZookeeperDto, user:RequestWithUser) {
    const newZoo = this.zooRepository.create({...createZookeeperDto,userEmail: user.email });
    return await this.zooRepository.save(newZoo)
  }

  async findAll() {
      return await this.zooRepository.find();
      }

  async findOne(esunobject_novalidado: object) {
    console.log({ esunobject_novalidado }); // Verifica el valor de name antes de la consulta
    let finded = await this.zooRepository.findOneBy(esunobject_novalidado);
    console.log(finded); // Verifica el resultado de la consulta
    return finded;
  }

  async update(id: number, updateZookeeperDto: UpdateZookeeperDto, user: RequestWithUser) {
    let updated;
    if( user.role == Role.Admin) {
      updated = await this.zooRepository.update(id,updateZookeeperDto)
    }
    const idUser = await this.zooRepository.findOne({where:{
      userEmail: user.email}, select: ['id']})
    if (id == idUser.id) {
      await this.zooRepository.update(id,updateZookeeperDto)
    }
    return `This action updates a #${id} zookeeper, y algo fallo quizas?`;
  }

  async remove(id: number) {
    return this.zooRepository.softDelete(id);
  }
}
