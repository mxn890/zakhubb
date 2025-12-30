import { Router, Response } from 'express';
import { body } from 'express-validator';
import { query } from '../config/database.js';
import { authenticate, AuthRequest } from '../middleware/auth.middleware.js';
import { validate } from '../middleware/validation.middleware.js';
import { asyncHandler } from '../middleware/error.middleware.js';

const router = Router();
router.use(authenticate);

// Get all lists
router.get('/', asyncHandler(async (req: AuthRequest, res: Response) => {
  const result = await query(
    `SELECT ll.*, COUNT(lli.lead_id) as count
     FROM lead_lists ll
     LEFT JOIN lead_list_items lli ON ll.id = lli.list_id
     WHERE ll.user_id = $1
     GROUP BY ll.id
     ORDER BY ll.created_at DESC`,
    [req.userId]
  );

  const lists = result.rows.map(row => ({
    id: row.id,
    name: row.name,
    count: parseInt(row.count)
  }));

  res.json(lists);
}));

// Create list
router.post(
  '/',
  validate([
    body('name').notEmpty().withMessage('List name is required')
  ]),
  asyncHandler(async (req: AuthRequest, res: Response) => {
    const { name } = req.body;

    const result = await query(
      'INSERT INTO lead_lists (user_id, name) VALUES ($1, $2) RETURNING *',
      [req.userId, name]
    );

    const list = result.rows[0];

    res.status(201).json({
      id: list.id,
      name: list.name,
      count: 0
    });
  })
);

// Update list
router.patch('/:id', asyncHandler(async (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  const { name } = req.body;

  await query(
    'UPDATE lead_lists SET name = $1 WHERE id = $2 AND user_id = $3',
    [name, id, req.userId]
  );

  res.json({ message: 'List updated successfully' });
}));

// Delete list
router.delete('/:id', asyncHandler(async (req: AuthRequest, res: Response) => {
  const { id } = req.params;

  await query(
    'DELETE FROM lead_lists WHERE id = $1 AND user_id = $2',
    [id, req.userId]
  );

  res.json({ message: 'List deleted successfully' });
}));

export default router;

