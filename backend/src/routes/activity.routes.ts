import { Router, Response } from 'express';
import { query } from '../config/database.js';
import { authenticate, AuthRequest } from '../middleware/auth.middleware.js';
import { asyncHandler } from '../middleware/error.middleware.js';

const router = Router();
router.use(authenticate);

// Get activity log
router.get('/', asyncHandler(async (req: AuthRequest, res: Response) => {
  const result = await query(
    `SELECT id, text, type, created_at as timestamp
     FROM activity_log
     WHERE user_id = $1
     ORDER BY created_at DESC
     LIMIT 100`,
    [req.userId]
  );

  const activities = result.rows.map(row => ({
    id: row.id,
    text: row.text,
    type: row.type,
    timestamp: row.timestamp,
    date: row.timestamp
  }));

  res.json(activities);
}));

// Log activity
router.post('/', asyncHandler(async (req: AuthRequest, res: Response) => {
  const { text, type } = req.body;

  const result = await query(
    `INSERT INTO activity_log (user_id, text, type) 
     VALUES ($1, $2, $3) RETURNING *`,
    [req.userId, text, type]
  );

  res.status(201).json({
    id: result.rows[0].id,
    text: result.rows[0].text,
    type: result.rows[0].type,
    timestamp: result.rows[0].created_at
  });
}));

export default router;

