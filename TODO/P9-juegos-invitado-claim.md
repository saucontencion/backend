# Prompt 9 — Backend: Juegos, invitado y claim

**Dueño:** backend
**Depende de:** Prompt 2 (BD/RLS), Prompt 3 (identidad por `sub`), Prompt 0 (contratos/dominio)
**Referencias:** `../../inspiracion del proyecto/florece-app/03-usuarios-y-requisitos.md`, `04-arquitectura-general.md`, `05-frontend.md`, `06-backend.md`, `07-datos-y-api.md`, `08-contenido-y-gobernanza-clinica.md`
**Objetivo:** módulo de juegos aislado en Nest con catálogo público, flujo autenticado con recálculo en servidor y claim idempotente de partidas de invitado; el invitado no persiste nada personal en el servidor.
**Cierre:** e2e de catálogo público, sesión/lotes/complete autenticado y claim; invitado sin persistencia; tests y aislamiento RLS verdes.

## Etapa E1 — Módulo aislado y catálogo

- [ ] T1.1 Crear el módulo `games` aislado (`backend/src/modules/games` o `backend/src/games`) con tablas propias `app.game_*` (plantillas, preguntas, sesiones, respuestas, resultados); sin tablas de identidad y sin FK hacia Neon.
  - Verificación: migración de TypeORM aplica; `\dt app.game_*` visible; `npm run build` exit 0.
- [ ] T1.2 Catálogo público de juegos/preguntas versionado (`content.game_*` o `app.game_*`) con licencia, revisión editorial y clínica; seed idempotente.
  - Verificación: seed repetible sin duplicados; solo contenido publicado/versionado es visible.
- [ ] T1.3 Reglas de juego, semilla y scoring como funciones puras en `packages/domain` (probadas).
  - Verificación: tests unitarios de reglas; backend y frontend importan las mismas reglas.

## Etapa E2 — Flujo público y autenticado

- [ ] T2.1 `GET /v1/games` y `GET /v1/games/:id` públicos (sin auth), sin datos personales y con límites clínicos no diagnósticos.
  - Verificación: e2e sin token 200; respuesta sin PII ni terminología DSM-5.
- [ ] T2.2 `POST /v1/games/:id/sessions` autenticado: crea sesión con `tenant_id`/`user_id` derivados del token `sub`, semilla y snapshot de versión del contenido.
  - Verificación: e2e con token 201; sin token 401; RLS aísla sesiones entre tenants/usuarios.
- [ ] T2.3 `PATCH /v1/game-sessions/:id` para lotes de respuestas idempotentes (clave de lote/cliente), valida ownership y estado de la sesión.
  - Verificación: reenviar un mismo lote no duplica respuestas; sesión ajena 403/404; tests.
- [ ] T2.4 `POST /v1/game-sessions/:id/complete` recalcula score desde respuestas + semilla con `packages/domain` en servidor y guarda resultado/historial/rachas; nunca confía en score del cliente.
  - Verificación: e2e con score manipulado en el cliente no altera el resultado; completar dos veces es idempotente; historial persistido.
- [ ] T2.5 Invitado: no existen endpoints que persistan sesiones/respuestas anónimas; cualquier intento sin auth de escritura se rechaza; nada personal en servidor.
  - Verificación: revisión de rutas/BD; tests confirman que solo el catálogo es público y no se crean filas anónimas.

## Etapa E3 — Claim de invitado al registrarse

- [ ] T3.1 `POST /v1/games/sessions/claim` autenticado con `Idempotency-Key`: recibe respuestas + semilla de la partida de invitado, recalcula score en servidor con `packages/domain` y guarda una sola vez con `origin='guest_claim'`.
  - Verificación: e2e guarda 1 sesión/historial; misma `Idempotency-Key` devuelve la misma respuesta sin duplicar; score manipulado no altera; respuestas inválidas 400/422.
- [ ] T3.2 Limitar tamaño del payload y aplicar validación Zod/contracts y rate limit; no aceptar identidad/tenant desde el body.
  - Verificación: tests de payload inválido y límite; tenant/user derivados del token.

## Etapa E4 — Tests y cierre

- [ ] T4.1 e2e completo: flujo autenticado sesión → lotes → complete → historial, y flujo claim tras partida de invitado.
  - Verificación: `npm run test:e2e` verde.
- [ ] T4.2 Documentar en `backend/README.md`/OpenAPI los endpoints de juegos y el contrato de claim.
  - Verificación: `/docs` incluye endpoints y ejemplos; `npm run build` exit 0.
