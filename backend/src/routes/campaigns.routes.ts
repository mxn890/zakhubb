import { Router, Response } from 'express';
import { body } from 'express-validator';
import { query } from '../config/database.js';
import { authenticate, AuthRequest } from '../middleware/auth.middleware.js';
import { validate } from '../middleware/validation.middleware.js';
import { asyncHandler } from '../middleware/error.middleware.js';

const router = Router();
router.use(authenticate);

// Get all campaigns
router.get('/', asyncHandler(async (req: AuthRequest, res: Response) => {
  const result = await query(
    `SELECT c.*, 
            COALESCE(json_agg(
              json_build_object(
                'id', cs.id,
                'order', cs.step_order,
                'delayDays', cs.delay_days,
                'template', json_build_object(
                  'subject', cs.subject,
                  'body', cs.body
                )
              ) ORDER BY cs.step_order
            ) FILTER (WHERE cs.id IS NOT NULL), '[]') as steps
     FROM campaigns c
     LEFT JOIN campaign_steps cs ON c.id = cs.campaign_id
     WHERE c.user_id = $1
     GROUP BY c.id
     ORDER BY c.created_at DESC`,
    [req.userId]
  );

  const campaigns = result.rows.map(row => ({
    id: row.id,
    name: row.name,
    status: row.status,
    leadsCount: row.leads_count,
    openRate: parseFloat(row.open_rate),
    replyRate: parseFloat(row.reply_rate),
    steps: row.steps,
    createdAt: row.created_at
  }));

  res.json(campaigns);
}));

// Create campaign
router.post(
  '/',
  validate([
    body('name').notEmpty().withMessage('Campaign name is required'),
    body('status').isIn(['active', 'paused', 'draft']).withMessage('Invalid status')
  ]),
  asyncHandler(async (req: AuthRequest, res: Response) => {
    const { name, status, steps } = req.body;

    // Create campaign
    const campaignResult = await query(
      `INSERT INTO campaigns (user_id, name, status) 
       VALUES ($1, $2, $3) RETURNING *`,
      [req.userId, name, status || 'draft']
    );

    const campaign = campaignResult.rows[0];

    // Create steps
    if (steps && Array.isArray(steps)) {
      for (const step of steps) {
        await query(
          `INSERT INTO campaign_steps (campaign_id, step_order, delay_days, subject, body) 
           VALUES ($1, $2, $3, $4, $5)`,
          [campaign.id, step.order, step.delayDays, step.template.subject, step.template.body]
        );
      }
    }

    // Log activity
    await query(
      `INSERT INTO activity_log (user_id, text, type) 
       VALUES ($1, $2, 'campaign')`,
      [req.userId, `Campaign created: ${name}`]
    );

    res.status(201).json({
      id: campaign.id,
      name: campaign.name,
      status: campaign.status,
      leadsCount: 0,
      openRate: 0,
      replyRate: 0,
      steps: steps || [],
      createdAt: campaign.created_at
    });
  })
);

// Update campaign
router.patch('/:id', asyncHandler(async (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  const { name, status, steps } = req.body;

  // Update campaign
  const updates: string[] = [];
  const values: any[] = [];
  let paramIndex = 1;

  if (name) {
    updates.push(`name = $${paramIndex++}`);
    values.push(name);
  }
  if (status) {
    updates.push(`status = $${paramIndex++}`);
    values.push(status);
  }

  if (updates.length > 0) {
    values.push(id, req.userId);
    await query(
      `UPDATE campaigns SET ${updates.join(', ')} 
       WHERE id = $${paramIndex} AND user_id = $${paramIndex + 1}`,
      values
    );
  }

  // Update steps if provided
  if (steps && Array.isArray(steps)) {
    // Delete old steps
    await query('DELETE FROM campaign_steps WHERE campaign_id = $1', [id]);

    // Insert new steps
    for (const step of steps) {
      await query(
        `INSERT INTO campaign_steps (campaign_id, step_order, delay_days, subject, body) 
         VALUES ($1, $2, $3, $4, $5)`,
        [id, step.order, step.delayDays, step.template.subject, step.template.body]
      );
    }
  }

  res.json({ message: 'Campaign updated successfully' });
}));

// Delete campaign
router.delete('/:id', asyncHandler(async (req: AuthRequest, res: Response) => {
  const { id } = req.params;

  await query(
    'DELETE FROM campaigns WHERE id = $1 AND user_id = $2',
    [id, req.userId]
  );

  res.json({ message: 'Campaign deleted successfully' });
}));

// Enroll lead in campaign
router.post('/:id/enroll', asyncHandler(async (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  const { leadId } = req.body;

  // Update lead
  await query(
    `UPDATE leads SET campaign_id = $1, current_step = 1, 
     next_send_date = CURRENT_TIMESTAMP + INTERVAL '1 day'
     WHERE id = $2 AND user_id = $3`,
    [id, leadId, req.userId]
  );

  // Update campaign leads count
  await query(
    'UPDATE campaigns SET leads_count = leads_count + 1 WHERE id = $1',
    [id]
  );

  res.json({ message: 'Lead enrolled in campaign' });
}));

export default router;

