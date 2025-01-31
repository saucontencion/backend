FROM alpine:latest

# Instalar SQLite
RUN apk add --no-cache sqlite

# Crear un directorio para la base de datos
RUN mkdir -p /data

# Establecer el directorio de trabajo
WORKDIR /data

# Comando por defecto (opcional)
CMD ["sqlite3", "database.sqlite"]