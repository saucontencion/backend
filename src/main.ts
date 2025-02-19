import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

import { CatsService } from './cats/cats.service';
import { CreateCatDto } from './cats/dto/create-cat.dto';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix("api/v1");

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    })
  );


  /*   //para probar por separado
  const app = await NestFactory.createApplicationContext(AppModule); // Creación del contexto
  const catsService = app.get(CatsService); // Obtener el servicio inyectado por NestJS
  
  const createCatDto: CreateCatDto = { name: 'Tommy', age: 5 };
  const createdCat = await catsService.create(createCatDto);
  console.log('Gato creado:', createdCat);
  
  await app.close(); // Cerrar la aplicación después de la ejecución
  */

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
