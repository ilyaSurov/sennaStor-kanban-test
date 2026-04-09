# vue-frontend

Vue-версия kanban-доски.

## Функционал

- Просмотр задач (3 колонки: To Do / In Progress / Done)
- Создание задачи (title + status)
- Редактирование title (по blur) и смена статуса (select)
- Удаление задачи

## Стек

- Vue 3 + TypeScript + Vite
- State: `pinia`
- HTTP: `axios`
- UI: Tailwind (через CDN) + кастомный CSS (`src/style.css`)

## Требования

- Запущенный бекенд на `http://localhost:3001`

## Запуск

```bash
cd vue-frontend
npm install
npm run dev
```

Dev-сервер работает на `http://localhost:3000`.

## Куда ходит фронтенд

- `GET http://localhost:3001/api/tasks`
- `POST http://localhost:3001/api/tasks`
- `PATCH http://localhost:3001/api/tasks/:id`
- `DELETE http://localhost:3001/api/tasks/:id`
