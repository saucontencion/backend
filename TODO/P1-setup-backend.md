# Prompt 1 — Backend: Scaffolding y base limpia

**Dueño:** backend
**Depende de:** nada
**Referencias:** `../../inspiracion del proyecto/florece-app/06-backend.md`, `../../prompts_desarrollo fronend y backend.md`
**Objetivo:** dejar NestJS listo como API de Florece, sin módulos demo ni configuración heredada.
**Cierre:** `npm test` y `npm run build` verdes; API responde `/api/v1/health`.

## Etapa E1 — Limpieza de la base actual

- [ ] T1.1 Eliminar módulos demo `src/cats/` y `src/zookeeper/` y sus referencias en `src/app.module.ts`.
  - Verificación: `grep -R "CatsModule\|ZookeeperModule" src/` sin resultados; `npm run build` exit 0.
- [ ] T1.2 Revisar `src/auth/` y `src/users/` para quitar lógica demo (`zooup`, textos "Cats example").
  - Verificación: Swagger en `src/main.ts` titulado "Florece API"; no quedan referencias a `cats` en `src/`.
- [ ] T1.3 Configurar validación de entorno (`PORT`, `DATABASE_URL`, `JWT_SECRET`, `INTERNAL_SYNC_SECRET`) y actualizar `.env.example`.
  - Verificación: arranque sin variables obligatorias falla con mensaje claro; con `.env` válido arranca.

## Etapa E2 — Estructura y contrato base

- [ ] T2.1 Fijar prefijo global `/api/v1`, `ValidationPipe` (whitelist + forbidNonWhitelisted) y CORS restringido por env.
  - Verificación: `curl localhost:8001/api/v1/health` responde 200; propiedad extra en DTO devuelve 400.
- [ ] T2.2 Crear `HealthController` con test unitario/e2e.
  - Verificación: `npm test -- health` verde.
- [ ] T2.3 Documentar convención de carpetas y nombres (`src/<modulo>/<modulo>.module.ts|controller.ts|service.ts|dto/`).
  - Verificación: README de `backend/` actualizado con la estructura real.

## Etapa E3 — Calidad

- [ ] T3.1 Dejar scripts `build`, `test`, `lint`, `start:dev` funcionando sin dependencias demo.
  - Verificación: `npm run build`, `npm test` y `npm run lint` exit 0.
- [ ] T3.2 Añadir smoke test de arranque (test que instancia `AppModule`).
  - Verificación: `npm test` lo ejecuta y pasa.
