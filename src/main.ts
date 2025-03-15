import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

import { CatsService } from './cats/cats.service';
import { CreateCatDto } from './cats/dto/create-cat.dto';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix("api/v1");

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,// Si se establece en true, en lugar de eliminar las propiedades no incluidas en la lista blanca, el validador lanzará una excepción.
      transform: true,
    })
  );
  app.enableCors()

  const config = new DocumentBuilder()
  .setTitle("Cats example")
  .setDescription("The cats API description")
  .setVersion("1.0")
  .addBearerAuth()
  .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup("docs", app, document);

  /*   //para probar por separado
  const app = await NestFactory.createApplicationContext(AppModule); // Creación del contexto
  const catsService = app.get(CatsService); // Obtener el servicio inyectado por NestJS
  
  const createCatDto: CreateCatDto = { name: 'Nenos', age: 5 };
  const createdCat = await catsService.create(createCatDto);
  console.log('Gato creado:', createdCat);
  
  await app.close(); // Cerrar la aplicación después de la ejecución
  */

  await app.listen(parseInt(process.env.PORT) || 8001);
}
bootstrap();
