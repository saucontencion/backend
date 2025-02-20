Si quieres ejecutar un servicio cuando se inicie la aplicación, debes hacerlo en el punto de entrada de NestJS (main.ts). La forma correcta es usando INestApplicationContext, que nos permite acceder a los servicios antes de arrancar el servidor HTTP.

``` typescript
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { CatsService } from './cats/cats.service';
import { CreateCatDto } from './cats/dto/create-cat.dto';

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule); // Creación del contexto
  const catsService = app.get(CatsService); // Obtener el servicio inyectado por NestJS

  const createCatDto: CreateCatDto = { name: 'Tommy', age: 5 };
  const createdCat = await catsService.create(createCatDto);
  console.log('Gato creado:', createdCat);

  await app.close(); // Cerrar la aplicación después de la ejecución
}

bootstrap();
```
No puedes llamar servicios inyectados fuera del contenedor de NestJS → Usa NestFactory.createApplicationContext().
La mejor forma de ejecutar un servicio en el arranque es hacerlo en main.ts o en onModuleInit.
Evita instanciar los servicios manualmente (new CatsService()) porque NestJS necesita gestionarlos.