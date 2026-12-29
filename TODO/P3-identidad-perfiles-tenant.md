# Prompt 3 — Backend: Identidad verificada, perfiles y multitenencia

**Dueño:** backend
**Depende de:** Prompt 2 (tablas + RLS) y Prompt 12 (BFF emisor del JWT)
**Referencias:** `../../inspiracion del proyecto/florece-app/06-backend.md`, `07-datos-y-api.md`, `09-seguridad-privacidad-legal.md`
**Objetivo:** Nest valida la identidad emitida por NextAuth/BFF y es dueño de perfiles, roles/memberships, consentimientos y onboarding. Sin credenciales ni login/signup propios.
**Cierre:** `/v1/me`, consentimientos, roles y tenant con tests e2e; no existe auth propia (signup/login/tokens/hash) en Nest; tokens firmados por el BFF aceptados y tokens inválidos rechazados.

## Etapa E1 — Verificación de identidad emitida por el BFF

- [ ] T1.1 Implementar `JwtAuthGuard` que valide firma (HS256 con secreto compartido o RS256 con clave pública), `iss`, `aud`, `exp` (~5 min) y `sub` obligatorio. Usar `sub` como identificador opaco de identidad.
  - Verificación: tests con tokens firmados por helper del BFF: válido 200; expirado 401; firma inválida 401; `iss`/`aud` incorrectos 401; sin `sub` 401.
- [ ] T1.2 Configurar en `.env.example` las variables del token del BFF (`JWT_BFF_SECRET` o `JWT_BFF_PUBLIC_KEY`, `JWT_BFF_ISS`, `JWT_BFF_AUD`) y documentar rotación/almacenamiento de la clave.
  - Verificación: el arranque falla si falta configuración; `backend/README.md` documenta variables y formato del token.
- [ ] T1.3 Eliminar de Nest la emisión de tokens y credenciales: retirar `POST /v1/auth/signup`, `/v1/auth/login`, `register`, `sync`, `clear-password`, `set-password`, hashing de contraseñas y dependencia `bcryptjs`; mover lo obsoleto a `archivo/` si aplica.
  - Verificación: `grep -R "bcrypt\|auth/login\|auth/register\|auth/signup\|signAsync" backend/src` sin restos activos; `npm run build` exit 0.

## Etapa E2 — Perfiles, memberships y consentimientos

- [ ] T2.1 Modelo `user_profiles`/`memberships` con `user_subject text` (sin email ni contraseña), rol y `tenant_id`; único por `(tenant_id, user_subject)`.
  - Verificación: migración de TypeORM aplica; insert duplicado falla; test de aislamiento RLS.
- [ ] T2.2 Implementar `GET /v1/me` y `PATCH /v1/me` (perfil + preferencias de onboarding: objetivo, tiempo disponible, recordatorios, zona horaria) con validación Zod/class-validator y sin mass assignment.
  - Verificación: e2e con token válido crea/lee perfil; `PATCH` no permite cambiar `role`, `tenantId` ni `user_subject` (400).
- [ ] T2.3 Implementar `GET /v1/me/consents` y `POST /v1/me/consents` con versionado (términos, privacidad, analítica, investigación); consentimiento nunca premarcado y revocación registrada.
  - Verificación: e2e persiste fila en `user_consents` con versión y fecha; revocar cambia estado correctamente.

## Etapa E3 — Roles y multitenencia

- [ ] T3.1 `RolesGuard` + decorador con roles `USER`, `PROFESSIONAL`, `ORG_ADMIN`, `SUPER_ADMIN`, resueltos desde Nest (no desde claims de NextAuth).
  - Verificación: tests unitarios/e2e de acceso permitido/denegado.
- [ ] T3.2 `TenantInterceptor` que resuelve `tenant_id` desde el membership del usuario en Nest y fija `app.tenant_id`/`app.user_id` en la transacción de PostgreSQL (RLS).
  - Verificación: test de interceptor; request sin membership → 403; consulta RLS respeta tenant.
- [ ] T3.3 DTOs impiden aceptar/exponer campos sensibles (sin email de identidad, sin `passwordHash`, sin `role`/`tenantId` en input).
  - Verificación: test de mass assignment devuelve 400; respuesta de `/v1/me` sin PII de identidad.

## Etapa E4 — Tests y cierre

- [ ] T4.1 Tests e2e: BFF firma token → Nest valida `sub` → `/v1/me` → consentimiento → aislamiento tenant; más casos de token inválido.
  - Verificación: `npm run test:e2e` verde.
- [ ] T4.2 Documentar en `backend/README.md` el esquema de token (`sub`/`iss`/`aud`/`exp`), variables y que registro/login/logout viven solo en NextAuth.
  - Verificación: ejemplo ejecutable y curl de `/v1/me` con token de prueba.
