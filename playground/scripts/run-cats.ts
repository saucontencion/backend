/* eslint-disable */
// @ts-ignore
// @ts-nocheck
import { NestFactory } from '@nestjs/core';
import { AppModule } from '../src/app.module';
import { CatsService } from '../src/cats/cats.service';
import { CreateCatDto } from '../src/cats/dto/create-cat.dto';

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule);
  const catsService = app.get(CatsService);

  // Ejecutar el método 'create' manualmente
  const createCatDto: CreateCatDto = { name: 'Neno', age: 5 };
  const createdCat = await catsService.create(createCatDto);
  console.log('Gato creado:', createdCat);

  // Ejecutar el método 'findOne' manualmente
  const foundCat = await catsService.findOne(1);
  console.log('Gato encontrado:', foundCat);

  await app.close();
}

bootstrap();