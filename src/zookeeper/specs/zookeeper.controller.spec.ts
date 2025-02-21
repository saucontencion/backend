import { Test, TestingModule } from '@nestjs/testing';
import { ZookeeperController } from './zookeeper.controller';
import { ZookeeperService } from './zookeeper.service';

describe('ZookeeperController', () => {
  let controller: ZookeeperController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ZookeeperController],
      providers: [ZookeeperService],
    }).compile();

    controller = module.get<ZookeeperController>(ZookeeperController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
