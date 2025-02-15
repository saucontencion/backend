// no funciona y hay que correjirlo
import { Test, TestingModule } from '@nestjs/testing';
import { CatsService } from './cats.service';
import { CreateCatDto } from './dto/create-cat.dto';
import { UpdateCatDto } from './dto/update-cat.dto';

describe('CatsService', () => {
  let service: CatsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CatsService],
    }).compile();

    service = module.get<CatsService>(CatsService);
    const createCatDtoentorno: CreateCatDto = {
      name: 'New Cat',
      age: 2,
      breed: 'Breed 2',
      code: 'Code 2',
      isadopted: false,
      favoriteToys: ['Toy 3'],
      nicknameForEnv: { nickname: 'Nick 2' },
      breedType: 'Persian',
    };
    const newCatentorno = service.create(createCatDtoentorno);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('should create a new cat', () => {
      const createCatDto: CreateCatDto = {
        name: 'New Cat',
        age: 2,
        breed: 'Breed 2',
        code: 'Code 2',
        isadopted: false,
        favoriteToys: ['Toy 3'],
        nicknameForEnv: { nickname: 'Nick 2' },
        breedType: 'Persian',
      };

      const newCat = service.create(createCatDto);
      expect(newCat).toBeDefined();
      expect(newCat.id).toBe(3); // El ID debe ser 2 porque ya hay un gato en la lista
      expect(newCat.name).toBe('New Cat');
    });
  });

  describe('findAll', () => {
    it('should return all cats', () => {
      const cats = service.findAll();
      expect(cats).toBeDefined();
      expect(cats.length).toBe(2); // Inicialmente, debe haber 2 gatos en la lista
    });
  });

  describe('findOne', () => {
    it('should find a cat by id', () => {
      const cat = service.findOne(1);
      expect(cat).toBeDefined();
      expect(cat.id).toBe(1);
    });

    it('should return undefined if cat is not found', () => {
      const cat = service.findOne(999);
      expect(cat).toBeUndefined();
    });
  });

  describe('update', () => {
    it('should update a cat',async () => {
      const updateCatDto: UpdateCatDto = {
        name: 'Updated Cat',
      };

      const updatedCat = await service.update(1, updateCatDto);
      expect(updatedCat).toBeDefined();
      expect(updatedCat.name).toBe('Updated Cat');
    });
  });

  describe('remove', () => {
    it('should remove a cat', async() => {
      const result =  service.remove(1);
      const findAll = await service.findAll();
      expect(result).toBe('Cat with id 1 has been removed');
      expect(findAll.length).toBe(1); // La lista debería tener solo un gato después de la eliminación
    });
  });
});
