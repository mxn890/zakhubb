import { Router, Response } from 'express';
import { body } from 'express-validator';
import { query } from '../config/database.js';
import { authenticate, AuthRequest } from '../middleware/auth.middleware.js';
import { validate } from '../middleware/validation.middleware.js';
import { asyncHandler } from '../middleware/error.middleware.js';
import { generateInitials, generateAvatarColor } from '../utils/auth.js';

const router = Router();
router.use(authenticate);

// Get all leads
router.get('/', asyncHandler(async (req: AuthRequest, res: Response) => {
  const result = await query(
    `SELECT l.*, 
            COALESCE(json_agg(DISTINCT lli.list_id) FILTER (WHERE lli.list_id IS NOT NULL), '[]') as list_ids
     FROM leads l
     LEFT JOIN lead_list_items lli ON l.id = lli.lead_id
     WHERE l.user_id = $1
     GROUP BY l.id
     ORDER BY l.created_at DESC`,
    [req.userId]
  );

  const leads = result.rows.map(row => ({
    id: row.id,
    name: row.name,
    email: row.email,
    emailStatus: row.email_status,
    description: row.description,
    location: row.location,
    source: row.source,
    score: row.score,
    risk: row.risk,
    status: row.status,
    initials: row.initials,
    avatarColor: row.avatar_color,
    campaignId: row.campaign_id,
    currentStep: row.current_step,
    nextSendDate: row.next_send_date,
    lastEmailSentDate: row.last_email_sent_date,
    replyReceived: row.reply_received,
    openCount: row.open_count,
    isDealWon: row.is_deal_won,
    listIds: row.list_ids,
    dateAdded: row.created_at
  }));

  res.json(leads);
}));

// Create lead
router.post(
  '/',
  validate([
    body('name').notEmpty().withMessage('Name is required'),
    body('source').isIn(['google', 'youtube', 'linkedin']).withMessage('Invalid source')
  ]),
  asyncHandler(async (req: AuthRequest, res: Response) => {
    const {
      name,
      email,
      emailStatus,
      description,
      location,
      source,
      score,
      risk,
      status,
      listIds
    } = req.body;

    const initials = generateInitials(name);
    const avatarColor = generateAvatarColor();

    const result = await query(
      `INSERT INTO leads (
        user_id, name, email, email_status, description, location, 
        source, score, risk, status, initials, avatar_color
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
      RETURNING *`,
      [
        req.userId, name, email, emailStatus, description, location,
        source, score, risk, status || 'new', initials, avatarColor
      ]
    );

    const lead = result.rows[0];

    // Add to lists if provided
    if (listIds && Array.isArray(listIds)) {
      for (const listId of listIds) {
        await query(
          'INSERT INTO lead_list_items (lead_id, list_id) VALUES ($1, $2) ON CONFLICT DO NOTHING',
          [lead.id, listId]
        );
      }
    }

    // Log activity
    await query(
      `INSERT INTO activity_log (user_id, text, type) 
       VALUES ($1, $2, 'lead')`,
      [req.userId, `New lead added: ${name}`]
    );

    res.status(201).json({
      id: lead.id,
      name: lead.name,
      email: lead.email,
      emailStatus: lead.email_status,
      description: lead.description,
      location: lead.location,
      source: lead.source,
      score: lead.score,
      risk: lead.risk,
      status: lead.status,
      initials: lead.initials,
      avatarColor: lead.avatar_color,
      dateAdded: lead.created_at,
      listIds: listIds || []
    });
  })
);

// Update lead
router.patch('/:id', asyncHandler(async (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  const updates = req.body;

  const allowedFields = [
    'name', 'email', 'email_status', 'description', 'location',
    'score', 'risk', 'status', 'campaign_id', 'current_step',
    'next_send_date', 'last_email_sent_date', 'reply_received',
    'open_count', 'is_deal_won'
  ];

  const setClause: string[] = [];
  const values: any[] = [];
  let paramIndex = 1;

  for (const [key, value] of Object.entries(updates)) {
    const snakeKey = key.replace(/[A-Z]/g, letter => `_${letter.toLowerCase()}`);
    if (allowedFields.includes(snakeKey)) {
      setClause.push(`${snakeKey} = $${paramIndex++}`);
      values.push(value);
    }
  }

  if (setClause.length === 0) {
    res.status(400).json({ error: 'No valid fields to update' });
    return;
  }

  values.push(id, req.userId);
  await query(
    `UPDATE leads SET ${setClause.join(', ')} 
     WHERE id = $${paramIndex} AND user_id = $${paramIndex + 1}`,
    values
  );

  res.json({ message: 'Lead updated successfully' });
}));

// Delete lead
router.delete('/:id', asyncHandler(async (req: AuthRequest, res: Response) => {
  const { id } = req.params;

  await query(
    'DELETE FROM leads WHERE id = $1 AND user_id = $2',
    [id, req.userId]
  );

  res.json({ message: 'Lead deleted successfully' });
}));

// Add lead to list
router.post('/:leadId/lists/:listId', asyncHandler(async (req: AuthRequest, res: Response) => {
  const { leadId, listId } = req.params;

  // Verify lead belongs to user
  const leadCheck = await query(
    'SELECT id FROM leads WHERE id = $1 AND user_id = $2',
    [leadId, req.userId]
  );

  if (leadCheck.rows.length === 0) {
    res.status(404).json({ error: 'Lead not found' });
    return;
  }

  await query(
    'INSERT INTO lead_list_items (lead_id, list_id) VALUES ($1, $2) ON CONFLICT DO NOTHING',
    [leadId, listId]
  );

  res.json({ message: 'Lead added to list' });
}));

// Remove lead from list
router.delete('/:leadId/lists/:listId', asyncHandler(async (req: AuthRequest, res: Response) => {
  const { leadId, listId } = req.params;

  await query(
    'DELETE FROM lead_list_items WHERE lead_id = $1 AND list_id = $2',
    [leadId, listId]
  );

  res.json({ message: 'Lead removed from list' });
}));

export default router;

