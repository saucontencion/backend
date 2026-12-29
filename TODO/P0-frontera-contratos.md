# Prompt 0 — Frontera Frontend/Backend, dominio y contratos (backend)

**Dueño:** backend (compartido con frontend)
**Depende de:** nada
**Referencias:** `../../inspiracion del proyecto/florece-app/04-arquitectura-general.md`, `07-datos-y-api.md`, `08-contenido-y-gobernanza-clinica.md`, `09-seguridad-privacidad-legal.md`
**Objetivo:** fijar la frontera entre Next.js y NestJS, las reglas puras compartidas y los contratos de API antes de implementar.
**Cierre:** frontera documentada y verificable; `packages/domain` y `packages/contracts` consumidos por ambas apps; sin acceso cruzado a bases ni duplicación de reglas.

## Etapa E1 — Frontera y propiedad de datos

- [ ] T1.1 Documentar ownership: NextAuth + Drizzle + Neon (identidad) solo en el servidor Next; PostgreSQL de Nest (bienestar) solo en Nest; sin joins/FK entre bases; `user_subject` opaco; `DATABASE_URL` separados; identidad hacia Nest por JWT corto del BFF.
  - Verificación: `backend/README.md` y `frontend/README.md` describen la frontera; `grep` no encuentra referencias a Neon en el backend ni a la BD de Nest en el frontend.
- [ ] T1.2 Documentar la regla invitado vs autenticado: catálogo público; juego en navegador con semilla/puntaje efímeros sin autoridad; nada personal persistido para invitado; autenticado persiste solo vía API con recálculo en servidor; claim idempotente al registrarse.
  - Verificación: resumen en README/contratos; revisión contra `backend/TODO/P9` y `frontend/TODO/P10`.
- [ ] T1.3 Documentar el esquema de realtime/chat: 1:1 MVP sin historial; señalización/presencia autenticadas con el mismo JWT del BFF; mensajes solo P2P no persistidos; contactos/bloqueos/consentimiento en Nest.
  - Verificación: flujo documentado; revisión contra P11 de ambos lados.

## Etapa E2 — Dominio y contratos compartidos

- [ ] T2.1 Crear/definir `packages/domain` con reglas puras sin dependencias de Nest/Next (scoring de fortalezas, juegos, rachas).
  - Verificación: `npm test` del paquete verde; backend y frontend importan las mismas reglas sin duplicarlas.
- [ ] T2.2 Crear/definir `packages/contracts` con schemas Zod/OpenAPI de `/v1` (incluye juegos: sesión, lotes, complete, claim).
  - Verificación: build genera tipos; contract tests en CI; el frontend no define tipos duplicados.
- [ ] T2.3 Incorporar reglas de contenido y límites no diagnósticos (docs 08 y 21) en contratos/DTOs.
  - Verificación: revisión editorial/clínica; respuestas sin terminología DSM-5.

## Cierre de etapa

- [ ] Gate: checklist de frontera revisado; sin imports cruzados de ORM/DB entre apps; `npm test` verde en el paquete compartido.
