# Project: Budget App - Full Stack PWA

I am building a personal budgeting web app as a Progressive Web App (PWA) that works on mobile browsers. The goal is a clean, fast, offline-capable app for tracking income and expenses, visualizing spending, and managing budgets by category.

## Tech Stack

- Frontend: React (Vite), Tailwind CSS, Zustand for state management, Recharts for data visualization, configured as a PWA with a web app manifest and service worker for offline support
- Backend: FastAPI (Python), JWT-based authentication, SQLAlchemy ORM, Alembic for database migrations
- Database: SQLite in development, PostgreSQL in production
- Offline storage: IndexedDB for client-side caching
- Deployment: Frontend on Vercel, backend on Railway, CI/CD via GitHub Actions
- Monorepo structure with `frontend/` and `backend/` as sibling directories

## Project Structure

```text
budgetting-app/
├── frontend/
│   ├── public/manifest.json
│   ├── src/
│   │   ├── components/       # Reusable UI components
│   │   ├── pages/            # Route-level page components
│   │   ├── store/            # Zustand stores
│   │   ├── hooks/            # Custom React hooks
│   │   ├── lib/              # API client, helpers
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── package.json
├── backend/
│   ├── app/
│   │   ├── routers/          # FastAPI route handlers (auth, transactions, categories)
│   │   ├── models/           # SQLAlchemy ORM models (User, Transaction, Category)
│   │   ├── schemas/          # Pydantic request/response schemas
│   │   ├── db/               # Database engine and session setup
│   │   ├── main.py           # FastAPI app entry point
│   │   ├── config.py         # Settings via pydantic-settings
│   │   └── auth.py           # JWT creation and verification
│   ├── alembic/              # Migration scripts
│   ├── alembic.ini
│   └── requirements.txt
├── .github/workflows/ci.yml
├── docker-compose.yml        # Local dev: spins up backend + db
└── .gitignore
```

## Core Features

- User registration and login with JWT access tokens stored in httpOnly cookies or localStorage
- Add, edit, delete transactions (income or expense) with amount, date, category, and optional note
- Category management (default categories like Food, Transport, Rent; user can add custom ones)
- Dashboard showing: total balance, monthly income vs expenses, spending breakdown by category (pie/bar chart), recent transactions list
- Monthly view to filter transactions by month
- CSV export of transactions
- PWA: installable on mobile home screen, basic offline read access via service worker caching

## API Design

- `POST /auth/register` - create account
- `POST /auth/login` - returns JWT
- `GET /transactions` - list with optional filters (month, category)
- `POST /transactions` - create
- `PUT /transactions/{id}` - update
- `DELETE /transactions/{id}` - delete
- `GET /categories` - list user's categories
- `POST /categories` - create custom category
- `GET /summary` - monthly aggregates for dashboard

## Database Models

- `User` - id, email, hashed_password, created_at
- `Category` - id, user_id (FK), name, color, icon, is_default
- `Transaction` - id, user_id (FK), category_id (FK), amount, type (income/expense), date, note, created_at

## Environment Variables

- Backend: `DATABASE_URL`, `SECRET_KEY`, `ALGORITHM`, `ACCESS_TOKEN_EXPIRE_MINUTES`
- Frontend: `VITE_API_BASE_URL`

## Development Setup

`docker-compose up` starts the FastAPI backend on port 8000 and a local Postgres instance. Frontend runs separately with `npm run dev` on port 5173 with a Vite proxy to the backend.

## Constraints And Preferences

- Mobile-first UI - all layouts must work well on a 390px viewport
- No third-party auth (no OAuth for now, simple email+password)
- Keep it simple - no multi-user household sharing, no bank sync, no recurring transaction automation in v1
- Code style: Python with type hints throughout, React functional components with hooks only, no class components
