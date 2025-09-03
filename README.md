# Vue3 + SpringBoot 权限认证系统

这是一个基于 Vue3 + SpringBoot 的前后端分离权限认证系统，实现了完整的用户登录、角色权限管理功能。

## 🚀 项目特性

- **前端技术栈**: Vue3 + Vite + Element Plus + Pinia + Vue Router
- **后端技术栈**: SpringBoot + Spring Security + JWT + JPA + MySQL
- **权限控制**: 基于角色的访问控制 (RBAC)
- **认证方式**: JWT Token 认证
- **数据库**: MySQL (localhost:3306)

## 📁 项目结构

```
vue-springboot-auth-project/
├── backend/                 # SpringBoot 后端
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/example/auth/
│   │   │   │   ├── config/       # 配置类
│   │   │   │   ├── controller/   # 控制器
│   │   │   │   ├── dto/          # 数据传输对象
│   │   │   │   ├── entity/       # 实体类
│   │   │   │   ├── repository/   # 数据访问层
│   │   │   │   ├── security/     # 安全配置
│   │   │   │   └── service/      # 服务层
│   │   │   └── resources/
│   │   │       └── application.yml  # 配置文件
│   │   └── test/
│   └── pom.xml
├── frontend/                # Vue3 前端
│   ├── src/
│   │   ├── api/             # API 接口
│   │   ├── components/      # 组件
│   │   ├── router/          # 路由配置
│   │   ├── stores/          # 状态管理
│   │   ├── utils/           # 工具类
│   │   └── views/           # 页面组件
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## 🛠️ 环境要求

### 后端要求
- Java 17+
- Maven 3.6+
- MySQL 8.0+

### 前端要求
- Node.js 16+
- npm 或 yarn

## 📖 快速开始

### 1. 数据库准备

1. 确保 MySQL 服务正在运行 (localhost:3306)
2. 使用以下命令创建数据库：
```sql
CREATE DATABASE auth_system CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### 2. 后端启动

```bash
cd backend

# 使用 Maven 运行
mvn spring-boot:run

# 或者使用 IDE 直接运行 AuthBackendApplication.java
```

后端服务将在 `http://localhost:8080` 启动

### 3. 前端启动

```bash
cd frontend

# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

前端服务将在 `http://localhost:3000` 启动

## 👥 默认账户

系统启动后会自动创建以下测试账户：

| 用户名 | 密码 | 角色 | 权限 |
|--------|------|------|------|
| admin | admin123 | 超级管理员 | 所有权限 |
| user | user123 | 普通用户 | 基础权限 |

## 🔐 权限系统设计

### 角色定义
- **ROLE_ADMIN**: 超级管理员 - 拥有所有系统权限
- **ROLE_MODERATOR**: 管理员 - 拥有中级管理权限
- **ROLE_USER**: 普通用户 - 拥有基础权限

### 权限定义
- **USER_READ**: 读取用户信息
- **USER_WRITE**: 修改用户信息
- **USER_DELETE**: 删除用户
- **ADMIN_ALL**: 管理员所有权限

## 🌐 API 接口

### 认证相关
- `POST /api/auth/signin` - 用户登录
- `POST /api/auth/signup` - 用户注册  
- `GET /api/auth/me` - 获取当前用户信息

### 权限测试
- `GET /api/test/all` - 公开访问
- `GET /api/test/user` - 需要用户权限
- `GET /api/test/mod` - 需要管理员权限
- `GET /api/test/admin` - 需要超级管理员权限

## 🎨 前端功能

### 页面组件
- **登录页面** (`/login`) - 用户登录
- **注册页面** (`/register`) - 用户注册
- **首页** (`/`) - 仪表板
- **个人资料** (`/profile`) - 用户信息管理
- **用户面板** (`/user`) - 普通用户功能
- **管理员面板** (`/moderator`) - 管理员功能
- **超级管理员面板** (`/admin`) - 超级管理员功能

### 路由守卫
- 未登录用户自动重定向到登录页
- 已登录用户无法访问登录/注册页
- 基于角色的页面访问控制

## 🔧 配置说明

### 后端配置 (application.yml)
```yaml
server:
  port: 8080

spring:
  datasource:
    url: jdbc:mysql://localhost:3306/auth_system
    username: root
    password: root

jwt:
  secret: mySecretKey123456789012345678901234567890
  expiration: 86400000  # 24小时
```

### 前端配置
- API 基础地址: `http://localhost:8080`
- 开发服务器端口: 3000

## 🚀 部署

### 后端部署
```bash
cd backend
mvn clean package
java -jar target/auth-backend-0.0.1-SNAPSHOT.jar
```

### 前端部署
```bash
cd frontend
npm run build
# 将 dist 目录部署到静态服务器
```

## 📝 开发说明

### 添加新权限
1. 在 `Permission` 实体中定义新权限
2. 在 `DataInitializer` 中初始化权限数据
3. 在 `SecurityConfig` 中配置访问控制
4. 在前端路由中添加权限检查

### 自定义角色
1. 在 `RoleName` 枚举中添加新角色
2. 更新 `DataInitializer` 初始化逻辑
3. 在前端 `auth.js` 中添加角色判断方法

## 🤝 贡献

欢迎提交 Pull Request 或 Issue！

## 📄 许可证

MIT License

## 📞 联系方式

如有问题，请提交 Issue 或联系项目维护者。