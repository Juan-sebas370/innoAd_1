# PowerShell script para Windows: levantar MySQL vía docker-compose e iniciar la app
param(
  [switch]$Detached
)

$cwd = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $cwd

Write-Host "1/4 - Levantando MySQL con docker-compose..."
docker-compose up -d mysql

Write-Host "2/4 - Esperando salud de MySQL (máx 60s)..."
$tries = 0
while ($tries -lt 30) {
  $tries++
  $status = (docker inspect --format='{{.State.Health.Status}}' innoad-mysql-dev 2>$null) -as [string]
  Write-Host " try=$tries status=$status"
  if ($status -eq 'healthy') { break }
  Start-Sleep -Seconds 2
}

if ($status -ne 'healthy') {
  Write-Warning "MySQL no alcanzó estado 'healthy'. Revisa logs: docker logs -f innoad-mysql-dev"
}

Write-Host "3/4 - Verificando que la base 'innoad' existe"
docker exec -i innoad-mysql-dev mysql -uroot -p"Cris93022611184**" -e "SHOW DATABASES LIKE 'innoad';"

Write-Host "4/4 - Arrancando la aplicación apuntando al MySQL local"
$javaCmd = "java -jar backend/microservicio-usuarios/target/microservicio-usuarios-1.0.0.jar --spring.profiles.active=desarrollo --spring.datasource.url=`"jdbc:mysql://127.0.0.1:3307/innoad?allowPublicKeyRetrieval=true&useSSL=false&serverTimezone=UTC`" --spring.datasource.username=root --spring.datasource.password='Cris93022611184**'"
if ($Detached) {
  Write-Host "Ejecutando en background... (nohup no disponible en PowerShell, se recomienda usar Start-Process)"
  Start-Process -FilePath java -ArgumentList ('-jar','backend/microservicio-usuarios/target/microservicio-usuarios-1.0.0.jar','--spring.profiles.active=desarrollo','--spring.datasource.url="jdbc:mysql://127.0.0.1:3307/innoad?allowPublicKeyRetrieval=true&useSSL=false&serverTimezone=UTC"','--spring.datasource.username=root','--spring.datasource.password=Cris93022611184**') -NoNewWindow
} else {
  iex $javaCmd
}
