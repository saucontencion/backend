# Prompt 11 — Backend: Realtime y chat (señalización autenticada)

**Dueño:** backend
**Depende de:** Prompt 3 (validación de JWT del BFF) y Prompt 12 (token BFF)
**Referencias:** `../../inspiracion del proyecto/florece-app/05-frontend.md`, `06-backend.md`, `07-datos-y-api.md`, `09-seguridad-privacidad-legal.md`
**Objetivo:** señalización y presencia autenticadas con el mismo JWT del BFF; sin exponer listas globales de conectados; mensajes solo P2P no persistidos; retirar el signaling sin auth de `frontend/server/server.mts`.
**Cierre:** handshake sin token rechazado; relay 1:1 solo entre pares autorizados; sin broadcast global ni persistencia de mensajes; tests verdes.

## Etapa E1 — Servicio de señalización autenticado

- [ ] T1.1 Retirar de `frontend/server/server.mts` el servidor Socket.IO sin auth y el broadcast global `onlineUsers`/`getUsers`; mover la señalización a un servicio/módulo autenticado (gateway Nest o servicio de tiempo real separado) que valide el mismo JWT (firma, `iss`, `aud`, `exp`, `sub`).
  - Verificación: socket sin token o expirado se rechaza en handshake; no existe broadcast de lista global; `grep` de `getUsers`/`onlineUsers` sin restos.
- [ ] T1.2 Identidad derivada del token `sub`, nunca de `socket.id` ni de IDs que envía el cliente; sesión de señalización corta validada con el esquema del BFF.
  - Verificación: tests de handshake (token válido ok; sin token o token de otro rechazado).
- [ ] T1.3 Señalización 1:1: relay de offer/answer/ICE solo entre pares autorizados; validar que el destino existe y tiene consentimiento/bloqueo resuelto en Nest.
  - Verificación: no se puede señalizar a un usuario no autorizado; no se filtran listas de usuarios.

## Etapa E2 — Presencia, contactos y consentimiento

- [ ] T2.1 Contactos, bloqueos y consentimiento de chat en Nest (tablas `app.chat_*` con `tenant_id`/`user_id`, RLS) y endpoints `/v1/chat/contacts` con bloquear/desbloquear.
  - Verificación: e2e añadir/bloquear; bloqueado no recibe señalización; RLS aísla.
- [ ] T2.2 Presencia efímera (conectado/no conectado) visible solo para pares con consentimiento; sin historial de conexión ni persistencia de mensajes.
  - Verificación: tests de presencia acotada; revisión de BD sin tablas de mensajes.
- [ ] T2.3 Configuración TURN/STUN (credenciales TURN efímeras por endpoint autenticado si aplica) y límites de tasa.
  - Verificación: endpoint de credenciales TURN exige auth; configuración documentada; test de rate limit.

## Etapa E3 — Cierre

- [ ] T3.1 Tests unitarios/e2e de autenticación de señalización, autorización entre pares y ausencia de persistencia de mensajes.
  - Verificación: `npm test` y `npm run test:e2e` verdes.
- [ ] T3.2 Documentar en `backend/README.md` y `frontend/README.md` el servicio de señalización, variables y que el chat 1:1 MVP no guarda historial.
  - Verificación: READMEs actualizados y arranque documentado.
