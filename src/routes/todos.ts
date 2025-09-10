import { Router } from 'express';
import { pool } from '../db';
import { ResultSetHeader } from 'mysql2';

const router = Router();

// Get all todos
router.get('/', async (req, res) => {
  const [rows] = await pool.query('SELECT * FROM todos ORDER BY id DESC');
  res.json(rows);
});

// Create todo
router.post('/', async (req, res) => {
  const { title } = req.body;
  
  // Tell TypeScript this is a ResultSetHeader to access insertId
  const [result] = await pool.query<ResultSetHeader>('INSERT INTO todos (title) VALUES (?)', [title]);
  
  // Fetch the newly created todo
  const [newTodo] = await pool.query('SELECT * FROM todos WHERE id = ?', [result.insertId]);
  res.status(201).json((newTodo as any)[0]);
});

// Update todo
router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const { title, completed } = req.body;

  await pool.query('UPDATE todos SET title=?, completed=? WHERE id=?', [title, completed, id]);
  
  const [updated] = await pool.query('SELECT * FROM todos WHERE id=?', [id]);
  res.json((updated as any)[0]);
});

// Delete todo
router.delete('/:id', async (req, res) => {
  const { id } = req.params;

  const [deleted] = await pool.query('SELECT * FROM todos WHERE id=?', [id]);
  await pool.query('DELETE FROM todos WHERE id=?', [id]);
  res.json({ message: 'Deleted', todo: (deleted as any)[0] });
});

export default router;
