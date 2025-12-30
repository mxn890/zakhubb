import { Router, Response } from 'express';
import { query } from '../config/database.js';
import { authenticate, AuthRequest } from '../middleware/auth.middleware.js';
import { asyncHandler } from '../middleware/error.middleware.js';

const router = Router();
router.use(authenticate);

// Get all alerts
router.get('/', asyncHandler(async (req: AuthRequest, res: Response) => {
  const result = await query(
    `SELECT id, title, message, type, is_read, lead_id, created_at as timestamp
     FROM alerts
     WHERE user_id = $1
     ORDER BY created_at DESC
     LIMIT 50`,
    [req.userId]
  );

  const alerts = result.rows.map(row => ({
    id: row.id,
    title: row.title,
    message: row.message,
    type: row.type,
    read: row.is_read,
    leadId: row.lead_id,
    timestamp: row.timestamp
  }));

  res.json(alerts);
}));

// Create alert
router.post('/', asyncHandler(async (req: AuthRequest, res: Response) => {
  const { title, message, type, leadId } = req.body;

  const result = await query(
    `INSERT INTO alerts (user_id, title, message, type, lead_id) 
     VALUES ($1, $2, $3, $4, $5) RETURNING *`,
    [req.userId, title, message, type, leadId || null]
  );

  res.status(201).json({
    id: result.rows[0].id,
    title: result.rows[0].title,
    message: result.rows[0].message,
    type: result.rows[0].type,
    read: false,
    leadId: result.rows[0].lead_id,
    timestamp: result.rows[0].created_at
  });
}));

// Mark as read
router.patch('/:id/read', asyncHandler(async (req: AuthRequest, res: Response) => {
  const { id } = req.params;

  await query(
    'UPDATE alerts SET is_read = true WHERE id = $1 AND user_id = $2',
    [id, req.userId]
  );

  res.json({ message: 'Alert marked as read' });
}));

// Delete alert
router.delete('/:id', asyncHandler(async (req: AuthRequest, res: Response) => {
  const { id } = req.params;

  await query(
    'DELETE FROM alerts WHERE id = $1 AND user_id = $2',
    [id, req.userId]
  );

  res.json({ message: 'Alert deleted' });
}));

export default router;

