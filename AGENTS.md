# HomeGet – Global Project Context

**Last Updated:** 2026-08-13  
**Status:** MVP Preparation  
**Target Region:** DACH Region (Germany, Austria, Switzerland)

---

## 1. Project Overview

### Problem
Real estate prices are rising continuously. It's becoming increasingly difficult for ordinary people to find affordable apartments or houses. Good offers are scattered across many platforms and hard to find.

### Vision
**HomeGet** aggregates real estate listings from all relevant DACH platforms in a single, intelligent application. Users see heatmaps for costs, returns, and urban development. They can search strategically by regions, categories, and investment potential – with data visualization and forecasting tools.

---

## 2. Core Features

### MVP Priority
1. **Address/Region Lookup** – Standard address search for city, region, country
2. **Heatmap Visualization** – Average rents, returns, maintenance costs, infrastructure connectivity per district/region
3. **Favorites & User Accounts** – Save favorites and personal settings (login required)
4. **Mobile-Responsive Design** – Fully responsive UI
5. **Return Calculator** – Tool for calculating investment profitability

### Advanced Features
- Categorization by user type (Family, Single, Student, Investor)
- Forecasting for investment properties (median age, industry outlook, growth forecast)
- Web scraping from multiple real estate platforms (automated data integration)
- Custom user markings of areas
- Statistics on population, infrastructure, economic growth

---

## 3. Target Real Estate Platforms (DACH)

Scrapers should aggregate data from the following platforms:

| Region | Platforms |
|--------|-----------|
| **Germany** | ImmoScout24, Immowelt, Immonet, eBay Kleinanzeigen, Immobilien.de, Wunschimmo.de |
| **Austria** | Immobilienscout24.at, willhaben.at, Immowelt.at, findmyhome.at |
| **Switzerland** | Homegate.ch, ImmoScout24.ch, Newhome.ch, Comparis.ch |

---

## 4. Architecture Principles

- **Full Scalability** – System designed for horizontal scaling
- **Load Balancing** – Automatic distribution of requests (via deployment provider)
- **Simple Deployment** – Containerized, Infrastructure-as-Code-ready
- **Single Monolith Backend** – One Go service for all business logic (optional microservices later)
- **Separate Landing Page** – `docs` app is static/marketing, `web` app is the actual application
- **No External Service Dependencies** – No Supabase, Firebase, etc. (everything self-hosted: PostgreSQL, Redis, RabbitMQ)
- **Monitoring & Alerts** – Centralized observability (Logs, Metrics, Traces)
- **Billing System** – Subscription management (Free/Premium)
- **Auth Service** – Centralized authentication via Auth0
- **Caching Strategy** – Redis for frequently accessed data (Heatmaps, Statistics)

---

## 5. Tech Stack

| Component | Technology | Notes |
|-----------|-----------|-------|
| **Frontend** | Next.js 16 + React 19 + TypeScript | Server Components, SSR for performance |
| **UI Components** | Ant Design 5.20+ | Pre-configured with `@ant-design/nextjs-registry` |
| **App Shell** | Monorepo (Turborepo) | `apps/web` (Main App), `apps/docs` (Landing Page) |
| **Backend** | Go 1.23 | Chi Router (`go-chi/chi/v5`), Clean Architecture (domain/service/handler/repository) |
| **API Gateway** | Kong | Request Routing, Rate Limiting, Auth Plugin |
| **Authentication** | Auth0 | Centralized Identity Management |
| **Database** | PostgreSQL | Primary data store (Users, Favorites, Statistics) |
| **Cache** | Redis | Session storage, Heatmap data, frequent queries |
| **Message Queue** | RabbitMQ | Async Job Processing (Scraping, Notifications) |
| **Map Rendering** | Mapbox GL JS | Heatmaps, interactive maps |
| **DevOps** | Docker, CI/CD TBD | Containerization, Deployment Pipeline |

---

## 6. Repository Structure

