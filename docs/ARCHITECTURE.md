# Kamal Yojana — System Architecture

## 1. High-Level Topology

```
                       +-------------------------+
                       |   Browser / Mobile UI   |
                       | React + Tailwind (SPA)  |
                       +------------+------------+
                                    | HTTPS (443)
                       +------------v------------+
                       |   Nginx Reverse Proxy   |
                       | SSL, Gzip, Static Cache |
                       +------------+------------+
                                    | /api/*
                       +------------v------------+
                       |   Central API Gateway   |
                       | JWT Validation, Rate    |
                       | Limiting, CORS, Audit   |
                       +--+---------+---------+--+
                          |         |         |
         +----------------+    +----+----+    +----------------+
         |                     |         |                     |
+--------v--------+   +--------v---+   +-v-----------------+   |
|  Auth Service   |   |  Yojana    |   |    AI Service     |   |
|  (Server 1)     |   |  Service   |   |    (Server 3)     |   |
|  - Register     |   |  (Server 2)|   |  - Gemini API     |   |
|  - Login / JWT  |   |  - Schemes |   |  - Yojana Finder  |   |
|  - RBAC / Users |   |  - Services|   |  - Kamal Chatbot  |   |
+--------+--------+   +-----+------+   +---------+---------+   |
         |                  |                    |             |
         +------------------+--------------------+             |
                            |                                  |
                   +--------v--------+                         |
                   |     MySQL 8     |                         |
                   | 15 Core Tables  |                         |
                   +-----------------+                         |
```

## 2. Deployment Strategy (Cost-Effective Single VPS → Microservices)

- **Stage 1 (Launch):** All backend modules run as lightweight Spring Boot services behind Nginx & the API Gateway inside Docker Compose on a single Linux VPS with MySQL 8.
- **Stage 2 (Scale):** Each service (`auth-service`, `yojana-service`, `ai-service`, `api-gateway`) is already packaged with independent Spring profiles, DTO boundaries, and REST contracts so it can scale horizontally or move to dedicated nodes without rewriting business logic.

## 3. Security & Privacy Principles

1. **Zero Sensitive Government IDs:** Never collect Aadhaar numbers, PAN numbers, bank account numbers, or government portal credentials.
2. **Server-Side Secrets:** Gemini API keys, JWT signing secrets, and MySQL credentials live exclusively in environment variables on the backend.
3. **Verified Official URLs Only:** `official_links` are admin-verified and tagged with `last_verified_at` and `source_authority`.
4. **Non-Government Identity:** Clear independent disclaimer in footer, About Us, and Disclaimer pages; zero government emblems.
5. **AdSense Compliance:** Disabled by default (`VITE_ADSENSE_ENABLED=false`), no ads adjacent to CTAs, `ads.txt` ready, full Privacy/Cookie/Disclaimer pages.

## 4. Database Blueprint (15 Tables — Implemented in Phase 2)

1. `users`
2. `roles`
3. `schemes`
4. `categories`
5. `government_services`
6. `official_links`
7. `eligibility_rules`
8. `required_documents`
9. `saved_schemes`
10. `announcements`
11. `advertisements`
12. `feedback`
13. `faq`
14. `admin_users`
15. `audit_logs`
