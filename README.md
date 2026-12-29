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
cp .env.example .env           # completar DATABASE_URL, JWT_SECRET e INTERNAL_JWT_PUBLIC_KEYS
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

## Variables de entorno

- `DATABASE_URL`: PostgreSQL de este backend.
- `JWT_SECRET`: igual a `JWT_SECRET_nest` del frontend (puente heredado).
- `INTERNAL_JWT_PUBLIC_KEYS`: mapa JSON `kid -> clave pública Ed25519` para verificar el JWT interno del BFF en `/auth/sync`.

Detalle de la autenticación interna BFF → Nest (claims, variables, rotación y verificación): [`docs/JWT-INTERNO-BFF.md`](docs/JWT-INTERNO-BFF.md).
