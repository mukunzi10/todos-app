const express = require('express');
const router = express.Router();
const { pool } = require('../db/config');

// ➕ Add new todo
router.post('/add', async (req, res) => {
  const { title } = req.body;

  if (!title) {
    return res.status(400).json({ error: 'Title is required' });
  }

  try {
    const conn = await pool.getConnection();
    const result = await conn.query('INSERT INTO todos (title) VALUES (?)', [title]);
    conn.release();

    res.status(201).json({ 
      message: 'Todo added successfully', 
      id: result.insertId.toString()
    });
  } catch (err) {
    console.error('Error adding todo:', err);
    res.status(500).json({ error: 'Database error' });
  }
});

// 📋 Get all todos
router.get('/', async (req, res) => {
  try {
    const conn = await pool.getConnection();
    const rows = await conn.query('SELECT * FROM todos ORDER BY created_at DESC');
    conn.release();

    res.json(rows);
  } catch (err) {
    console.error('Error fetching todos:', err);
    res.status(500).json({ error: 'Database error' });
  }
});

// ✏️ Update todo
router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const { title, completed } = req.body;

  try {
    const conn = await pool.getConnection();
    
    let query = 'UPDATE todos SET ';
    const params = [];
    
    if (title !== undefined) {
      query += 'title = ?';
      params.push(title);
    }
    
    if (completed !== undefined) {
      if (params.length > 0) query += ', ';
      query += 'completed = ?';
      params.push(completed);
    }
    
    query += ' WHERE id = ?';
    params.push(id);
    
    const result = await conn.query(query, params);
    conn.release();

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Todo not found' });
    }

    res.json({ message: 'Todo updated successfully' });
  } catch (err) {
    console.error('Error updating todo:', err);
    res.status(500).json({ error: 'Database error' });
  }
});

// 🗑️ Delete todo
router.delete('/:id', async (req, res) => {
  const { id } = req.params;

  try {
    const conn = await pool.getConnection();
    const result = await conn.query('DELETE FROM todos WHERE id = ?', [id]);
    conn.release();

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Todo not found' });
    }

    res.json({ message: 'Todo deleted successfully' });
  } catch (err) {
    console.error('Error deleting todo:', err);
    res.status(500).json({ error: 'Database error' });
  }
});

module.exports = router;