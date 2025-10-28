InnoAd - Guía rápida de desarrollo local

Objetivo: levantar un MySQL local inicializado con `database/init.sql` y arrancar el microservicio `microservicio-usuarios` apuntando a esa base.

Requisitos
- Docker Desktop (Windows) o Docker Engine (Linux/macOS)
- JDK 21
- Maven (si necesitas recompilar el JAR)

Pasos (Windows - PowerShell)
1. Abre Docker Desktop y espera a que diga "Docker is running".
2. En PowerShell, en la raíz del repo, ejecuta:

   docker-compose up -d mysql

   Esto crea el contenedor `innoad-mysql-dev` y monta `database/init.sql` para inicializar la BD `innoad`.

3. Espera a que el contenedor esté listo:

   docker logs -f innoad-mysql-dev

   Busca la línea "ready for connections" o que el healthcheck sea `healthy`.

4. Arrancar la aplicación (PowerShell):

   ./start-dev.ps1

   O para ejecutarlo en segundo plano:

   ./start-dev.ps1 -Detached

Pasos (Linux/macOS - bash)
1. Asegúrate de que Docker está corriendo.
2. Desde la raíz del repo:

   ./start-dev.sh

Sobre el puerto y credenciales
- MySQL local será mapeado al puerto 3307 en localhost.
- Usuario/contraseña: root / Cris93022611184**
- Base: innoad
- URL JDBC usada por los scripts: jdbc:mysql://127.0.0.1:3307/innoad?allowPublicKeyRetrieval=true&useSSL=false&serverTimezone=UTC

Si algo falla
- Si el contenedor no arranca correctamente: `docker logs innoad-mysql-dev` y pégame la salida.
- Si la app no conecta: pégame las últimas 100 líneas de `usuarios.log`.

Notas de seguridad
- No publiques la contraseña en lugares públicos. Considera cambiar la contraseña o crear un usuario limitado para desarrollo/producción.
