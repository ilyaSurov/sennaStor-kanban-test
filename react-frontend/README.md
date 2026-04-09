# react-frontend

React-версия kanban-доски (копия функциональности `vue-frontend`).

## Функционал

- Просмотр задач (3 колонки: To Do / In Progress / Done)
- Создание задачи (title + status)
- Редактирование title (по blur) и смена статуса (select)
- Удаление задачи

## Стек

- React + TypeScript + Vite
- HTTP: `axios`
- Данные: REST API бекенда `backend` (Node.js + Express + SQLite)

## Требования

- Node.js: см. `backend/package.json` и `vue-frontend/package.json` (проект рассчитан на актуальные версии Node)
- Запущенный бекенд на `http://localhost:3001`

## Запуск

```bash
cd react-frontend
npm install
npm run dev
```

По умолчанию dev-сервер стартует на порту `3002` (это порт, разрешённый в CORS бекенда для React).

## Куда ходит фронтенд

- `GET http://localhost:3001/api/tasks`
- `POST http://localhost:3001/api/tasks`
- `PATCH http://localhost:3001/api/tasks/:id`
- `DELETE http://localhost:3001/api/tasks/:id`
