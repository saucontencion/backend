import { Module } from '@nestjs/common';
import { ZookeeperService } from './zookeeper.service';
import { ZookeeperController } from './zookeeper.controller';
import { AuthModule } from 'src/auth/auth.module';

@Module({
  imports: [AuthModule],
  controllers: [ZookeeperController],
  providers: [ZookeeperService],
  exports: [ZookeeperService],
})
export class ZookeeperModule {}
