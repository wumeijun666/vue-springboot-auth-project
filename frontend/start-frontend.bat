@echo off
echo 正在启动Vue3前端服务...
echo.

cd /d "%~dp0"

if not exist "node_modules" (
    echo 正在安装依赖...
    npm install
)

echo 启动前端开发服务器 (端口: 3000)...
npm run dev

pause