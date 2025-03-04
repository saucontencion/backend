import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CatsModule } from './cats/cats.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ZookeeperModule } from './zookeeper/zookeeper.module';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { ConfigModule } from '@nestjs/config';
@Module({
  imports: [  
    ConfigModule.forRoot({
    isGlobal: true,
  } ),
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'database.sqlite',
      entities: [__dirname + '/**/*.entity{.ts,.js}'], // igual pude colocar  autoLoadEntities: true
      synchronize: true,
/*       ssl: process.env.DATABAASE_SSL === "true", //ssl no es valido para sqlite */   
      extra: {
        ssl:
          process.env.POSTGRES_SSL === "true"
            ? {
                rejectUnauthorized: false,
              }
            : null,
      }
    }),
    CatsModule,
    ZookeeperModule,
    UsersModule,
    AuthModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {  
  constructor() {
    console.log('Directorio actual:', __dirname); // Verifica la ruta
  }
}
