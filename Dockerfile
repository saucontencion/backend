FROM alpine:latest

# Instalar SQLite
RUN apk add --no-cache sqlite

# Crear un directorio para la base de datos
RUN mkdir -p /data

# Establecer el directorio de trabajo
WORKDIR /data


# Mantener el contenedor activo sin que SQLite corra en modo interactivo
CMD ["tail", "-f", "/dev/null"]

