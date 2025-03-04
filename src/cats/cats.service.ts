import { BadRequestException, Injectable, UnauthorizedException } from '@nestjs/common';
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
    const cats = await this.catsRepository.find({where:{zookeeper:{userEmail: user.email}}, select:["id","name","age", "isadopted", "favoriteToys","nicknameForEnv","breedType"]}) 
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
    const zookeeper = await this.validateZoo(createCatDto.zookeeper)
    // Crear una nueva instancia de la entidad Cat usando el DTO recibido
    const newCat = this.catsRepository.create({...createCatDto,zookeeper});
    // Guardar la nueva entidad en la base de datos
    return await this.catsRepository.save(newCat);
  }
  


  async findOne(id: number, user: RequestWithUser): Promise<Cat> {
    const catfinded =  await this.catsRepository.findOne({where:{id}});
    if (!catfinded) {
      throw new BadRequestException('michi no existe broder')
    }
    this.validateOwnership(catfinded,user)
    return catfinded ;
  }

  async update(id: number, updateCatDto: UpdateCatDto,user:RequestWithUser):Promise<Cat> {
    const catfinded = await this.findOne(id, user);
    await this.validateZoo(updateCatDto.id)
    return this.catsRepository.save({...catfinded,updateCatDto}); 
  }

  async remove(id: number):Promise<String> {
    const cat = await this.catsRepository.findOne({where:{id}})
    if (cat) {
      await this.catsRepository.softDelete(id)
      return `Cat with id ${id} has been removed`;
    }
  }

  private validateOwnership(cat: Cat, user: RequestWithUser) {
    if (user.role !== Role.Admin && cat.zookeeper.userEmail !== user.email) {
      throw new UnauthorizedException('este gatito no esta asignado a ti');
    }
  }

  private async validateZoo(zoo: number) {
    const zooEntity = await this.zookeeperService.findOne({id: zoo});
  
    if (!zooEntity) {
      throw new BadRequestException('zoo not found');
    }
  
    return zooEntity;
  }
}
