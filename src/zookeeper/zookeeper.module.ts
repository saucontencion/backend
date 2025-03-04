import { Module } from '@nestjs/common';
import { ZookeeperService } from './zookeeper.service';
import { ZookeeperController } from './zookeeper.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Zookeeper } from './entities/zookeeper.entity';
import { AuthModule } from 'src/auth/auth.module';

@Module({
  imports: [TypeOrmModule.forFeature([Zookeeper]), AuthModule] ,
  controllers: [ZookeeperController],
  providers: [ZookeeperService],
  exports: [ZookeeperService]
})
export class ZookeeperModule {}
