import { BadRequestException, Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

import { CreateCatDto } from './dto/create-cat.dto';
import { UpdateCatDto } from './dto/update-cat.dto';
import { BreedType, Cat } from './entities/cat.entity';

@Injectable()
export class CatsService {
  constructor(  @InjectRepository(Cat)
    private readonly catsRepository: Repository<Cat>) {}
  
  async findAll(): Promise<Cat[]> {
    return await this.catsRepository.find();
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

    // Crear una nueva instancia de la entidad Cat usando el DTO recibido
    const newCat = this.catsRepository.create(createCatDto);

    // Guardar la nueva entidad en la base de datos
    return await this.catsRepository.save(newCat);
  }
  


  async findOne(id: number) {
    const catfinded =  await this.catsRepository.findOne({where:{id}});
    return catfinded ;
  }

  update(id: number, updateCatDto: UpdateCatDto) {
    return {name: 'Updated Cat'};
/*     let catupdate = this.cats[id];
    catupdate = {...catupdate, ...updateCatDto};
    return catupdate; */
  }

  remove(id: number) {
/*     this.cats.splice(id, 1);
    return `Cat with id ${id} has been removed`; */
  }
}

/* const catsService = new CatsService();
console.log(catsService.create({} as CreateCatDto)); */
