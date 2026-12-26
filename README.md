<p align="right">
  <b>English</b> | <a href="README.ru.md">Русский</a>
</p>

# Habit Tracker

![Habit Tracker Preview](docs/preview-en.png)

Full-stack habit tracker built with **Node.js + Express + MongoDB** on the backend and **React + Vite** on the frontend.

- **Live Demo:** https://habit-tracker-gtwy.netlify.app
- **API:** https://habit-tracker-f2j2.onrender.com
- **Latest Release:** [v1.0.0](https://github.com/ALEVOLDON/habit-tracker/releases/tag/v1.0.0)

## Features
- JWT authentication (register / login / protected dashboard)
- Habit CRUD with daily/weekly frequency and categories
- One-click check-ins, category filtering, inline editing, and 30-day progress/streak stats
- Category CRUD with automatic unlinking on deletion
- Bilingual UI (**English** default, **Russian** switchable via `EN / RU` toggle)
- Fully responsive layout for desktop and mobile devices

## Navigation
- `/` — public landing page with live preview and steps
- `/login`, `/register` — authentication pages
- `/app` — protected dashboard

## Quick Start (Local)
1. Clone the repository:
```bash
git clone https://github.com/ALEVOLDON/habit-tracker.git
cd habit-tracker
```
2. Start the backend (`Node.js >= 20.19.0` required):
```bash
cd habit-tracker-backend
npm install
cp .env.example .env   # fill in MONGO_URI, JWT_SECRET, and optionally FRONTEND_URL
npm run dev
```
3. Start the frontend (in a new terminal):
```bash
cd habit-tracker-frontend
npm install
cp .env.example .env   # keep VITE_API_URL=http://localhost:5000/api for local dev
npm run dev
```
4. Open http://localhost:5173

## Environment Variables

### Backend (`habit-tracker-backend/.env`)
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/habittracker   # or your MongoDB Atlas URI
JWT_SECRET=your_jwt_secret
FRONTEND_URL=http://localhost:5173                 # prod: https://your-frontend.netlify.app
```

### Frontend (`habit-tracker-frontend/.env`)
```env
VITE_API_URL=http://localhost:5000/api             # prod: https://your-backend.onrender.com/api
```

## Scripts

### Backend (`habit-tracker-backend`)
- `npm start` — run production server (`node app.js`)
- `npm run dev` — development server with `nodemon`
- `npm test` — Jest + `mongodb-memory-server` integration tests

### Frontend (`habit-tracker-frontend`)
- `npm run dev` — Vite dev server
- `npm run build` — production build
- `npm run lint` — ESLint check
- `npx vitest run` — Vitest + React Testing Library unit tests

## API Reference
| Method | Endpoint | Description |
| ------ | -------- | ----------- |
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Log in and receive a JWT |
| GET | `/api/habits` | List habits (supports filters, sorting, pagination) |
| GET | `/api/habits/stats` | Aggregated statistics for a date range |
| POST | `/api/habits` | Create a habit |
| PATCH | `/api/habits/:id` | Update a habit |
| PATCH | `/api/habits/:id/check` | Mark a habit completed for today |
| POST | `/api/habits/:id/progress` | Add a completion date |
| DELETE | `/api/habits/:id/progress/:date` | Remove a completion date |
| DELETE | `/api/habits/:id` | Delete a habit |
| GET | `/api/categories` | List categories |
| POST | `/api/categories` | Create a category |
| PATCH | `/api/categories/:id` | Update a category |
| DELETE | `/api/categories/:id` | Delete a category (unlinks from habits) |

## Project Structure
```text
habit-tracker/
├─ habit-tracker-backend/   # Express + MongoDB REST API
├─ habit-tracker-frontend/  # React + Vite SPA (EN/RU, responsive)
├─ docs/                    # Preview screenshots
├─ README.md                # English documentation (primary)
├─ README.ru.md             # Russian documentation
└─ netlify.toml             # SPA redirect rules for Netlify
```

## Deployment (Netlify + Render)
- **Frontend (Netlify):** base `habit-tracker-frontend`, build `npm run build`, publish `habit-tracker-frontend/dist`. Set `VITE_API_URL=https://<render-app>.onrender.com/api`.
- **Backend (Render):** Node service (`root: habit-tracker-backend`, `engines.node >= 20.19.0`). Set `MONGO_URI=<Atlas URI>`, `JWT_SECRET=<secret>`, `FRONTEND_URL=https://<netlify-site>.netlify.app`. `PORT` is provided automatically by Render.

## License
MIT © [alevoldon](https://github.com/ALEVOLDON)