```
HomeGet/
├── apps/
│   ├── web/              # Main App Frontend (Next.js)
│   │   ├── app/          # App Router (pages, layouts, components)
│   │   ├── components/   # Reusable React Components
│   │   └── public/       # Static Assets
│   │
│   ├── docs/             # Landing Page / Marketing (Next.js)
│   │   └── [Static content, SEO-optimized]
│   │
│   └── backend/          # Go Monolith Backend
│       ├── cmd/
│       │   └── server/   # Main Entry Point
│       ├── internal/
│       │   ├── config/        # Configuration
│       │   ├── domain/        # Domain Models (Entities, Value Objects)
│       │   ├── handler/http/  # HTTP Handler (Route Handlers)
│       │   ├── middleware/    # HTTP Middleware (Auth, CORS, Logging)
│       │   ├── service/       # Business Logic Services
│       │   ├── repository/    # Data Access Layer (PostgreSQL)
│       │   └── platform/      # External Integrations
│       │       ├── postgres/  # PostgreSQL Client
│       │       ├── redis/     # Redis Client
│       │       └── rabbitmq/  # RabbitMQ Client
│       ├── migrations/        # Database Migrations (SQL)
│       ├── pkg/              # Public Packages (Libraries)
│       ├── go.mod
│       └── go.sum
│
├── packages/
│   ├── ui/                   # Shared React Component Library
│   │   ├── src/
│   │   │   ├── index.ts      # Exports
│   │   │   ├── registry/     # Ant Design Registry
│   │   │   ├── theme/        # Custom Theme
│   │   │   └── *.tsx         # Shared Components (Button, Card, etc.)
│   │   └── package.json
│   │
│   ├── eslint-config/        # Shared ESLint Config
│   └── typescript-config/    # Shared TypeScript Config
│
├── turbo.json                # Turborepo Config
├── package.json              # Root Workspace
├── AGENTS.md                 # This file (Project Context)
├── README.md                 # Project Overview
└── .opencode/                # OpenCode Configuration (optional)
```

### App Interaction

1. **Landing Page** (`docs`) – Static, SEO-optimized, explains HomeGet, call-to-action
2. **Web App** (`web`) – The actual application with heatmaps, search function, user accounts
3. **Backend** (`backend`) – RESTful API (Chi Router), communicates with PostgreSQL, Redis, RabbitMQ
4. **Shared UI** (`@repo/ui`) – Components in Ant Design, used by `web` and optionally `docs`

---

## 7. Design Guidelines

### UI Kit & Pattern
- **Component Library:** Ant Design 5.20+ (already installed, `@ant-design/nextjs-registry` configured)
- **Layout:** Left-Right Layout (Sidebar + Main Content)
  - Left side: Filters (Region, Type, Price, etc.)
  - Right side: Heatmap + Results
- **Navigation:** Top Navigation Bar (Logo, Search, User Menu, Settings)
- **Map Rendering:** Mapbox GL JS for interactive, dynamic heatmaps

