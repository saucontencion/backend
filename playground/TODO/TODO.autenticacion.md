# TODO - Desarrollo de Funcionalidades de Usuarios y Autenticación
# login and registrer

A continuación se presenta la lista de tareas a realizar, con estimaciones de tiempo para cada una y sugerencias de mensajes de commit. Este plan ayudará a organizar y documentar el desarrollo de forma profesional.

---

## 1. Users (Módulo, Entidad y Servicio)
**Estimado:** 15-20 minutos  
**Tareas:**
- [✔] Crear el módulo `users` con su estructura básica.
- [✔] Definir la entidad `User` (atributos recomendados: id, nombre, email, etc.).
    [✔] registrar la entidad
        -[✔] pasar la entidad al module de de Cats ForFeature
        -[✔] verificar en la base de datos que se alla creado la tabla
- [o] Implementar el servicio `UsersService` con métodos esenciales (crear, buscar, actualizar, eliminar).  
          -[✔] definir los servicios -> definir el servicio con un array en memoria una propiedad de tipo entidad, para que sea consumido por el controller o algo externos
            [x] instanciar la clase y comprobar que este funcionando
            [x] relalizar pequeño testing
        -[x] realizar conexion service base datos 
            [] inyectar el repository,usar reposiory con la entidad, para interactuar con la base de datos
            [x] test a base de datos
        -[✔] crud a base de datos, para el login necesito solo el create y el login
        -[✔] el controlador de users puede que no se valla usar
- [✔] User-dto
- [✔] expotar el módulo TypeOrmModule 

**Commit sugerido:**  
`feat(users): crear módulo, entidad y servicio básicos`

---

## 2. Auth (Módulo y Controlador)
**Estimado:** 15-20 minutos  
**Tareas:**
- [✔] Crear el módulo `auth`.
- [✔] importar el UsersModule en auth
- [✔] crear Dto
- [✔] Desarrollar el controlador `AuthController` para gestionar las rutas de autenticación.
**Commit sugerido:**  
`feat(auth): crear módulo y controlador de autenticación`

---

## 3. Registro de Usuarios
**Estimado:** 15-20 minutos  
**Tareas:**
- [✔] Añadir la ruta y lógica para el registro de nuevos usuarios en `AuthController`.
- [✔] Integrar `UsersService` para almacenar el usuario registrado.

**Commit sugerido:**  
`feat(auth): implementar endpoint de registro de usuario`

---

## 4. Hash de Contraseña
**Estimado:** 10-15 minutos  
**Tareas:**
- [✔] Instalar e integrar una librería para hashear contraseñas (por ejemplo, bcrypt).
- [✔] Modificar el proceso de registro para almacenar contraseñas de forma segura utilizando hash.

**Commit sugerido:**  
`chore(auth): agregar hash de contraseñas con bcrypt`

---

## 5. Autenticación (Login)
**Estimado:** 10-15 minutos  
**Tareas:**
- [✔] Crear la ruta y la lógica de login en `AuthController`.
- [✔] Validar las credenciales(supongo: email & password) del usuario utilizando `UsersService` y la verificación del hash de contraseña.

**Commit sugerido:**  
`feat(auth): implementar endpoint de login con validación de credenciales`

---

## 6. Integración de JWT
**Estimado:** 10-15 minutos  
**Tareas:**
- [✔] Configurar la generación y firma de tokens JWT.
  - [✔] Agregar jwtModule a authmodule
- [✔] Modificar el proceso de login para emitir un token JWT tras la autenticación exitosa.
  - [✔] agregar jwtservice al constructor

**Commit sugerido:**  
`feat(auth): integrar JWT para generación de tokens`

---

## 7. Autorización (Guard)
**Estimado:** 10-15 minutos  
**Tareas:**
- [✔] Crear un guard (por ejemplo, `JwtAuthGuard`) que valide la presencia y validez del JWT en las peticiones.
  - [✔] extraer request y token from context
  - [✔] crear la propiedad jwtService
  - [✔] agregar campos al request para la comunicacion
- [o] Aplicar el guard en las rutas que requieren autorización.

**Commit sugerido:**  
`feat(auth): implementar guard de autorización con JWT`

---

## 8. Resumen y Puntos Clave (Documentación y Buenas Prácticas)
**Estimado:** 10-15 minutos  
**Tareas:**
- Revisar y validar la funcionalidad completa de autenticación y autorización.
- Documentar puntos importantes, como:
  - Validación y sanitización de datos.
  - Gestión de errores en cada endpoint.
  - Consideraciones de seguridad en el manejo de contraseñas y tokens.
  - Buenas prácticas en la separación de responsabilidades (modularidad en servicios y controladores).
- Incluir comentarios y documentación en el código para facilitar futuras referencias.

**Commit sugerido:**  
`docs(auth): agregar resumen y comentarios sobre la implementación de autenticación y autorización`
