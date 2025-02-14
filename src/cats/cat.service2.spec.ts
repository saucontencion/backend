import { Test, TestingModule } from '@nestjs/testing';
import { CatsService } from './cats.service';
import { getRepositoryToken } from '@nestjs/typeorm';  // Si estás usando TypeORM
import { Cat } from './entities/cat.entity';
import { Repository } from 'typeorm';

describe('CatsService', () => {
  let service: CatsService;
  let repo: Repository<Cat>;

  const mockCatsRepository = {
    find: jest.fn(),
    findOne: jest.fn(),
    save: jest.fn(),
    create: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CatsService,
        {
          provide: getRepositoryToken(Cat),
          useValue: mockCatsRepository,
        },
      ],
    }).compile();

    service = module.get<CatsService>(CatsService);
    repo = module.get<Repository<Cat>>(getRepositoryToken(Cat));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should create a new cat', async () => {
    const createCatDto = { name: 'Tom', age: 3 };

    mockCatsRepository.create.mockReturnValue(createCatDto as Cat);
    mockCatsRepository.save.mockResolvedValue(createCatDto as Cat);

    const result = await service.create(createCatDto);

    expect(mockCatsRepository.create).toHaveBeenCalledWith(createCatDto);
    expect(result).toEqual(createCatDto);
  });

  it('should return all cats', async () => {
    const catsArray = [{ name: 'Tom', age: 3 }, { name: 'Jerry', age: 2 }];
    mockCatsRepository.find.mockResolvedValue(catsArray);

    const result = await service.findAll();
    expect(result).toEqual(catsArray);
  });

  it('should find a cat by id', async () => {
    const cat = { id: 1, name: 'Tom', age: 3 };
    mockCatsRepository.findOne.mockResolvedValue(cat);

    const result = await service.findOne(1);
    expect(result).toEqual(cat);
  });

  it('should return null if cat is not found', async () => {
    mockCatsRepository.findOne.mockResolvedValue(null);

    const result = await service.findOne(999);  // ID que no existe
    expect(result).toBeNull();  // Cambié la expectativa a null
  });
});
