<p align="right">
  <a href="README.md">English</a> | <b>Русский</b>
</p>

# Habit Tracker

![Превью Habit Tracker](docs/preview-ru.png)

Full-stack трекер привычек: **Node.js + Express + MongoDB** на бэкенде и **React + Vite** на фронтенде.

- **Демо:** https://habit-tracker-gtwy.netlify.app
- **API:** https://habit-tracker-f2j2.onrender.com
- **Последний релиз:** [v1.0.0](https://github.com/ALEVOLDON/habit-tracker/releases/tag/v1.0.0)

## Возможности
- Регистрация и вход по JWT (защищённый дашборд)
- CRUD привычек с частотой (`daily` / `weekly`) и категориями
- Отметка выполнения в один клик, фильтрация, inline-редактирование и статистика за 30 дней (прогресс и стрик)
- CRUD категорий с автоматическим откреплением при удалении
- Двуязычный интерфейс (**English** по умолчанию, **Русский** через переключатель `EN / RU`)
- Полноценная адаптивная вёрстка для десктопа и мобильных устройств

## Навигация
- `/` — публичный лендинг с живым превью и шагами
- `/login`, `/register` — формы авторизации
- `/app` — дашборд (защищённая зона)

## Быстрый старт (локально)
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

## Переменные окружения

### Бэкенд (`habit-tracker-backend/.env`)
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/habittracker   # или ваш MongoDB Atlas URI
JWT_SECRET=your_jwt_secret
FRONTEND_URL=http://localhost:5173                 # прод: https://your-frontend.netlify.app
```

### Фронтенд (`habit-tracker-frontend/.env`)
```env
VITE_API_URL=http://localhost:5000/api             # прод: https://your-backend.onrender.com/api
```

## Скрипты

### Бэкенд (`habit-tracker-backend`)
- `npm start` — запуск продакшн-сервера (`node app.js`)
- `npm run dev` — dev-сервер (`nodemon`)
- `npm test` — интеграционные тесты Jest + `mongodb-memory-server`

### Фронтенд (`habit-tracker-frontend`)
- `npm run dev` — Vite dev-сервер
- `npm run build` — продакшн-сборка
- `npm run lint` — проверка ESLint
- `npx vitest run` — модульные тесты Vitest + React Testing Library

## API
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

## Структура проекта
```text
habit-tracker/
├─ habit-tracker-backend/   # Express + MongoDB REST API
├─ habit-tracker-frontend/  # React + Vite SPA (EN/RU, адаптивная вёрстка)
├─ docs/                    # Скриншоты интерфейса
├─ README.md                # Документация на английском (основная)
├─ README.ru.md             # Документация на русском
└─ netlify.toml             # Правила SPA-редиректов для Netlify
```

## Деплой (Netlify + Render)
- **Frontend (Netlify):** base `habit-tracker-frontend`, build `npm run build`, publish `habit-tracker-frontend/dist`. Env: `VITE_API_URL=https://<render-app>.onrender.com/api`.
- **Backend (Render):** Node-сервис (`root: habit-tracker-backend`, `engines.node >= 20.19.0`). Env: `MONGO_URI=<Atlas URI>`, `JWT_SECRET=<секрет>`, `FRONTEND_URL=https://<netlify-site>.netlify.app`. `PORT` прокидывает Render.

## Лицензия
MIT © [alevoldon](https://github.com/ALEVOLDON)
