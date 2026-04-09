const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'db.sqlite');
const db = new sqlite3.Database(dbPath);

db.serialize(() => {
  // Создание таблицы
  db.run(`CREATE TABLE IF NOT EXISTS tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    status TEXT NOT NULL CHECK(status IN ('todo', 'inprogress', 'done'))
  )`);
  
  // Проверяем наличие стартовых задач
  db.get("SELECT COUNT(*) as count FROM tasks WHERE title IN ('Сделать дизайн', 'Настроить сервер', 'Протестировать API', 'Развернуть фронтенд', 'Документировать')", (err, row) => {
    if (err) {
      console.error('DB check error:', err);
      return;
    }
    
    if (row.count === 0) {
      // Добавляем только если нет стартовых задач
      const starterTasks = [
        ['Сделать дизайн', 'todo'],
        ['Настроить сервер', 'inprogress'],
        ['Протестировать API', 'inprogress'],
        ['Развернуть фронтенд', 'todo'],
        ['Документировать', 'done']
      ];
      
      const stmt = db.prepare('INSERT INTO tasks (title, status) VALUES (?, ?)');
      starterTasks.forEach(task => stmt.run(task));
      stmt.finalize();
      console.log('Added 5 starter tasks');
    } else {
      console.log('Starter tasks already exist, skipping seed');
    }
  });
  
  console.log('Database ready');
});

module.exports = db;