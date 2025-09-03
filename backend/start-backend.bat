@echo off
echo 正在启动SpringBoot后端服务...
echo.

cd /d "%~dp0"

if not exist "target" (
    echo 正在编译项目...
    mvn clean package -DskipTests
)

echo 启动后端服务器 (端口: 8080)...
mvn spring-boot:run

pause