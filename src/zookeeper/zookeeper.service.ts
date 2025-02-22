import { Injectable } from '@nestjs/common';
import { CreateZookeeperDto } from './dto/create-zookeeper.dto';
import { UpdateZookeeperDto } from './dto/update-zookeeper.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Zookeeper } from './entities/zookeeper.entity';
import { Repository } from 'typeorm';

@Injectable()
export class ZookeeperService {
  
  constructor(
    @InjectRepository(Zookeeper)
    private readonly zooRepository: Repository<Zookeeper> 
  ) {}

  async create(createZookeeperDto: CreateZookeeperDto) {
    const newZoo = this.zooRepository.create(createZookeeperDto);
    return await this.zooRepository.save(newZoo)
  }

  async findAll() {
    return await this.zooRepository.find();
  }

  async findOne(name: object) {
    console.log({ name }); // Verifica el valor de name antes de la consulta
    let finded = await this.zooRepository.findOneBy(name);
    console.log(finded); // Verifica el resultado de la consulta
    return finded;
  }

  async update(id: number, updateZookeeperDto: UpdateZookeeperDto) {
    return `This action updates a #${id} zookeeper`;
  }

  async remove(id: number) {
    return `This action removes a #${id} zookeeper`;
  }
}
