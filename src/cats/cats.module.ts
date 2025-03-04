import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { CatsService } from './cats.service';
import { CatsController } from './cats.controller';

import { Cat } from './entities/cat.entity';
import { ZookeeperModule } from 'src/zookeeper/zookeeper.module';
import { AuthModule } from 'src/auth/auth.module';

@Module({
  imports: [TypeOrmModule.forFeature([Cat]),
  ZookeeperModule,AuthModule
],
  controllers: [CatsController],
  providers: [CatsService],
})
export class CatsModule {}
