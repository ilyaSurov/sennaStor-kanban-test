Backend API для Kanban-доски
Простой REST API на Node.js + Express + SQLite для управления задачами. Полная CRUD функциональность с персистентным хранением данных.

Быстрый старт
bash
cd backend
npm install
npm start
Сервер запустится на http://localhost:3001

API Эндпоинты
Method	Endpoint	Описание	Body	Response
GET	/health	Проверка работоспособности	-	{"status":"OK"}
GET	/api/tasks	Получить все задачи	-	[{id, title, status}, ...]
POST	/api/tasks	Создать задачу	{"title": "Задача", "status": "todo"}	201 {"id": 6, title, status}
PATCH	/api/tasks/:id	Обновить задачу	{"status": "done"}	200 {"id": 1, title, status}
DELETE	/api/tasks/:id	Удалить задачу	-	200 {"message": "Task deleted"}

Стартовые данные (5 задач)
text
1. "Сделать дизайн" - todo
2. "Настроить сервер" - inprogress  
3. "Протестировать API" - inprogress
4. "Развернуть фронтенд" - todo
5. "Документировать" - done

Стек технологий
text
Node.js 24+ | Express 4.19 | SQLite3
helmet (безопасность)
cors (CORS для фронтов: 3000, 3002)
rate-limit (100 req/15min)
nodemon (hot reload)

NPM скрипты
json
"scripts": {
  "dev": "nodemon server.js",     
  "start": "node server.js"       
}


Особенности реализации
Валидация: status только todo|inprogress|done

Автоинкремент ID через SQLite

Обработка ошибок: 400/404/500

CORS: разрешен доступ с фронтов (Vue:3000, React:3002)

Защита: helmet + rate limiting

Персистентность: данные сохраняются в db.sqlite

Статусы задач
text
todo - To Do
inprogress - In Progress  
done - Done