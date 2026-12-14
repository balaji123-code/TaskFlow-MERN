# TaskFlow – Smart Task Management System

A MERN stack task manager with account registration/login, private task CRUD, status and priority filters, search, due dates and dashboard statistics.

## Stack
- React 18 + Vite, React Router, Axios, Lucide
- Node.js + Express REST API
- MongoDB + Mongoose
- JWT authentication and bcrypt password hashing

## Architecture
React browser client → Axios REST requests → Express routes → authentication middleware → Mongoose models → MongoDB.

## Requirements
Node.js 18+, npm, and MongoDB Community Server or a MongoDB Atlas cluster.

## Setup
1. Install dependencies from the repository root:
   ```bash
   npm install
   npm run install:all
   ```
2. Copy `backend/.env.example` to `backend/.env`.
3. Set `MONGO_URI` to your local MongoDB URI or Atlas connection string.
4. Replace `JWT_SECRET` with a long random secret. Never commit `.env`.
5. Start MongoDB if using a local database.
6. Run both applications from the root:
   ```bash
   npm run dev
   ```
7. Open http://localhost:5173. The API runs on http://localhost:5000.

## API
| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/register` | Create account |
| POST | `/api/auth/login` | Sign in |
| GET | `/api/auth/me` | Current account |
| GET | `/api/tasks` | List own tasks; supports `search`, `status`, `priority` |
| GET | `/api/tasks/stats` | Dashboard counts |
| POST | `/api/tasks` | Create task |
| PUT | `/api/tasks/:id` | Update own task |
| DELETE | `/api/tasks/:id` | Delete own task |
| GET | `/api/health` | API health check |

All task endpoints require `Authorization: Bearer <JWT>`. Task queries and mutations are scoped to the authenticated user.

## Testing checklist
- Register a new account and sign in.
- Try invalid email/password and short password.
- Create, edit and delete tasks.
- Search and filter tasks by status and priority.
- Verify dashboard counts update.
- Register a second account and confirm it cannot see the first account's tasks.
- Check `/api/health`.

Run backend test command with `npm test --prefix backend` (additional automated integration tests should be added before production use).

## Code0 development record
Complete this section with 3–5 real Code0 sessions. For each, record the prompt/task, what Code0 suggested, what you independently checked, and the resulting change. Do not claim activities that were not performed.

## Screenshots / demo
Add genuine screenshots of the running app here before submission.

## Known limitations
- Access token is stored in browser localStorage; production deployments should consider secure, HttpOnly cookies and CSRF protections.
- No password reset, email verification, team sharing, pagination or deployment configuration.
- Automated integration test coverage is not yet included.
- This starter has not been independently run against your local MongoDB environment; complete the setup and testing checklist before submission.

## Security note
Set a unique, strong JWT secret and use a restricted database user for hosted MongoDB. Never publish credentials.
