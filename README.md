# Budgetting App

A mobile-first personal budgeting Progressive Web App. It has a React/Vite frontend, a FastAPI backend, JWT authentication, SQLAlchemy models, category-based transaction tracking, dashboard charts, CSV export, service worker caching, and IndexedDB snapshots for offline read access.

## What To Install On Arch Linux

Install the base tools:

```bash
sudo pacman -Syu
sudo pacman -S nodejs npm python python-pip python-virtualenv docker docker-compose
```

Enable Docker if you want to run Postgres and the backend through Compose:

```bash
sudo systemctl enable --now docker
sudo usermod -aG docker "$USER"
```

Log out and back in after adding yourself to the `docker` group.

This project uses `psycopg` v3 for PostgreSQL. The default non-Docker backend path uses SQLite, so you do not need local PostgreSQL libraries just to try the app.

## Run With Docker Backend And Local Frontend

Start the backend and Postgres:

```bash
docker compose up --build
```

In a second terminal, install and run the frontend:

```bash
cd frontend
npm install
npm run dev
```

Open:

```text
http://localhost:5173
```

The API will be available at:

```text
http://localhost:8000
```

FastAPI docs:

```text
http://localhost:8000/docs
```

Quick backend checks:

```bash
curl http://localhost:8000/health
curl -X POST http://localhost:8000/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

The register command should return an `access_token`. If it does, the backend auth path is working.

## Run Backend Without Docker

This uses SQLite by default.

```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
uvicorn app.main:app --reload --port 8000
```

If you already created a virtual environment before a dependency change, rerun:

```bash
cd backend
source .venv/bin/activate
pip install -r requirements.txt
```

If you already built the Docker image before a dependency change, rebuild it:

```bash
docker compose up --build
```

Then run the frontend:

```bash
cd frontend
npm install
npm run dev
```

## Environment Files

Backend:

```bash
cp backend/.env.example backend/.env
```

Frontend:

```bash
cp frontend/.env.example frontend/.env
```

For local Vite proxy mode, leave `VITE_API_BASE_URL` empty. For a deployed frontend, set it to the deployed backend URL, for example:

```text
VITE_API_BASE_URL=https://your-api.railway.app
```

## Current Features

- Register and login with email and password
- JWT bearer auth stored in browser localStorage
- Default categories created on signup
- Add, edit, delete transactions
- Add custom categories
- Filter the dashboard by month
- Summary cards for balance, income, and expenses
- Recharts bar and pie charts
- CSV export for the visible transaction list
- PWA manifest and service worker app shell cache
- IndexedDB cached snapshots for offline read access

## Project Layout

```text
frontend/   React, Vite, Tailwind, Zustand, Recharts, PWA assets
backend/    FastAPI, SQLAlchemy, JWT auth, Alembic setup
```

## Useful Commands

Frontend:

```bash
cd frontend
npm run dev
npm run build
npm run lint
```

Backend:

```bash
cd backend
source .venv/bin/activate
uvicorn app.main:app --reload
python -m compileall app
alembic upgrade head
```

Docker:

```bash
docker compose up --build
docker compose down
```

## Free Hosting

The simplest free-ish setup is:

- Frontend: Vercel free tier
- Backend: Render free web service, or Railway if you have free credits available
- Database: Neon free Postgres, Supabase free Postgres, or Render Postgres if your account has a free database option

### 1. Put The Code On GitHub

Create a GitHub repo and push this project.

### 2. Host The Database

Create a free Postgres database on Neon or Supabase. Copy the connection string. It should look roughly like:

```text
postgresql://user:password@host/dbname?sslmode=require
```

For this app, use SQLAlchemy's psycopg driver prefix:

```text
postgresql+psycopg://user:password@host/dbname?sslmode=require
```

### 3. Host The Backend

On Render:

- Create a new Web Service from the GitHub repo.
- Root directory: `backend`
- Runtime: Python
- Build command: `pip install -r requirements.txt`
- Start command: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`

Set these environment variables:

```text
DATABASE_URL=postgresql+psycopg://user:password@host/dbname?sslmode=require
SECRET_KEY=use-a-long-random-secret
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=1440
CORS_ORIGINS=https://your-vercel-app.vercel.app
```

After deploy, open:

```text
https://your-backend-host/health
```

### 4. Host The Frontend

On Vercel:

- Import the GitHub repo.
- Framework preset: Vite
- Root directory: `frontend`
- Build command: `npm run build`
- Output directory: `dist`

Set:

```text
VITE_API_BASE_URL=https://your-backend-host
```

Redeploy the frontend after setting the backend URL.

### Free Tier Caveats

Free backend services may sleep after inactivity, so the first request can be slow. Free Postgres plans also have storage and usage limits. For a personal budget app, that is usually fine while you are testing v1.

## Notes

The backend creates tables automatically at startup for a smooth first run. Alembic also includes an initial migration; use `alembic upgrade head` when you want migration-managed database setup.
