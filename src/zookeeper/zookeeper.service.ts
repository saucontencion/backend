import { Injectable } from '@nestjs/common';
import { CreateZookeeperDto } from './dto/create-zookeeper.dto';
import { UpdateZookeeperDto } from './dto/update-zookeeper.dto';

@Injectable()
export class ZookeeperService {
  create(createZookeeperDto: CreateZookeeperDto) {
    return 'This action adds a new zookeeper';
  }

  async findAll() {
    return `This action returns all zookeeper`;
  }

  findOne(id: number) {
    return `This action returns a #${id} zookeeper`;
  }

  update(id: number, updateZookeeperDto: UpdateZookeeperDto) {
    return `This action updates a #${id} zookeeper`;
  }

  remove(id: number) {
    return `This action removes a #${id} zookeeper`;
  }
}
