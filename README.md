# Task Management Web App (Portfolio MVP)

Clean full-stack task management app with:

- Frontend: React + Vite + TypeScript + Tailwind CSS
- Backend: Node.js + Express + TypeScript
- Database: PostgreSQL
- Auth: JWT

## Live Demo

- Frontend: https://taskmgt-webapp.vercel.app
- Backend API Health: https://taskmgt-backend.onrender.com/api/health
- Backend API Base URL: https://taskmgt-backend.onrender.com/api

## Product Demo (GIF)

![Task Management Flow](docs/assets/taskmgt-flow.gif)

## Screenshots

### Auth Screen

![Login Screen](docs/assets/01-login-screen.png)

### Empty Dashboard

![Dashboard Empty](docs/assets/02-dashboard-empty.png)

### Task Created

![Dashboard With Task](docs/assets/03-dashboard-with-task.png)

### Completed Filter

![Completed Filter](docs/assets/04-filter-completed.png)

## 1) Folder Structure

```text
taskmgt_webapp/
  backend/
    sql/
      schema.sql
    src/
      config/
      middleware/
      modules/
        auth/
        tasks/
      types/
      utils/
      app.ts
      server.ts
    .env.example
    package.json
  frontend/
    src/
      api/
      components/
      config/
      context/
      hooks/
      pages/
      services/
      types/
      utils/
      App.tsx
      main.tsx
      index.css
    .env.example
    package.json
  .gitignore
```

## 2) Backend Setup

1. Copy env file:
   - `backend/.env.example` -> `backend/.env`
2. Create PostgreSQL database (example: `taskmgt`).
3. Run schema:
   - execute `backend/sql/schema.sql` in your database.
4. Install and run backend:
   - `cd backend`
   - `npm install`
   - `npm run dev`

Backend runs at `http://localhost:5000` by default.

### Main API Endpoints

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/tasks?status=all|completed|pending` (auth required)
- `POST /api/tasks` (auth required)
- `PUT /api/tasks/:taskId` (auth required)
- `DELETE /api/tasks/:taskId` (auth required)

## 3) Frontend Setup

1. Copy env file:
   - `frontend/.env.example` -> `frontend/.env`
2. Install and run frontend:
   - `cd frontend`
   - `npm install`
   - `npm run dev`

Frontend runs at `http://localhost:5173` by default.

## 4) Key Design Decisions

- Modular backend architecture:
  - routes -> controllers -> services, with shared middleware and utilities.
- JWT auth:
  - token is required for all task endpoints.
- User isolation:
  - every task query/update/delete is scoped by `user_id`.
- Filter support:
  - backend supports `status=all|completed|pending`.
- Frontend state:
  - auth state is managed in `AuthContext`, tasks in dashboard page state.
- Error handling:
  - centralized backend error middleware + simple frontend API error messages.

## 5) Build Validation

- Backend: `npm run build` (TypeScript compile)
- Frontend: `npm run build` (TypeScript compile + Vite build)

## Demo Seed (Optional but Recommended)

To quickly provide a ready-to-test demo account and starter tasks:

1. Configure `backend/.env` with your target `DATABASE_URL`
2. Run:
   - `cd backend`
   - `npm run seed`

Default demo credentials (customizable via env):

- Email: `demo@taskmgt.app`
- Password: `demo123456`
