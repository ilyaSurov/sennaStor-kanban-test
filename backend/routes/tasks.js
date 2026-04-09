const express = require('express');
const db = require('../database');
const router = express.Router();

// GET /api/tasks - все задачи
router.get('/', (req, res) => {
  db.all('SELECT * FROM tasks ORDER BY id', (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// POST /api/tasks - создать задачу
router.post('/', (req, res) => {
  const { title, status = 'todo' } = req.body;
  if (!title || !['todo', 'inprogress', 'done'].includes(status)) {
    return res.status(400).json({ error: 'Invalid title or status' });
  }
  
  db.run('INSERT INTO tasks (title, status) VALUES (?, ?)', [title, status], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ id: this.lastID, title, status });
  });
});

// PATCH /api/tasks/:id - обновить
router.patch('/:id', (req, res) => {
  const { title, status } = req.body;
  const id = req.params.id;
  
  if (!title && !status) return res.status(400).json({ error: 'No data to update' });
  if (status && !['todo', 'inprogress', 'done'].includes(status)) {
    return res.status(400).json({ error: 'Invalid status' });
  }
  
  const updates = [];
  const params = [];
  if (title !== undefined) { updates.push('title = ?'); params.push(title); }
  if (status !== undefined) { updates.push('status = ?'); params.push(status); }
  params.push(id);
  
  db.run(`UPDATE tasks SET ${updates.join(', ')} WHERE id = ?`, params, function(err) {
    if (err) return res.status(500).json({ error: err.message });
    if (this.changes === 0) return res.status(404).json({ error: 'Task not found' });
    res.json({ id, title, status });
  });
});

// DELETE /api/tasks/:id
router.delete('/:id', (req, res) => {
  const id = req.params.id;
  db.run('DELETE FROM tasks WHERE id = ?', [id], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    if (this.changes === 0) return res.status(404).json({ error: 'Task not found' });
    res.json({ message: 'Task deleted' });
  });
});

module.exports = router;