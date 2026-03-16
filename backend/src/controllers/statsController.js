import { pool } from '../db/index.js';

export async function getStats(req, res) {
  try {
    const result = await pool.query(
      `SELECT
          COUNT(*)::int AS total,
          COUNT(*) FILTER (WHERE status = 'done')::int AS completed,
          COUNT(*) FILTER (WHERE status = 'pending')::int AS pending
       FROM tasks
       WHERE user_id = $1`,
      [req.user.id]
    );

    return res.json(result.rows[0]);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Ошибка сервера' });
  }
}