### Figma Design
See: [HomeGet App Design](https://www.figma.com/design/WzVEMJhAD0F46kjEjD5HSf/HomeGet-App-Design?node-id=24-521&p=f&t=TpDjdhTect0C16oF-0)

Elements:
1. Heatmaps (Costs, Returns)
2. Search Bar (Region, City, Country)
3. User Profile + Settings
4. Sidebar with advanced filters
5. Custom Markings
6. Favorites List
7. Statistics & Forecasting
8. Login Page

---

## 8. Workflow for Agents

### Backend Development (Go)

**File Paths:**
- Handler: `apps/backend/internal/handler/http/*.go`
- Business Logic: `apps/backend/internal/service/*.go`
- Data Models: `apps/backend/internal/domain/*.go`
- Data Access: `apps/backend/internal/repository/*.go`
- Integrations: `apps/backend/internal/platform/{postgres,redis,rabbitmq}/*.go`

**Commands:**
```bash
# Start development
turbo dev --filter=backend

# Build
turbo build --filter=backend

# Linting
turbo lint --filter=backend

# Tests (if available)
turbo test --filter=backend
```

**Go Conventions:**
- Clean Architecture: Domain → Service → Handler
- Dependency Injection via Constructor
- Error Handling: Wrapping with context
- Middleware for Auth, Logging, CORS

### Frontend Development (React/Next.js)

**File Paths:**
- Pages/Routes: `apps/web/app/[route]/page.tsx`
- Layout: `apps/web/app/layout.tsx`
- Components: `apps/web/components/**/*.tsx`
- Shared UI: `packages/ui/src/**.tsx`

**Commands:**
```bash
# Start development (runs on :3000)
turbo dev --filter=web

# Build
turbo build --filter=web

# Linting
turbo lint --filter=web

# Type Check
turbo check-types --filter=web
```

**React Conventions:**
- Server Components as default
- Client Components only when necessary (with `"use client"`)
- Components in `@repo/ui` for sharing
- TypeScript strict mode

### Database & Migrations

**File Paths:**
- Migrations: `apps/backend/migrations/*.sql`

**Convention:**
- Versioning: `001_create_users_table.sql`, `002_add_index_on_email.sql`
- Use PostgreSQL standard SQL

### Web Scraper (Future)

**Expected Structure (placeholder):**
```
apps/backend/internal/service/scraper/*.go
```
- One Scraper Service per platform
- Data in RabbitMQ Queue (Async Processing)
- Results persisted in PostgreSQL

---

## 9. Development Roadmap

### ✅ Phase: Setup & Foundation (Completed)
- Monorepo initialized with Turborepo
- Next.js Frontend (web, docs)
- Go Backend scaffolded
- Ant Design integrated
- Shared Config (ESLint, TypeScript)

### 🚀 Phase: MVP
- [ ] Backend API base structure (Users, Listings, Favorites)
- [ ] Auth integration (Auth0)
- [ ] Database Schema (PostgreSQL Migrations)
- [ ] Frontend: Login/Registration
- [ ] Frontend: Search Interface + Region Lookup
- [ ] Frontend: Favorites Page
- [ ] Initial manual data entry/Dummy data for heatmap prototype

### Phase: Beta
- [ ] Web scraper for 2–3 platforms
- [ ] Heatmap rendering (Mapbox GL JS) testing
- [ ] Return calculator functional
- [ ] Testing with groups
- [ ] Security audit (OWASP Top 10)
- [ ] Load testing (RabbitMQ, Caching strategy)
- [ ] Social media marketing setup (Instagram, TikTok, LinkedIn)

### Phase: Pre-Alpha
- [ ] All scrapers live (complete DACH coverage)
- [ ] Issue audit & bug fixes
- [ ] Subscription model implementation (Free/Premium Tier)
- [ ] Business calculations (ongoing costs, revenue)
- [ ] Potential name change & VC pitch preparation

### Phase: Alpha
- [ ] Web version launch (public)
- **No desktop or mobile native apps** in this phase
- Responsive web app for mobile browsers

---

## 10. Conventions for Agents

### Commit Messages
- German or English, consistent within the project
- Format: `[Area] Short description` (e.g., `[Backend] Auth0 Integration`)

### Code Review
- TypeScript strict mode
- Go: `gofmt`, Linting with `golangci-lint` (if available)
- Frontend: ESLint, Prettier

### Secrets & Environment
- `.env*` files in `.gitignore`
- Auth0 Credentials: Environment Variables
- Database Connection Strings: Environment Variables
- See `turbo.json` – `.env*` in Input Config

### Testing
- Target: 80%+ coverage for business logic
- Unit Tests in Go: Subtests, Table-Driven Tests
- E2E Tests in Frontend: Playwright (possibly later)

---

## 11. Onboarding Notes for New Agents

1. **Read this file first** – Understanding the overall architecture
2. **Explore repo structure** – Understand `apps/`, `packages/`, `turbo.json`
3. **Choose specific area** – Frontend, Backend, or DevOps
4. **Read existing code** – Learn team style & conventions
5. **Start with `turbo dev`** – Test the entire project locally
6. **Ask questions** – Better to ask than to assume wrong

---

**Last Updated:** 2026-08-13  
**Responsibility:** Project Lead (Johannes)
