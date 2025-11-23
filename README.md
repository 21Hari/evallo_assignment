Evallo - HRMS
Ready-to-run project (backend + frontend) matching the assignment requirements.

How to use
1. PostgreSQL recommended. Create a database and set environment variables from backend/.env.example.
2. Backend:
   cd backend
   npm install
   npm run dev
   - Server runs on PORT (default 5000). It uses Sequelize to sync models (no migrations required).
3. Frontend:
   cd frontend
   npm install
   npm run dev
   - Frontend runs on port 3000 (Vite dev server).

Notes
- This project uses Sequelize + Postgres. Set DB credentials in backend/.env
- JWT secret is in .env (change for production)
- Seed user/organisation created on first run if DB empty. Check server logs.
