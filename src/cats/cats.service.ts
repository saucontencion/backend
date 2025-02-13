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
  

  create(createCatDto) { //agregar el tipo de :CreateCatDto despues
    const newCat = createCatDto === null
      ? { ...this.cats[0], id: 2 }  // Si no hay gatos, asignar id 1
      : { ...createCatDto, id: this.cats.length + 1 };  // Si hay gatos, asignar id incrementado
  
    this.cats.push(newCat);
    return newCat;
  }
  

  findAll() {
    return this.cats;
  }

  findOne(id: number) {
    const catfinded = this.cats.find((el)=> el.id==id);
    return catfinded ;
  }

  update(id: number, updateCatDto: UpdateCatDto) {
    let catupdate = this.cats[id];
    catupdate = {...catupdate, ...updateCatDto};
    return catupdate;
  }

  remove(id: number) {
    this.cats.splice(id, 1);
    return `Cat with id ${id} has been removed`;
  }
}

/* const catsService = new CatsService();
console.log(catsService.create({} as CreateCatDto)); */
