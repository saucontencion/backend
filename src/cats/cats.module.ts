import { Module } from '@nestjs/common';
import { CatsService } from './cats.service';
import { CatsController } from './cats.controller';
import { ZookeeperModule } from 'src/zookeeper/zookeeper.module';
import { AuthModule } from 'src/auth/auth.module';

@Module({
  imports: [ZookeeperModule, AuthModule],
  controllers: [CatsController],
  providers: [CatsService],
})
export class CatsModule {}
