import { BadRequestException, Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

import { CreateCatDto } from './dto/create-cat.dto';
import { UpdateCatDto } from './dto/update-cat.dto';
import { Cat } from './entities/cat.entity';
import { ZookeeperService } from 'src/zookeeper/zookeeper.service';
import { RequestWithUser } from 'src/common/interfaces/requestWithUsers';
import { Role } from 'src/common/enum/role.enum';

@Injectable()
export class CatsService {

  constructor( 
    @InjectRepository(Cat)
    private readonly catsRepository: Repository<Cat>,
    private readonly zookeeperService: ZookeeperService // es mas acertado llamar a un repository y al service en el controller
  ) {}
  
  async findAll(user: RequestWithUser): Promise<Cat|Cat[]> {
    if (user.role== Role.Admin) {
      const cats = await this.catsRepository.find(); // Obtener todos los gatos
      return cats
    }
    if (user.role==Role.User) {
      throw new BadRequestException('nececitas ser zoo para ver todos los cats')
    }
    const zookeeper = await this.zookeeperService.findOne( {userEmail:user.email})
    const cats = await this.catsRepository.find({where:{zookeeper}, select:["id","name","age", "isadopted", "favoriteToys","nicknameForEnv","breedType"]}) 
  return cats
  }
  
  async create(createCatDto: CreateCatDto): Promise<Cat> {
    // Validar que createCatDto no esté vacío
    if (!createCatDto || Object.keys(createCatDto).length === 0) {
      throw new BadRequestException('El DTO de creación de gato está vacío');
    }

    // Validar si los campos necesarios existen en createCatDto
    if (!createCatDto.name || !createCatDto.age) {
      throw new BadRequestException('Faltan campos requeridos en el DTO (name, age)');
    }
    const zookeeper = await this.zookeeperService.findOne({name:createCatDto.zookeeper})
    // Crear una nueva instancia de la entidad Cat usando el DTO recibido
    const newCat = this.catsRepository.create({...createCatDto,zookeeper});

    // Guardar la nueva entidad en la base de datos
    return await this.catsRepository.save(newCat);
  }
  


  async findOne(id: number): Promise<Cat> {
    const catfinded =  await this.catsRepository.findOne({where:{id}});
    return catfinded ;
  }

  async update(id: number, updateCatDto: UpdateCatDto):Promise<Cat> {
    const catfinded =  await this.catsRepository.findOne({where:{id}});
    let zookeeper=  await this.zookeeperService.findOne({name:updateCatDto.zookeeper})
    const catupdate = {...catfinded, ...updateCatDto,zookeeper};
    return this.catsRepository.save(catupdate); 
  }

  async remove(id: number):Promise<String> {
    const cat = await this.catsRepository.findOne({where:{id}})
    if (cat) {
      await this.catsRepository.softDelete(id)
      return `Cat with id ${id} has been removed`;
    }
  }
}
