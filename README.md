# Backend NestJS

API REST (`/api/v1`, Swagger en `/docs`) con **PostgreSQL propio** y **Prisma** como ORM.

## Base de datos (regla obligatoria)

- Este backend es dueño exclusivo de su **PostgreSQL** (`DATABASE_URL` propio, nunca Neon) con Prisma (`prisma/schema.prisma`).
- La identidad (registro, login, sesión) vive en **Neon + NextAuth + Drizzle** del frontend. No copiar sesiones, cuentas OAuth ni tokens aquí.
- Las dos bases no comparten credenciales ni FKs. Ver [`docs/BASES-DE-DATOS.md`](docs/BASES-DE-DATOS.md).

## Puesta en marcha

```bash
# crear `.env` con DATABASE_URL, JWT_SECRET e INTERNAL_SYNC_SECRET (ver Variables de entorno)
docker compose up -d          # PostgreSQL local (o usar un Postgres propio y ajustar DATABASE_URL)
npm install                   # instala y ejecuta `prisma generate`
npx prisma migrate dev        # aplica migraciones en desarrollo (o `npx prisma migrate deploy`)
npm run start:dev
```

Si el puerto 5432 ya está ocupado: `POSTGRES_PORT=5433 docker compose up -d` y ajustar `DATABASE_URL`.

## Scripts útiles

```bash
npm run build            # compila Nest
npm test                 # tests unitarios (Jest)
npm run prisma:generate  # regenera Prisma Client
npm run prisma:migrate   # nueva migración en desarrollo
npm run prisma:deploy    # aplica migraciones en producción
npm run prisma:studio    # explorar la BD
```

## Endpoints actuales

- `GET /api/v1` — hello.
- `/api/v1/auth/*` — puente heredado de identidad (`login`, `register`, `sync`, `clear-password`, `set-password`); se retira en P3/P12 cuando el BFF emita el JWT corto.
- `/api/v1/cats`, `/api/v1/zoo`, `/api/v1/users` — demo/CRUD con `TODO(limpieza)` pendientes.

## Swagger (`/docs`)

La UI de Swagger se sirve en `/docs`. Los assets (`swagger-ui.css`, `swagger-ui-bundle.js`, `swagger-ui-standalone-preset.js`) se cargan desde el CDN de jsDelivr (`https://cdn.jsdelivr.net/npm/swagger-ui-dist@5/...`) configurado en `src/main.ts` (`customCssUrl` / `customJs`), porque en el bundle de producción no se incluye `node_modules/swagger-ui-dist`.

- El navegador necesita salida a `cdn.jsdelivr.net`; si está bloqueado, la UI no renderiza aunque `/docs` responda 200.
- Es esperable ver en consola 404 de `swagger-ui.css` / `swagger-ui-bundle.js` locales (plantilla de `@nestjs/swagger`); se ignora porque el bundle válido viene del CDN.
- El JSON de especificación está en `/docs-json`.

## Variables de entorno

- `DATABASE_URL`: PostgreSQL de este backend. En la plataforma va **sin comillas** y con `?sslmode=require` si es Prisma Postgres (`postgres://usuario:password@host:5432/postgres?sslmode=require`).
- `JWT_SECRET`: igual a `JWT_SECRET_nest` del frontend (puente heredado).
- `INTERNAL_SYNC_SECRET`: igual al del frontend para `/auth/sync` y `/auth/clear-password` (header `x-internal-secret`).
- `PORT`: opcional; la plataforma lo inyecta (por defecto `8001`).

## Producción (Prisma Builds)

Build: `npm ci` (corre `postinstall` → `prisma generate`) y `npm run build`.
Start: `npm run start:prod` (`node dist/main`). El puerto lo inyecta la plataforma vía `PORT` (3000).

Variables obligatorias en el entorno de producción:

- `DATABASE_URL` — **sin comillas**; si es Prisma Postgres, con `?sslmode=require`.
- `JWT_SECRET` — igual a `JWT_SECRET_nest` del frontend.
- `INTERNAL_SYNC_SECRET` — igual al del frontend (header `x-internal-secret`).
- `PORT` — la setea la plataforma; no cargarla a mano.

Antes de desplegar, la base debe existir y tener las migraciones aplicadas (ver abajo). Prisma no crea tablas al arrancar.

### Migraciones

La base de producción se aprovisiona aparte (Prisma Console / `prisma migrate deploy`):

```bash
DATABASE_URL='postgres://...' npm run prisma:deploy
DATABASE_URL='postgres://...' npx prisma migrate status   # verificar
```

El deploy no aplica migraciones automáticamente; si la base está vacía las queries fallan con `P2021` (tabla no existe).
