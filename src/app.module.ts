import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CatsModule } from './cats/cats.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ZookeeperModule } from './zookeeper/zookeeper.module';
import { UsersModule } from './users/users.module';
@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'database.sqlite',
      entities: [__dirname + '/**/*.entity{.ts,.js}'], // igual pude colocar  autoLoadEntities: true
      synchronize: true,
    }),
    CatsModule,
    ZookeeperModule,
    UsersModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {  
  constructor() {
    console.log('Directorio actual:', __dirname); // Verifica la ruta
  }
}
