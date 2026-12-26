![Interface preview](docs/screenshot.svg)

# Habit Tracker

**English** | [Русский](#русский)

Full-stack habit tracker built with **Node.js + Express + MongoDB** on the backend and **React + Vite** on the frontend.

- **Live Demo:** https://habit-tracker-gtwy.netlify.app
- **API:** https://habit-tracker-f2j2.onrender.com

## Features
- JWT authentication (register / login / protected dashboard)
- Habit CRUD with daily/weekly frequency and categories
- One-click check-ins, category filtering, inline editing, and 30-day progress/streak stats
- Category CRUD with automatic cleanup on deletion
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
├─ docs/                    # Assets & screenshots
└─ netlify.toml             # SPA redirect rules for Netlify
```

## Deployment (Netlify + Render)
- **Frontend (Netlify):** base `habit-tracker-frontend`, build `npm run build`, publish `habit-tracker-frontend/dist`. Set `VITE_API_URL=https://<render-app>.onrender.com/api`.
- **Backend (Render):** Node service (`root: habit-tracker-backend`, `engines.node >= 20.19.0`). Set `MONGO_URI=<Atlas URI>`, `JWT_SECRET=<secret>`, `FRONTEND_URL=https://<netlify-site>.netlify.app`. `PORT` is provided automatically by Render.

## License
MIT © [alevoldon](https://github.com/ALEVOLDON)

---

## Русский

[English](#habit-tracker) | **Русский**

Full-stack трекер привычек: **Node.js + Express + MongoDB** на бэкенде и **React + Vite** на фронтенде.

- **Демо:** https://habit-tracker-gtwy.netlify.app
- **API:** https://habit-tracker-f2j2.onrender.com

### Возможности
- Регистрация и вход по JWT (защищённый дашборд)
- CRUD привычек с частотой (`daily` / `weekly`) и категориями
- Отметка выполнения в один клик, фильтрация, inline-редактирование и статистика за 30 дней (прогресс и стрик)
- CRUD категорий с автоматическим откреплением при удалении
- Двуязычный интерфейс (**English** по умолчанию, **Русский** через переключатель `EN / RU`)
- Полноценная адаптивная вёрстка для десктопа и мобильных устройств

### Навигация
- `/` — публичный лендинг с живым превью и шагами
- `/login`, `/register` — формы авторизации
- `/app` — дашборд (защищённая зона)

### Быстрый старт (локально)
1. Клонировать репозиторий:
```bash
git clone https://github.com/ALEVOLDON/habit-tracker.git
cd habit-tracker
```
2. Запустить бэкенд (нужен `Node.js >= 20.19.0`):
```bash
cd habit-tracker-backend
npm install
cp .env.example .env   # заполните MONGO_URI, JWT_SECRET, при необходимости FRONTEND_URL
npm run dev
```
3. Запустить фронтенд (в новом терминале):
```bash
cd habit-tracker-frontend
npm install
cp .env.example .env   # для локалки оставьте VITE_API_URL=http://localhost:5000/api
npm run dev
```
4. Открыть http://localhost:5173

### Переменные окружения

#### Бэкенд (`habit-tracker-backend/.env`)
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/habittracker   # или ваш MongoDB Atlas URI
JWT_SECRET=your_jwt_secret
FRONTEND_URL=http://localhost:5173                 # прод: https://your-frontend.netlify.app
```

#### Фронтенд (`habit-tracker-frontend/.env`)
```env
VITE_API_URL=http://localhost:5000/api             # прод: https://your-backend.onrender.com/api
```

### Скрипты

#### Бэкенд (`habit-tracker-backend`)
- `npm start` — запуск продакшн-сервера (`node app.js`)
- `npm run dev` — dev-сервер (`nodemon`)
- `npm test` — интеграционные тесты Jest + `mongodb-memory-server`

#### Фронтенд (`habit-tracker-frontend`)
- `npm run dev` — Vite dev-сервер
- `npm run build` — продакшн-сборка
- `npm run lint` — проверка ESLint
- `npx vitest run` — модульные тесты Vitest + React Testing Library

### API
| Метод | Эндпоинт | Описание |
| ----- | -------- | -------- |
| POST | `/api/auth/register` | Регистрация пользователя |
| POST | `/api/auth/login` | Вход и получение JWT |
| GET | `/api/habits` | Список привычек (фильтры, сортировка, пагинация) |
| GET | `/api/habits/stats` | Сводная статистика за период |
| POST | `/api/habits` | Создать привычку |
| PATCH | `/api/habits/:id` | Обновить привычку |
| PATCH | `/api/habits/:id/check` | Отметить выполнение за сегодня |
| POST | `/api/habits/:id/progress` | Добавить дату выполнения |
| DELETE | `/api/habits/:id/progress/:date` | Удалить дату выполнения |
| DELETE | `/api/habits/:id` | Удалить привычку |
| GET | `/api/categories` | Список категорий |
| POST | `/api/categories` | Создать категорию |
| PATCH | `/api/categories/:id` | Обновить категорию |
| DELETE | `/api/categories/:id` | Удалить категорию (снимает привязку у привычек) |

### Деплой (Netlify + Render)
- **Frontend (Netlify):** base `habit-tracker-frontend`, build `npm run build`, publish `habit-tracker-frontend/dist`. Env: `VITE_API_URL=https://<render-app>.onrender.com/api`.
- **Backend (Render):** Node-сервис (`root: habit-tracker-backend`, `engines.node >= 20.19.0`). Env: `MONGO_URI=<Atlas URI>`, `JWT_SECRET=<секрет>`, `FRONTEND_URL=https://<netlify-site>.netlify.app`. `PORT` прокидывает Render.

### Лицензия
MIT © [alevoldon](https://github.com/ALEVOLDON)
