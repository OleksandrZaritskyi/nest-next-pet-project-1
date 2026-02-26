# Quiz Builder

A full-stack Quiz Builder application built with NestJS (backend) and Next.js (frontend), backed by PostgreSQL via Prisma.

## Prerequisites

- [Docker](https://www.docker.com/get-started) & Docker Compose v2+ — **recommended**, handles all dependencies automatically
- For local (non-Docker) development:
  - [Node.js](https://nodejs.org/) v22+
  - npm v10+
  - [PostgreSQL](https://www.postgresql.org/) 16+

---

## Development Mode (Docker) ✅ Recommended

Start all services with hot-reload and debugging support:

```bash
docker compose -f docker-compose.yml -f docker-compose.dev.yml up --build
```

| Service    | URL                          | Notes                              |
|------------|------------------------------|------------------------------------|
| Frontend   | http://localhost:3000         | Next.js dev server (Fast Refresh)  |
| Backend    | http://localhost:3001/health  | NestJS watch mode                  |
| Swagger    | http://localhost:3001/api-docs| API documentation                  |
| Debugger   | localhost:9229               | Node.js inspector (backend)        |
| PostgreSQL | localhost:5432               | Database                           |

### Seeding the database

Populate the database with 5 sample quizzes:

```bash
docker compose -f docker-compose.yml -f docker-compose.dev.yml exec backend npx tsx prisma/seed.ts
```

### Rebuild after dependency changes

If you modify `package.json` in either service, rebuild the containers:

```bash
docker compose -f docker-compose.yml -f docker-compose.dev.yml up --build
```

---

## Production Mode (Docker)

Build optimized images and run:

```bash
docker compose up --build
```

| Service    | URL                          |
|------------|------------------------------|
| Frontend   | http://localhost:3000         |
| Backend    | http://localhost:3001/health  |
| PostgreSQL | localhost:5432               |


---

## Local Development (without Docker)

> Requires Node.js v22+, npm v10+, and a running PostgreSQL 16+ instance.

### Backend
```bash
cd backend
cp .env.example .env   # adjust DATABASE_URL if needed
npm install
npm run prisma:generate
npm run prisma:migrate
npm run start:dev       # watch mode
npm run start:debug     # watch mode + debugger on port 9229
```

### Frontend
```bash
cd frontend
cp .env.example .env.local
npm install
npm run dev
```

### Seeding the database (local)
```bash
cd backend
npm run prisma:seed
```

---

## Running Tests

The backend has unit tests (Jest). There are no frontend tests at this time.

### Docker
```bash
docker compose -f docker-compose.yml -f docker-compose.dev.yml exec backend npm test
```

### Local
```bash
cd backend
npm test
```

---

## Project Structure

```
quiz-builder/
  backend/                NestJS + Prisma API (port 3001)
    Dockerfile            Production image
    Dockerfile.dev        Development image (watch + debug)
  frontend/               Next.js + Tailwind UI (port 3000)
    Dockerfile            Production image
    Dockerfile.dev        Development image (Fast Refresh)
  docker-compose.yml      Production compose
  docker-compose.dev.yml  Dev override (volumes, debug port, polling)
```