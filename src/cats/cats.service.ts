import { Injectable } from '@nestjs/common';
import { CreateCatDto } from './dto/create-cat.dto';
import { UpdateCatDto } from './dto/update-cat.dto';
import { BreedType, Cat } from './entities/cat.entity';

@Injectable()
export class CatsService {
  private readonly cats: Cat[]= [
    {id: 1, name:  'Cat 1', age: 1, breed: 'Breed 1',
      code: 'Code 1', isadopted: true, favoriteToys: ['Toy 1', 'Toy 2'],
      nicknameForEnv: { nickname: 'Nick 1' }, breedType: 'Siamese' as BreedType,
     },
  ];
  

  create(createCatDto: CreateCatDto) {
    const newCat = { ...this.cats[0], id: this.cats.length + 1 };
    newCat.id = this.cats.length + 1;
    this.cats.push(newCat);
    return  this.cats;
  }

  findAll() {
    return `This action returns all cats`;
  }

  findOne(id: number) {
    return `This action returns a #${id} cat`;
  }

  update(id: number, updateCatDto: UpdateCatDto) {
    return `This action updates a #${id} cat`;
  }

  remove(id: number) {
    return `This action removes a #${id} cat`;
  }
}

const catsService = new CatsService();
console.log(catsService.create({} as CreateCatDto));
