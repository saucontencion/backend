# TODO Backend — orden de ejecución

Implementación activa: `/home/enoc/Documentos/backend`.
Referencia de contenido: `/home/enoc/Documentos/inspiracion del proyecto/florece-app/` (solo lectura).
El contenido de inspiración se materializa como seeds/endpoints en `backend/`; nunca se implementa código en la carpeta de inspiración.

| Orden | Archivo | Prompt |
|---|---|---|
| 0 | [P0-frontera-contratos.md](P0-frontera-contratos.md) | 0 — Frontera y contratos (backend) |
| 1 | [P1-setup-backend.md](P1-setup-backend.md) | 1 — Scaffolding backend |
| 2 | [P2-db-postgres-rls.md](P2-db-postgres-rls.md) | 2 — BD, migraciones y RLS |
| 3 | [P3-identidad-perfiles-tenant.md](P3-identidad-perfiles-tenant.md) | 3 — Identidad verificada, perfiles y tenant |
| 4 | [P4-fortalezas-evaluaciones-ejercicios.md](P4-fortalezas-evaluaciones-ejercicios.md) | 4 — Fortalezas, evaluaciones y ejercicios |
| 5 | [P4.5-progreso-diario-checkins.md](P4.5-progreso-diario-checkins.md) | 4.5 — Progreso, diario y check-ins |
| 6 | [P8-seguridad-crisis-api.md](P8-seguridad-crisis-api.md) | 8 — Seguridad y crisis (API) |
| 7 | [P9-juegos-invitado-claim.md](P9-juegos-invitado-claim.md) | 9 — Juegos, invitado y claim (API) |
| 8 | [P11-realtime-chat-signalizacion.md](P11-realtime-chat-signalizacion.md) | 11 — Realtime/chat: señalización (API) |

## Reglas

- Marcar `- [ ]` → `- [x]` solo cuando la verificación de la tarea pase.
- Hacer una tarea por sesión/commit; no avanzar de etapa sin cerrar su gate.
- Frontera de datos: NestJS es dueño exclusivo de su PostgreSQL de bienestar con Prisma como ORM. La identidad vive en Neon del frontend (NextAuth + Drizzle) y no se comparte con el backend. Nest identifica al usuario por `user_subject` desde el JWT corto emitido por el BFF.
- Auth: registro/login/logout viven solo en NextAuth (frontend). Nest valida el JWT corto del BFF (`sub`, `iss`, `aud`, `exp`) y es dueño de perfiles, roles/memberships, consentimientos y onboarding; no emite tokens ni guarda contraseñas.
- Llamadas internas BFF → Nest (`POST /auth/sync`): JWT asimétrico EdDSA de 30s firmado por el BFF, verificado con clave pública por `kid` (`INTERNAL_JWT_PUBLIC_KEYS`) y `@InternalScope`; ver `docs/JWT-INTERNO-BFF.md`.
- Juegos (P9) e invitado: catálogo público; invitado sin persistencia; autenticado recalcula score en servidor; claim idempotente con `origin='guest_claim'`.
- Realtime/chat (P11): señalización/presencia autenticadas con el mismo JWT; mensajes solo P2P no persistidos; sin broadcast global de conectados.
- Antes de cerrar una etapa: `npm test` y `npm run build` desde `backend/`.
