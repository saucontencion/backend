# Prompt 2 — Backend: Base de datos, migraciones y RLS

**Dueño:** backend
**Depende de:** Prompt 1
**Referencias:** `../../inspiracion del proyecto/florece-app/07-datos-y-api.md`, `../../TECHNICAL_SPEC.md`
**Objetivo:** PostgreSQL como única BD de bienestar del backend, con esquema de Florece, migraciones reproducibles y RLS. TypeORM sigue hasta migrar de SQLite; no se prescribe un ORM nuevo.
**Cierre:** migraciones de TypeORM al día; seeds cargados; tests de aislamiento tenant/diario pasan.

## Etapa E1 — PostgreSQL y migración desde SQLite (TypeORM)

- [ ] T1.1 Migrar el backend de SQLite a PostgreSQL manteniendo TypeORM (no se prescribe ORM nuevo).
  - Verificación: `docker compose up -d` con PostgreSQL propio del backend (no Neon) y `DATABASE_URL` conecta; migraciones de TypeORM aplican (`npm run migration:run` o script documentado) exit 0.
- [ ] T1.2 Eliminar `sqlite3` y `database.sqlite` del backend una vez migradas las entidades; actualizar `.env.example` con `DATABASE_URL` del PostgreSQL del backend.
  - Verificación: `grep -R "sqlite" src/ package.json` sin restos activos; `npm run build` exit 0.
- [ ] T1.3 Documentar la frontera de datos: el PostgreSQL del backend es exclusivo para datos de bienestar; Neon/NextAuth/Drizzle del frontend es identidad y no se comparte. Nest identifica al usuario por `user_subject` opaco.
  - Verificación: `README.md` del backend y `.env.example` lo indican.

## Etapa E2 — Esquema Florece

- [ ] T2.1 Modelar tablas core: `tenants`, `user_profiles`/`memberships` (con `user_subject` opaco, sin email ni credenciales), `user_consents`, `user_plans`, `plan_days`, `client_grants`, `crisis_resources`.
  - Verificación: migración de TypeORM creada y aplicada con `npm run migration:run` exit 0.
- [ ] T2.2 Modelar dominio: `strengths`, `strength_exercises` (o `exercises`), `assessment_sessions`, `assessment_answers`/`assessment_responses`, `user_strength_profile`/`assessment_scores`.
  - Verificación: tablas y FKs visibles con `\dt` y `\d+` en `psql`.
- [ ] T2.3 Modelar seguimiento: `exercise_logs`, `journal_entries`, `checkins`.
  - Verificación: tablas creadas con `tenant_id`/`user_id` donde corresponda y restricción de 1 check-in por usuario/día.
- [ ] T2.4 Usar UUID v7/CUID2 como PK y columnas `tenant_id`/`user_id` obligatorias en tablas de usuario.
  - Verificación: revisión de migración SQL; inserts de prueba sin `user_id`/`tenant_id` fallan.
- [ ] T2.5 Definir enums/estados necesarios (rol, plan, estado de evaluación, nivel infrauso/equilibrio/suprauso).
  - Verificación: `npm run build` y migraciones de TypeORM aplican sin error.

## Etapa E3 — RLS y contexto de sesión

- [ ] T3.1 Migración SQL con `ENABLE ROW LEVEL SECURITY` y políticas de aislamiento por `app.tenant_id`.
  - Verificación: con `SET app.tenant_id = tenant_A`, consultas solo devuelven filas de A.
- [ ] T3.2 Política privada para `journal_entries` por `app.user_id` (nadie del mismo tenant lee el diario ajeno).
  - Verificación: test SQL con dos usuarios del mismo tenant: B no ve filas de A.
- [ ] T3.3 Helper/interceptor de TypeORM (`QueryRunner`) que abra transacción y fije `app.tenant_id` y `app.user_id`.
  - Verificación: test unitario del helper; queries fuera de contexto no exponen datos.

## Etapa E4 — Seeds y migración inicial

- [ ] T4.1 Seed de `crisis_resources` base por país.
  - Verificación: script seed idempotente (`npm run seed` o equivalente) y conteo esperado.
- [ ] T4.2 Seed de las 26 fortalezas desde `anexos/catalogo-fortalezas.md` de inspiración.
  - Verificación: `SELECT count(*) FROM strengths` = 26 y keys estables.
- [ ] T4.3 Seed de ejercicios base con `license_status`, nivel y duración.
  - Verificación: seed repetible sin duplicados; test de conteo/slug único.

## Cierre de etapa

- [ ] Gate: `npm test` + `npm run build` verdes; migración aplicada desde cero en BD limpia.
