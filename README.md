# Backend NestJS

API REST (`/api/v1`, Swagger en `/docs`) con **PostgreSQL propio** y **Prisma** como ORM.

## Base de datos (regla obligatoria)

- Este backend es dueño exclusivo de su **PostgreSQL** (`DATABASE_URL` propio, nunca Neon) con Prisma (`prisma/schema.prisma`).
- La identidad (registro, login, sesión) vive en **Neon + NextAuth + Drizzle** del frontend. No copiar sesiones, cuentas OAuth ni tokens aquí.
- Las dos bases no comparten credenciales ni FKs. Ver [`docs/BASES-DE-DATOS.md`](docs/BASES-DE-DATOS.md).

## Puesta en marcha

Requiere PostgreSQL local activo (servicio `postgresql`, escuchando en `127.0.0.1:5432`) con la base propia del backend; ajustar `DATABASE_URL` si cambia puerto o base.

```bash
systemctl is-active postgresql # debe imprimir active
# crear `.env` con DATABASE_URL, JWT_SECRET e INTERNAL_JWT_PUBLIC_KEYS (ver Variables de entorno)
npm install                    # instala y ejecuta `prisma generate`
npx prisma migrate dev         # aplica migraciones en desarrollo (o `npx prisma migrate deploy`)
npm run start:dev
```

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
- `/api/v1/chat/*` — directorio (`GET /chat/directory`), contactos (`GET/POST /chat/contacts`, bloqueo/desbloqueo) y consentimientos (`GET/POST /chat/consents`); requieren JWT de usuario. La presencia y la señalización solo se habilitan entre pares con consentimiento mutuo y sin bloqueo.
- `/api/v1/cats`, `/api/v1/zoo`, `/api/v1/users` — demo/CRUD con `TODO(limpieza)` pendientes.

## Swagger (`/docs`)

La UI de Swagger se sirve en `/docs`. Los assets (`swagger-ui.css`, `swagger-ui-bundle.js`, `swagger-ui-standalone-preset.js`) se cargan desde el CDN de jsDelivr (`https://cdn.jsdelivr.net/npm/swagger-ui-dist@5/...`) configurado en `src/main.ts` (`customCssUrl` / `customJs`), porque en el bundle de producción no se incluye `node_modules/swagger-ui-dist`.

- El navegador necesita salida a `cdn.jsdelivr.net`; si está bloqueado, la UI no renderiza aunque `/docs` responda 200.
- Es esperable ver en consola 404 de `swagger-ui.css` / `swagger-ui-bundle.js` locales (plantilla de `@nestjs/swagger`); se ignora porque el bundle válido viene del CDN.
- El JSON de especificación está en `/docs-json`.

## Variables de entorno

- `DATABASE_URL`: PostgreSQL de este backend. En la plataforma va **sin comillas** y con `?sslmode=require` si es Prisma Postgres (`postgres://usuario:password@host:5432/postgres?sslmode=require`).
- `JWT_SECRET`: igual a `JWT_SECRET_nest` del frontend (puente heredado).
- `INTERNAL_JWT_PUBLIC_KEYS`: mapa JSON `kid -> clave pública Ed25519` para verificar el JWT interno del BFF en `/auth/sync`.
- `PORT`: opcional; la plataforma lo inyecta (por defecto `8001`).

Detalle de la autenticación interna BFF → Nest (claims, variables, rotación y verificación): [`docs/JWT-INTERNO-BFF.md`](docs/JWT-INTERNO-BFF.md).

## Producción (Prisma Builds)

Build: `npm ci` (corre `postinstall` → `prisma generate`) y `npm run build`.
Start: `npm run start:prod` (`node dist/main`). El puerto lo inyecta la plataforma vía `PORT` (3000).

Variables obligatorias en el entorno de producción:

- `DATABASE_URL` — **sin comillas**; si es Prisma Postgres, con `?sslmode=require`.
- `JWT_SECRET` — igual a `JWT_SECRET_nest` del frontend.
- `INTERNAL_JWT_PUBLIC_KEYS` — mapa JSON `kid -> clave pública Ed25519` del BFF.
- `PORT` — la setea la plataforma; no cargarla a mano.

Antes de desplegar, la base debe existir y tener las migraciones aplicadas (ver abajo). Prisma no crea tablas al arrancar.

### Migraciones

La base de producción se aprovisiona aparte (Prisma Console / `prisma migrate deploy`):

```bash
DATABASE_URL='postgres://...' npm run prisma:deploy
DATABASE_URL='postgres://...' npx prisma migrate status   # verificar
```

Migraciones incluidas: `init_postgres`, `auth_sub`, `drop_user_password`, `chat_contacts_consent`. El deploy no aplica migraciones automáticamente; si la base está vacía las queries fallan con `P2021` (tabla no existe).
