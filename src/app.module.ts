// Backend NestJS: PostgreSQL propio (Prisma) solo para datos de bienestar/negocio.
// NO guardar aquí sesiones, cuentas OAuth ni tokens de NextAuth: eso vive en Neon (frontend).
// Ver docs/BASES-DE-DATOS.md.
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CatsModule } from './cats/cats.module';
import { ZookeeperModule } from './zookeeper/zookeeper.module';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { ChatModule } from './chat/chat.module';
import { PrismaModule } from './prisma/prisma.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    PrismaModule,
    CatsModule,
    ZookeeperModule,
    UsersModule,
    AuthModule,
    ChatModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
