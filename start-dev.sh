#!/usr/bin/env bash
set -euo pipefail

# Script para levantar MySQL local con docker-compose y arrancar la app apuntando a esa DB
# Requisitos: Docker Desktop en Windows (running), o Docker Engine en Linux/macOS.
# Uso: ./start-dev.sh (desde la raíz del repo)

ROOT_DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$ROOT_DIR"

echo "1/4 - Levantando MySQL en docker (container: innoad-mysql-dev)"
docker-compose up -d mysql

echo "2/4 - Esperando a que MySQL esté saludable (healthcheck)..."
for i in $(seq 1 30); do
  status=$(docker inspect --format='{{.State.Health.Status}}' innoad-mysql-dev 2>/dev/null || echo "unknown")
  echo "  try=$i status=$status"
  if [ "$status" = "healthy" ]; then
    echo "MySQL está healthy"
    break
  fi
  sleep 2
done

# última comprobación
status=$(docker inspect --format='{{.State.Health.Status}}' innoad-mysql-dev 2>/dev/null || echo "unknown")
if [ "$status" != "healthy" ]; then
  echo "Advertencia: MySQL no alcanzó estado 'healthy' después de 60 segundos. Revisa los logs con: docker logs -f innoad-mysql-dev"
fi

echo "3/4 - Verificando que la base 'innoad' existe"
docker exec -i innoad-mysql-dev mysql -uroot -p"Cris93022611184**" -e "SHOW DATABASES LIKE 'innoad';"

echo "4/4 - Arrancando la aplicación apuntando al MySQL local"
java -jar backend/microservicio-usuarios/target/microservicio-usuarios-1.0.0.jar \
  --spring.profiles.active=desarrollo \
  --spring.datasource.url="jdbc:mysql://127.0.0.1:3307/innoad?allowPublicKeyRetrieval=true&useSSL=false&serverTimezone=UTC" \
  --spring.datasource.username=root \
  --spring.datasource.password='Cris93022611184**'
