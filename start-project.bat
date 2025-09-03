@echo off
title Vue3 + SpringBoot 权限认证系统
color 0A
echo.
echo ===============================================
echo    Vue3 + SpringBoot 权限认证系统
echo ===============================================
echo.
echo 请选择要执行的操作:
echo.
echo 1. 启动后端服务 (SpringBoot)
echo 2. 启动前端服务 (Vue3)
echo 3. 同时启动前后端服务
echo 4. 查看项目信息
echo 5. 退出
echo.

set /p choice=请输入选项 (1-5): 

if "%choice%"=="1" goto start_backend
if "%choice%"=="2" goto start_frontend
if "%choice%"=="3" goto start_both
if "%choice%"=="4" goto show_info
if "%choice%"=="5" goto exit
goto invalid

:start_backend
echo.
echo 正在启动后端服务...
cd backend
call start-backend.bat
goto end

:start_frontend
echo.
echo 正在启动前端服务...
cd frontend
call start-frontend.bat
goto end

:start_both
echo.
echo 正在同时启动前后端服务...
echo 将打开两个新窗口分别运行前端和后端服务
start "后端服务" cmd /c "cd backend && start-backend.bat"
timeout /t 3 /nobreak >nul
start "前端服务" cmd /c "cd frontend && start-frontend.bat"
echo.
echo 服务已启动！
echo 后端地址: http://localhost:8080
echo 前端地址: http://localhost:3000
echo.
echo 默认测试账户:
echo   管理员: admin / admin123
echo   用户:   user / user123
echo.
pause
goto end

:show_info
echo.
echo ===============================================
echo    项目信息
echo ===============================================
echo.
echo 项目名称: Vue3 + SpringBoot 权限认证系统
echo 后端技术: SpringBoot + Spring Security + JWT
echo 前端技术: Vue3 + Element Plus + Pinia
echo 数据库:   MySQL (localhost:3306)
echo.
echo 默认端口:
echo   后端: http://localhost:8080
echo   前端: http://localhost:3000
echo.
echo 测试账户:
echo   管理员: admin / admin123 (拥有所有权限)
echo   用户:   user / user123   (基础权限)
echo.
echo 数据库配置:
echo   地址: localhost:3306
echo   用户: root
echo   密码: root
echo   库名: auth_system
echo.
pause
goto start

:invalid
echo.
echo 无效选项，请重新选择！
echo.
pause
goto start

:exit
exit

:end
echo.
echo 操作完成！
pause

:start
cls
goto :eof