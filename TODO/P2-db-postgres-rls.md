# Prompt 2 — Backend: Base de datos, migraciones y RLS

**Dueño:** backend
**Depende de:** Prompt 1
**Referencias:** `../../inspiracion del proyecto/florece-app/07-datos-y-api.md`
**Objetivo:** PostgreSQL como única BD de bienestar del backend, con Prisma como ORM, migraciones reproducibles y RLS.
**Cierre:** migraciones de Prisma al día; seeds cargados; tests de aislamiento tenant/diario pasan.

## Etapa E1 — PostgreSQL y Prisma

- [x] T1.1 Configurar PostgreSQL propio del backend con Prisma como ORM.
  - Verificación: `systemctl is-active postgresql` con PostgreSQL local en `127.0.0.1:5432` y base propia del backend (no Neon), `DATABASE_URL` conecta y `npx prisma migrate deploy` exit 0.
- [x] T1.2 Dejar Prisma como única capa de datos y actualizar `.env.example` con `DATABASE_URL` del PostgreSQL del backend.
  - Verificación: `package.json` solo lista `prisma`/`@prisma/client` como capa de datos y `prisma/schema.prisma` es el único esquema; `npm run build` exit 0.
- [x] T1.3 Documentar la frontera de datos: el PostgreSQL del backend es exclusivo para datos de bienestar; Neon/NextAuth/Drizzle del frontend es identidad y no se comparte. Nest identifica al usuario por `user_subject` opaco.
  - Verificación: `README.md` del backend, `docs/BASES-DE-DATOS.md` y `.env.example` lo indican.

## Etapa E2 — Esquema Florece (Prisma)

- [ ] T2.1 Modelar en `prisma/schema.prisma` las tablas core: `tenants`, `user_profiles`/`memberships` (con `user_subject` opaco, sin email ni credenciales), `user_consents`, `user_plans`, `plan_days`, `client_grants`, `crisis_resources`.
  - Verificación: migración de Prisma creada y aplicada con `npx prisma migrate dev` exit 0.
- [ ] T2.2 Modelar dominio: `strengths`, `strength_exercises` (o `exercises`), `assessment_sessions`, `assessment_answers`/`assessment_responses`, `user_strength_profile`/`assessment_scores`.
  - Verificación: tablas y FKs visibles con `\dt` y `\d+` en `psql`.
- [ ] T2.3 Modelar seguimiento: `exercise_logs`, `journal_entries`, `checkins`.
  - Verificación: tablas creadas con `tenant_id`/`user_id` donde corresponda y restricción de 1 check-in por usuario/día.
- [ ] T2.4 Usar UUID v7/CUID2 como PK y columnas `tenant_id`/`user_id` obligatorias en tablas de usuario.
  - Verificación: revisión de migración SQL; inserts de prueba sin `user_id`/`tenant_id` fallan.
- [ ] T2.5 Definir enums/estados necesarios (rol, plan, estado de evaluación, nivel infrauso/equilibrio/suprauso).
  - Verificación: `npm run build` y `npx prisma migrate dev` aplican sin error.

## Etapa E3 — RLS y contexto de sesión

- [ ] T3.1 Migración SQL de Prisma con `ENABLE ROW LEVEL SECURITY` y políticas de aislamiento por `app.tenant_id`.
  - Verificación: con `SET app.tenant_id = tenant_A`, consultas solo devuelven filas de A.
- [ ] T3.2 Política privada para `journal_entries` por `app.user_id` (nadie del mismo tenant lee el diario ajeno).
  - Verificación: test SQL con dos usuarios del mismo tenant: B no ve filas de A.
- [ ] T3.3 Helper/interceptor Prisma que abra `PrismaService.$transaction` y fije `set_config('app.tenant_id', ..., true)` y `set_config('app.user_id', ..., true)` antes de consultar.
  - Verificación: test unitario del helper; queries fuera de contexto no exponen datos.

## Etapa E4 — Seeds y migración inicial

- [ ] T4.1 Seed de `crisis_resources` base por país (script `prisma/seed.ts` con `prisma db seed`).
  - Verificación: script seed idempotente (`npm run seed` o equivalente) y conteo esperado.
- [ ] T4.2 Seed de las 26 fortalezas desde `anexos/catalogo-fortalezas.md` de inspiración.
  - Verificación: `SELECT count(*) FROM strengths` = 26 y keys estables.
- [ ] T4.3 Seed de ejercicios base con `license_status`, nivel y duración.
  - Verificación: seed repetible sin duplicados; test de conteo/slug único.

## Cierre de etapa

- [ ] Gate: `npm test` + `npm run build` verdes; `npx prisma migrate deploy` aplicado desde cero en BD limpia.
