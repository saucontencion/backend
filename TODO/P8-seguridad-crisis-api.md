# Prompt 8 — Backend: Seguridad, crisis y disclaimers (API)

**Dueño:** backend
**Depende de:** Prompt 3 (auth) y Prompt 4.5 (diario/reflexiones)
**Referencias:** `../../inspiracion del proyecto/florece-app/21-referencia-dsm-5-y-limites-clinicos.md`, `08-contenido-y-gobernanza-clinica.md` sección 5
**Objetivo:** recursos de crisis por país, disclaimers obligatorios y ausencia de terminología diagnóstica en la API.
**Cierre:** endpoint público de crisis con cache y tests; respuestas/errores sin DSM-5.

## Etapa E1 — Recursos de crisis

- [ ] T1.1 Confirmar/crear tabla `crisis_resources` y seed por país (MX, ES, CO, etc.).
  - Verificación: `SELECT country_code, count(*)` esperado; recursos verificados con fuente/fecha.
- [ ] T1.2 Implementar `GET /v1/crisis-resources?country=MX` público con cache (Redis o fallback en memoria documentado).
  - Verificación: test e2e devuelve recursos del país; país inexistente devuelve lista vacía/404 definido; cache evita segunda consulta a BD.
- [ ] T1.3 Validar que el endpoint no expone datos de usuario ni requiere auth.
  - Verificación: llamada sin token 200; respuesta sin campos privados.

## Etapa E2 — Disclaimers y lenguaje clínico

- [ ] T2.1 Guardar disclaimers versionados en BD e incluirlos en el payload de respuestas clave (evaluación, perfil, Hoy).
  - Verificación: tests confirman campo `disclaimers` presente y versionado.
- [ ] T2.2 Filtro/documentación que garantice que ninguna respuesta o error mencione diagnósticos DSM-5 o etiquetas psiquiátricas.
  - Verificación: test e2e de errores 400/500 y respuestas de evaluación sin términos prohibidos.
- [ ] T2.3 Revisar logs: el texto de diario/reflexión nunca se registra en claro.
  - Verificación: test con captura de logger sin contenido sensible.

## Etapa E3 — Cierre

- [ ] T3.1 Documentar contrato de crisis/disclaimers para el frontend (Prompt 8 UI).
  - Verificación: ejemplo de respuesta JSON en README/contratos.
- [ ] T3.2 `npm test`, `npm run test:e2e` y `npm run build` verdes.
