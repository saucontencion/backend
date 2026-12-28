# Backend NestJS

## Bases de datos (regla obligatoria)

Este backend usa **SQLite (`database.sqlite`) solo para negocio y credenciales** (`user` con password/rol, `cat`, `zookeeper`).
**Neon/PostgreSQL es exclusivo de NextAuth/Auth.js en el frontend** (`user`, `account`, `session`, `verificationToken`).

No mezclar tablas ni asumir que una base replica a la otra. La identidad compartida es el email y se sincroniza con `/auth/sync`, `/auth/register`, `/auth/login`, `/auth/set-password` y `/auth/clear-password`.
Ver [`docs/BASES-DE-DATOS.md`](docs/BASES-DE-DATOS.md).

---

# TODO
[x] crear string de conexion **se supone que este esta en el app module con el patron repository se inyecta a traves se definen en el Typeorm en el for root y definir todo dentro de la clase @Module que la usara el main**
[X] ejecutar el npm run start // para verificar que funcione sqlite 
[o] seguir con la capa service 
# 1° Entidad
1. [✓] Connección  
2. [] Modelos - CATS 
    - [✓] CATS
3. [] Relaciones - Asociaciones
            -[✔] registrar la entidad
                -[✓] pasar la entidad al module de de Cats ForFeature
            -[✓] verificar en la base de datos que se alla creado la tabla
            
4. [x] Service Cats - Cliente - USUARIO Completo
     [✔] CATS
        -[✓] definir los servicios -> defini el servicio con un array en memoria, para que sea consumido por el controller o algo externos
            [✓] instanciar la clase y comprobar que este funcionando
            [✓] relalizar pequeño testing
        -[✓] realizar conexion service base datos 
            [✔] inyectar el repository,usar reposiory con la entidad, para interactuar con la base de datos
            [✔] test a base de datos
        -[✔] crud a base de datos
5. [✔] Controladores Cliente completo
     [✔] validation pipe, y test con postman a las rutas
        [✔]postman,sin validation pipe
        [] ✔class-vaidator,o class-transformer

6. [✔] use prefix 
7. [✔] Service usuario create
8. [✔] Controlador usuario create
9. [✔] Ruta usuario post
10. [✔] Validaciones mediante express-validator en usuario (class-validator y class-transformer)
<!-- validacion DTOS -->
11. [✔] Update usuario ok

# seccion - Relaciones SQL

1. [✔] Crear nuevo modulo // se podria crear otra entidad simplemente <!-- nest g res <nombre_recurso> -->
2. [✔] Crear entidad responsable (Zoo)
3. [✔] pasarla entidad a typeorm.forfeature
4. [o] service, injectRepository y definir resposiory<Cat> <!-- usar el service para buscar si existe el zoo antes de crear el cat y quizas en otra parte -->
5. [✔] inyectar zooservice en cats service[o] || inyectar el zoorepository
<!-- end video 1 -->
# login y autorizacion
1. [] ruta login con entrega de jwt
2. [] delete bloqueado con validación de token y administrador

# prubas unitarias
# exponer endpoint
# Documentacion

## Description

[Nest](https://github.com/nestjs/nest) framework TypeScript starter repository.

## Project setup

```bash
$ npm install
```

## Compile and run the project

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```

## Run tests

```bash
# unit tests
$ npm run test

# e2e tests
$ npm run test:e2e

# test coverage
$ npm run test:cov
```

## Deployment

When you're ready to deploy your NestJS application to production, there are some key steps you can take to ensure it runs as efficiently as possible. Check out the [deployment documentation](https://docs.nestjs.com/deployment) for more information.

If you are looking for a cloud-based platform to deploy your NestJS application, check out [Mau](https://mau.nestjs.com), our official platform for deploying NestJS applications on AWS. Mau makes deployment straightforward and fast, requiring just a few simple steps:

```bash
$ npm install -g mau
$ mau deploy
```

With Mau, you can deploy your application in just a few clicks, allowing you to focus on building features rather than managing infrastructure.

## Resources

Check out a few resources that may come in handy when working with NestJS:

- Visit the [NestJS Documentation](https://docs.nestjs.com) to learn more about the framework.
- For questions and support, please visit our [Discord channel](https://discord.gg/G7Qnnhy).
- To dive deeper and get more hands-on experience, check out our official video [courses](https://courses.nestjs.com/).
- Deploy your application to AWS with the help of [NestJS Mau](https://mau.nestjs.com) in just a few clicks.
- Visualize your application graph and interact with the NestJS application in real-time using [NestJS Devtools](https://devtools.nestjs.com).
- Need help with your project (part-time to full-time)? Check out our official [enterprise support](https://enterprise.nestjs.com).
- To stay in the loop and get updates, follow us on [X](https://x.com/nestframework) and [LinkedIn](https://linkedin.com/company/nestjs).
- Looking for a job, or have a job to offer? Check out our official [Jobs board](https://jobs.nestjs.com).

## Support

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).

## Stay in touch

- Author - [Kamil Myśliwiec](https://twitter.com/kammysliwiec)
- Website - [https://nestjs.com](https://nestjs.com/)
- Twitter - [@nestframework](https://twitter.com/nestframework)

## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).

## Comands
 - interactuar con la base de datos cmd sqlite3 <nombre_del_archivo_BD>


