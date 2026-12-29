# Prompt 4 — Backend: Fortalezas, evaluaciones y ejercicios

**Dueño:** backend
**Depende de:** Prompt 3 (auth/tenant) y seeds del Prompt 2
**Referencias:** `../../inspiracion del proyecto/florece-app/07-datos-y-api.md`, `08-contenido-y-gobernanza-clinica.md`, `anexos/catalogo-fortalezas.md`
**Objetivo:** catálogo de fortalezas, biblioteca de ejercicios y motor de evaluación con scoring sin diagnósticos clínicos.
**Cierre:** endpoints de fortalezas/ejercicios/evaluación con tests e2e; flujo start → answers → complete idempotente.

## Etapa E1 — Fortalezas y ejercicios

- [ ] T1.1 Implementar `StrengthsModule`: listar 26 fortalezas y detalle por id/slug.
  - Verificación: `GET /v1/strengths` devuelve 26; detalle inexistente 404.
- [ ] T1.2 Implementar `ExercisesModule`: listar fichas con filtros por fortaleza, nivel (`infrauso|equilibrio|suprauso`) y duración.
  - Verificación: tests e2e de cada filtro y combinación; validación de query params inválidos.
- [ ] T1.3 Respetar `license_status`/contenido provisional (no exponer fichas no aprobadas si aplica).
  - Verificación: test con ejercicio `pending` excluido por defecto.

## Etapa E2 — Evaluaciones

- [ ] T2.1 Implementar `POST /v1/assessments/start` idempotente (reutiliza sesión abierta).
  - Verificación: dos llamadas seguidas devuelven la misma sesión.
- [ ] T2.2 Implementar `POST /v1/assessments/:id/answers` con guardado parcial en bloques y validación de rango de escala.
  - Verificación: respuestas parciales persisten; item inválido 400; otro usuario no puede escribir en la sesión (403/404).
- [ ] T2.3 Implementar `POST /v1/assessments/:id/complete` con transacción atómica y scoring por subescalas (USE/EXCESS/RIGIDITY) → nivel `infrauso|equilibrio|suprauso`.
  - Verificación: test de caso promedio 2.0/3.0/4.5 y flujo completo en e2e.
- [ ] T2.4 Bloquear terminología DSM-5/psiquiátrica en DTOs, respuestas y mensajes de error.
  - Verificación: test que intenta inyectar campos prohibidos devuelve 400; respuestas no contienen etiquetas clínicas.

## Etapa E3 — Contratos y cierre

- [ ] T3.1 Documentar DTOs/endpoints en contratos compartidos o en `backend/README.md` para consumo del frontend.
  - Verificación: frontend puede tipar las respuestas sin leer implementación interna.
- [ ] T3.2 Tests e2e del flujo evaluación completo + fortalezas + ejercicios.
  - Verificación: `npm run test:e2e` y `npm test` verdes.
