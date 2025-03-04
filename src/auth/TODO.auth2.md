# TODO: Tareas para realizar en casa

## 1. Ocultar Contraseña
- [o] Implementar la funcionalidad para ocultar la contraseña en la interfaz de usuario.
    - [✔] agrega select: false en la entidad
    - [✔] rehacer el service donde use el password, con consulta personalizada con findone
    - [✔] modificar consumidores del servicio
- [ ] **Posible commit**: `(User):ocultación de contraseña al front-end + consulta personalizada + consumidores del servicio`

## 2. Enum Roles en Entidad
- [ ] Crear un enum para definir los roles dentro de la entidad.
    - [✔] consumir el enum
    - [✔] type:'enum', role: Role;
- [ ] **Posible commit**: `feat: Crear enum de roles en la entidad`

## 3. Rol Admin con Privilegios
- [o] Asignar privilegios a un rol de administrador dentro de la aplicación.
- [ ] **Posible commit**: `feat: Asignar privilegios al rol admin`

## 4. Decorador Request User
- [✔] Crear un decorador para obtener el usuario desde la solicitud.<!-- payload -->
- [ ] **Posible commit**: `(comomn): Crear decorador para obtener el usuario en la solicitud`
<!--  PARA INGRESAR A ZOO, TENDRE QUE SER USUARIO, Y COMO ZOO, PUEDO CONSULAR POR LOS GATOS PERO, SOLO ME DEVOLCERA LOS GATOS ASOCIADOS AL ZOO, TENGO QUE MODIFICAR EL FINDALL DE CATS, PARA QUE ESTE RELACIONADO CON ALGUN ZOO O USAR LA RELACION ONETOMANY -->
## 5. Breed Solo Rol Admin
- [ ] Asegurar que la funcionalidad de Breed solo esté disponible para el rol de administrador.
- [ ] **Posible commit**: `feat: Restringir acceso a Breed solo para rol admin`
<!-- el user tendra que acceder a auth/profile y sera ascendido a zoo, y desde hay podra ingresar a cats 
el auto debio trabajar con un array de roles y comprobar con el some, aver si se encontraba en el array-->
## 6. Cat Relacionado con User
- [ ] Establecer una relación entre el modelo de Cat y el modelo de User.
- [ ] **Posible commit**: `feat: Establecer relación entre Cat y User`
<!--  hacer la busqueda solo para los relaciondos con user -->
## 7. findAll Cat x zoo asociado 
- [✔] Implementar la funcionalidad para obtener todos los registros de Cat.
- [✔] obtener Cats asociados a un zoo
    -[✔] Obtener zoo
    
- [ ] **Posible commit**: `feat: Implementar findAll para obtener todos los registros de Cat`

## 8. findOne Cat 
- [ ] Implementar la funcionalidad para obtener un solo registro de Cat por ID.
    -[✔] S SOLID principio de responsabilidad unica, private ValidateOwnership
- [ ] **Posible commit**: `feat: Implementar findOne para obtener un registro de Cat por ID`

## 9. Update Cat
- [ ] Implementar la funcionalidad para actualizar un registro de Cat.
- [ ] **Posible commit**: `feat: Implementar update para actualizar un registro de Cat`

## 10. Remove Cat
- [ ] Implementar la funcionalidad para eliminar un registro de Cat.
- [ ] **Posible commit**: `feat: Implementar remove para eliminar un registro de Cat`

## 11. Qué se Viene...
- [ ] Revisar las tareas siguientes o nuevos requerimientos (posiblemente parte del siguiente sprint).
- [ ] **Posible commit**: `docs: Agregar tareas futuras en el backlog`

## 12. Issues Github
- [ ] Revisar los problemas abiertos en GitHub y asignar tareas de solución.
- [ ] **Posible commit**: `docs: Revisar y actualizar issues de GitHub`

## 13. Conclusiones Finales
- [ ] Escribir conclusiones sobre el progreso realizado y los siguientes pasos.
- [ ] **Posible commit**: `docs: Escribir conclusiones finales sobre el progreso del proyecto`
