# TODO: Implementación de Roles con JWT en NestJS

## 📌 Tareas

### ✅ User Role y JWT Payload (⏳ ~10 min)
- [✔] Definir la estructura del payload de JWT con el rol del usuario.
- [✔] Modificar el servicio de autenticación para incluir `role` en el token.
- [x] Validar que el `role` se agregue correctamente en el `access_token`.

💾 **Commit sugerido:** `feat(auth): incluir rol en el payload de JWT`

---

### ✅ Verificación manual de rol admin (⏳ ~15 min)
- [ ] Crear una función para verificar si un usuario es admin.
- [ ] Usar esta función en los controladores que requieren permisos de admin.
- [ ] Probar con usuarios con y sin permisos.

💾 **Commit sugerido:** `feat(auth): agregar verificación manual de rol admin`

---

### ✅ Decorador personalizado (⏳ ~10 min)
- [✔] Crear un decorador `@Roles('roles')`ya sea,rol,user. para definir permisos en controladores.
- [✔] Hacer que este decorador guarde los roles en los metadatos de los métodos.

💾 **Commit sugerido:** `feat(decorators): crear decorador @Roles para permisos`

---

### ✅ Roles Guard (⏳ ~15 min)
- [✔] Crear un `RolesGuard` que use el decorador `@Roles`.
- [✔] Implementar `CanActivate` para validar si el usuario tiene el rol requerido.
    - [✔] implementar modulo reflector para acceder a los metadatos 
    - [✔] comparar el rol del decorador con el del request
- [✔] Aplicar el guard a los controladores protegidos.

💾 **Commit sugerido:** `feat(guards): implementar RolesGuard para verificar permisos`

---

### ✅ Enum para Roles (⏳ ~10 min)
- [✔] Crear un `enum` con los roles disponibles (`Admin`, `User`, etc.).
- [✔] Usar el `enum` en `@Roles()` y `RolesGuard` para evitar errores de string.

💾 **Commit sugerido:** `refactor(auth): definir enum para roles de usuario`

---

### ✅ Unir varios decoradores (⏳ ~10 min)
- [✔] Crear un decorador compuesto que combine `@Roles()` y `@UseGuards(RolesGuard)`.
- [✔] Aplicar este decorador en los controladores protegidos.

💾 **Commit sugerido:** `refactor(decorators): combinar Roles y Guards en un solo decorador`

---

### 🔜 Próximamente...  
- [ ] Revisar mejoras de seguridad.
- [ ] Agregar logs de auditoría.
- [ ] Implementar pruebas unitarias para `RolesGuard`.

---

⏳ **Tiempo total estimado:** **70 min**  
🚀 **Objetivo:** Implementar roles con JWT de forma modular y reutilizable en NestJS.
