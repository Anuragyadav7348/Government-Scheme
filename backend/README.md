# Kamal Yojana — Spring Boot Backend

Java 21 + Spring Boot 3.5.6 REST API backend for **Kamal Yojana** (*Har Sarkari Suvidha, Ab Ek Hi Jagah.*).

> **Independent Platform Policy:** Kamal Yojana is an independent citizen information platform. It does not impersonate government agencies or fabricate government API responses. All scheme links point to verified `.gov.in` / `.nic.in` portals and carry admin-controlled verification metadata.

---

## Architecture Overview

```
backend/src/main/java/com/kamalyojana/backend/
├── config/       # CORS configuration & idempotent startup DataSeeder
├── controller/   # REST controllers (/api/v1/health, auth, categories, schemes, saved-schemes, admin)
├── dto/          # Validated Java 21 request/response records
├── entity/       # JPA entities (User, Role, Category, Scheme, SavedScheme, AuditLog)
├── exception/    # Custom exceptions & GlobalExceptionHandler (@RestControllerAdvice)
├── repository/   # Spring Data JPA repositories + JpaSpecificationExecutor
├── security/     # JWT service, authentication filter, BCrypt & SecurityConfig
└── service/      # Business logic, specification search, audit logging
```

---

## Prerequisites

- **Java 21** (OpenJDK 21)
- **Maven 3.9+**
- **MySQL 8.0+** (for local/production runtime; H2 in-memory MySQL mode is configured for automated integration tests)

---

## 1. MySQL Database Setup

Run the schema script in [`../database/schema.sql`](../database/schema.sql):

```bash
mysql -u root -p < ../database/schema.sql
```

Or create the database manually and let Hibernate JPA manage schema updates (`JPA_DDL_AUTO=update`):

```sql
CREATE DATABASE kamal_yojana CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

---

## 2. Environment Variables

Copy `.env.example` and configure your environment variables before starting the server:

| Variable | Description | Example / Default |
|---|---|---|
| `SERVER_PORT` | HTTP server port | `8080` |
| `DB_URL` | MySQL JDBC connection URL | `jdbc:mysql://localhost:3306/kamal_yojana?useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=Asia/Kolkata` |
| `DB_USERNAME` | MySQL username | `root` |
| `DB_PASSWORD` | MySQL password | *(required)* |
| `JWT_SECRET` | HS256 signing key (min 32 bytes) | *(set strong secret in production)* |
| `JWT_EXPIRATION_MS` | JWT lifetime in milliseconds | `86400000` (24h) |
| `CORS_ALLOWED_ORIGINS` | Comma-separated allowed origins | `http://localhost:5173,http://127.0.0.1:5173` |
| `ADMIN_BOOTSTRAP_EMAIL` | Optional initial admin email | *(optional)* |
| `ADMIN_BOOTSTRAP_PASSWORD` | Optional initial admin password | *(optional)* |
| `SEED_ENABLED` | Seed initial verified categories & schemes | `true` |

---

## 3. Build, Test, and Run

### Run Automated Integration Tests (H2 in-memory MySQL mode)
```bash
cd backend
mvn test
```

### Run Backend Server with MySQL
```powershell
# PowerShell example
$env:DB_URL="jdbc:mysql://localhost:3306/kamal_yojana?useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=Asia/Kolkata"
$env:DB_USERNAME="kamal_user"
$env:DB_PASSWORD="your_mysql_password"
$env:JWT_SECRET="replace-with-a-32-plus-byte-random-secret-key"
$env:ADMIN_BOOTSTRAP_EMAIL="admin@kamalyojana.local"
$env:ADMIN_BOOTSTRAP_PASSWORD="ChangeAdminPass123!"
mvn spring-boot:run
```

---

## 4. REST API Endpoints (`/api/v1`)

### Public Endpoints
| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/v1/health` | Service health status |
| `GET` | `/api/v1/categories` | List active scheme categories |
| `GET` | `/api/v1/categories/{slug}` | Get category by slug |
| `GET` | `/api/v1/schemes` | List active schemes (supports optional filter params) |
| `GET` | `/api/v1/schemes/search` | Search & filter (`q`, `category`, `state`, `ageGroup`, `incomeGroup`, `gender`, `verifiedOnly`) |
| `GET` | `/api/v1/schemes/{idOrSlug}` | Get single scheme details |
| `POST` | `/api/v1/auth/register` | Register citizen account (BCrypt + JWT) |
| `POST` | `/api/v1/auth/login` | Login and obtain JWT Bearer token |

### Authenticated User Endpoints (`Authorization: Bearer <token>`)
| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/v1/auth/me` | Get current user profile |
| `GET` | `/api/v1/saved-schemes` | List user's saved schemes |
| `POST` | `/api/v1/saved-schemes` | Save a scheme with optional notes |
| `DELETE` | `/api/v1/saved-schemes/{schemeId}` | Remove a saved scheme |

### Admin Endpoints (`ROLE_ADMIN` required)
| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/v1/admin/dashboard` | Dashboard counts & recent audit logs |
| `POST` | `/api/v1/admin/schemes` | Create scheme |
| `PUT` | `/api/v1/admin/schemes/{id}` | Update scheme |
| `PATCH` | `/api/v1/admin/schemes/{id}/verify` | Verify/unverify official scheme URL |
| `DELETE` | `/api/v1/admin/schemes/{id}` | Deactivate scheme |
| `POST` | `/api/v1/admin/categories` | Create category |
| `PUT` | `/api/v1/admin/categories/{id}` | Update category |
| `DELETE` | `/api/v1/admin/categories/{id}` | Deactivate category |
