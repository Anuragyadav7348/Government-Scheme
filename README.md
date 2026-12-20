# Kamal Yojana

> **Tagline:** *Har Sarkari Suvidha, Ab Ek Hi Jagah.*

Kamal Yojana is an independent Indian public-help and government services information platform designed to help citizens discover government schemes, public services, eligibility criteria, required documents, application steps, and verified official government portals — starting with **Uttar Pradesh** and built for pan-India expansion.

> **Important Disclaimer:** Kamal Yojana is an **independent private information platform** and is **not** affiliated with, authorized by, or endorsed by the Government of India or any State Government. All external links point to verified official government portals (`.gov.in` / `.nic.in`).

---

## Project Architecture (Modular Monolith → Microservices Ready)

```
kamal-yojana/
├── frontend/                   # React 18 + Vite + Tailwind CSS + React Router + Axios
│   ├── public/                 # robots.txt, sitemap.xml, ads.txt (placeholder)
│   └── src/
│       ├── components/         # Reusable UI, Header, Footer, AdSlot, SearchBar, Cards
│       ├── context/            # LanguageContext (EN/HI), AuthContext (Phase 4)
│       ├── data/               # Verified portal & scheme datasets (backed by API in Phase 2+)
│       ├── i18n/               # Complete English & Hindi translations
│       ├── pages/              # HomePage + modular route pages
│       └── services/           # Axios API client & service adapters
├── backend/                    # Java 21 + Spring Boot 3.x Modular Architecture (Phase 2+)
│   ├── api-gateway/            # Central API Gateway (routing, JWT filter, rate limiting, CORS)
│   ├── auth-service/           # Server 1: Registration, Login, JWT, BCrypt, Roles
│   ├── yojana-service/         # Server 2: Schemes, Services, Categories, Eligibility, Admin
│   └── ai-service/             # Server 3: Kamal AI Assistant & AI Yojana Finder (Gemini API)
├── database/                   # MySQL 8 DDL, indexes, seed scripts & backup scripts (Phase 2)
├── docker/                     # Dockerfiles & docker-compose.yml (single-VPS multi-container)
├── nginx/                      # Nginx reverse proxy, SSL & security headers config
├── .github/workflows/          # GitHub Actions CI/CD pipelines
└── docs/
    ├── ARCHITECTURE.md         # Detailed system & security architecture
    └── API.md                  # REST API contract documentation
```

---

## Roadmap (Step-by-Step Delivery)

- [x] **Phase 1:** Complete Project Architecture & Responsive Bilingual Homepage (EN/HI)
- [ ] **Phase 2:** MySQL 8 Schema (15 tables) + Modular Spring Boot Backend (Yojana & Gateway)
- [ ] **Phase 3:** Government Services & Schemes Directories (Search, Filters, UP Focus)
- [ ] **Phase 4:** Authentication (JWT, BCrypt, Saved Schemes, Recent Services) & Admin Dashboard
- [ ] **Phase 5:** Gemini API Integration (AI Yojana Finder & Kamal AI Assistant)
- [ ] **Phase 6:** SEO, AdSense Readiness, Security Hardening, Docker Compose, Nginx & CI/CD

---

## Quick Start (Phase 1 — Frontend)

```bash
cd frontend
npm install
npm run dev
```
