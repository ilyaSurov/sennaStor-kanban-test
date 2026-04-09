const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'db.sqlite');
const db = new sqlite3.Database(dbPath);

db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    status TEXT NOT NULL CHECK(status IN ('todo', 'inprogress', 'done'))
  )`);
  
  // Стартовые задачи (3-5)
  const starterTasks = [
    ['Сделать дизайн', 'todo'],
    ['Настроить сервер', 'inprogress'],
    ['Протестировать API', 'inprogress'],
    ['Развернуть фронтенд', 'todo'],
    ['Документировать', 'done']
  ];
  
  const stmt = db.prepare('INSERT OR IGNORE INTO tasks (title, status) VALUES (?, ?)');
  starterTasks.forEach(task => stmt.run(task));
  stmt.finalize();
  
  console.log('Database initialized with starter tasks');
});

module.exports = db;