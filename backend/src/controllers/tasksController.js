import { pool } from '../db/index.js';

export async function getTasks(req, res) {
  try {
    const result = await pool.query(
      `SELECT id, title, description, status, user_id, created_at
       FROM tasks
       WHERE user_id = $1
       ORDER BY id DESC`,
      [req.user.id]
    );

    return res.json(result.rows);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Ошибка сервера' });
  }
}

export async function createTask(req, res) {
  try {
    const { title, description } = req.body;

    if (!title) {
      return res.status(400).json({ message: 'Название задачи обязательно' });
    }

    const result = await pool.query(
      `INSERT INTO tasks (title, description, user_id)
       VALUES ($1, $2, $3)
       RETURNING *`,
      [title, description || '', req.user.id]
    );

    return res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Ошибка сервера' });
  }
}

export async function updateTask(req, res) {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const allowedStatuses = ['pending', 'done'];
    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({ message: 'Некорректный статус' });
    }

    const result = await pool.query(
      `UPDATE tasks
       SET status = $1
       WHERE id = $2 AND user_id = $3
       RETURNING *`,
      [status, id, req.user.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Задача не найдена' });
    }

    return res.json(result.rows[0]);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Ошибка сервера' });
  }
}

export async function deleteTask(req, res) {
  try {
    const { id } = req.params;

    const result = await pool.query(
      'DELETE FROM tasks WHERE id = $1 AND user_id = $2 RETURNING id',
      [id, req.user.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Задача не найдена' });
    }

    return res.json({ message: 'Задача удалена' });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Ошибка сервера' });
  }
}