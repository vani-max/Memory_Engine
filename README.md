<<<<<<< HEAD
# Memory Engine

A RAG-based personal knowledge system. Phase 1 provides account creation, JWT authentication, and a protected dashboard.

## Prerequisites

- Docker + Docker Compose
- Node.js 18+
- Python 3.11+

## Project Structure

```
memory-engine/
├── frontend/          # Next.js 14 app
├── backend/           # FastAPI app
├── docker-compose.yml # PostgreSQL + Qdrant
└── .env.example       # Environment variable reference
```

## Setup

Run these commands from the project root:

```bash
# 1. Clone the repo (if applicable)
git clone <repo-url> && cd memory-engine

# 2. Start infrastructure
docker-compose up -d

# 3. Start the backend
cd backend
pip install -r requirements.txt
alembic upgrade head
uvicorn app.main:app --reload --port 8000

# 4. Start the frontend (new terminal)
cd frontend
npm install
npm run dev

# 5. Open the app
open http://localhost:3000
```

## Services

| Service    | URL                        | Purpose              |
|------------|----------------------------|----------------------|
| Frontend   | http://localhost:3000      | Next.js web app      |
| Backend    | http://localhost:8000      | FastAPI REST API     |
| PostgreSQL | localhost:5432             | Primary database     |
| Qdrant     | http://localhost:6333      | Vector database      |

## Verify It's Working

1. **Docker**: `docker-compose ps` — both `postgres` and `qdrant` should be running.
2. **Backend health**: `curl http://localhost:8000/health` → `{"status":"ok"}`
3. **Register**: Visit http://localhost:3000/register and create an account.
4. **Login**: Sign in at http://localhost:3000/login — you should land on `/dashboard`.
5. **Dashboard**: Your email should appear, fetched from `GET /auth/me`.
6. **Logout**: Click "Log out" — token is cleared and you return to `/login`.

## API Endpoints

| Method | Path            | Description              |
|--------|-----------------|--------------------------|
| GET    | /health         | Health check             |
| POST   | /auth/register  | Create account           |
| POST   | /auth/login     | Get JWT access token     |
| GET    | /auth/me        | Get current user (auth)  |

## Environment Variables

Copy `.env.example` to configure local development. Backend vars live in `backend/.env`; frontend vars live in `frontend/.env.local`.

## Phase 2 (Coming Soon)

- Document upload and ingestion
- Vector embeddings via Qdrant
- RAG-powered search and retrieval
=======
# Memory_Engine
>>>>>>> 21d1d5c547c02a6efd63fea19d98d22557472a56
