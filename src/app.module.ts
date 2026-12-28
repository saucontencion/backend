// SOLO SQLite para negocio y credenciales de NestJS.
// NO guardar aquí sesiones, cuentas OAuth ni tokens de Auth.js: eso vive en Neon (frontend).
// Ver docs/BASES-DE-DATOS.md.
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
export class AppModule {}
