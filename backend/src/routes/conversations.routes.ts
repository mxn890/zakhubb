import { Router, Response } from 'express';
import { body } from 'express-validator';
import { query } from '../config/database.js';
import { authenticate, AuthRequest } from '../middleware/auth.middleware.js';
import { validate } from '../middleware/validation.middleware.js';
import { asyncHandler } from '../middleware/error.middleware.js';

const router = Router();
router.use(authenticate);

// Get all conversations
router.get('/', asyncHandler(async (req: AuthRequest, res: Response) => {
  const result = await query(
    `SELECT c.*, 
            COALESCE(json_agg(
              json_build_object(
                'id', m.id,
                'sender', m.sender,
                'subject', m.subject,
                'body', m.body,
                'timestamp', m.created_at
              ) ORDER BY m.created_at
            ) FILTER (WHERE m.id IS NOT NULL), '[]') as messages
     FROM conversations c
     LEFT JOIN messages m ON c.id = m.conversation_id
     WHERE c.user_id = $1
     GROUP BY c.id
     ORDER BY c.last_message_at DESC`,
    [req.userId]
  );

  const conversations = result.rows.map(row => ({
    id: row.id,
    leadId: row.lead_id,
    leadName: row.lead_name,
    leadSource: row.lead_source,
    leadAvatarColor: row.lead_avatar_color,
    leadInitials: row.lead_initials,
    subject: row.subject,
    messages: row.messages,
    lastMessageAt: row.last_message_at,
    isRead: row.is_read,
    needsAction: row.needs_action,
    isArchived: row.is_archived,
    isDealWon: row.is_deal_won,
    campaignName: row.campaign_name,
    opportunityScore: row.opportunity_score
  }));

  res.json(conversations);
}));

// Create conversation (send initial email)
router.post(
  '/',
  validate([
    body('leadId').notEmpty().withMessage('Lead ID is required'),
    body('subject').notEmpty().withMessage('Subject is required'),
    body('body').notEmpty().withMessage('Body is required')
  ]),
  asyncHandler(async (req: AuthRequest, res: Response) => {
    const { leadId, subject, body } = req.body;

    // Get lead info
    const leadResult = await query(
      'SELECT name, source, initials, avatar_color FROM leads WHERE id = $1 AND user_id = $2',
      [leadId, req.userId]
    );

    if (leadResult.rows.length === 0) {
      res.status(404).json({ error: 'Lead not found' });
      return;
    }

    const lead = leadResult.rows[0];

    // Create conversation
    const convResult = await query(
      `INSERT INTO conversations (
        user_id, lead_id, lead_name, lead_source, 
        lead_avatar_color, lead_initials, subject, opportunity_score
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, 50) 
      RETURNING *`,
      [req.userId, leadId, lead.name, lead.source, lead.avatar_color, lead.initials, subject]
    );

    const conversation = convResult.rows[0];

    // Create initial message
    await query(
      `INSERT INTO messages (conversation_id, sender, subject, body) 
       VALUES ($1, 'user', $2, $3)`,
      [conversation.id, subject, body]
    );

    // Update lead status
    await query(
      `UPDATE leads SET status = 'contacted', last_email_sent_date = CURRENT_TIMESTAMP 
       WHERE id = $1`,
      [leadId]
    );

    // Log activity
    await query(
      `INSERT INTO activity_log (user_id, text, type) 
       VALUES ($1, $2, 'email')`,
      [req.userId, `Email sent to ${lead.name}`]
    );

    res.status(201).json({
      id: conversation.id,
      leadId: conversation.lead_id,
      leadName: conversation.lead_name,
      subject: conversation.subject,
      messages: [{
        id: Date.now().toString(),
        sender: 'user',
        subject,
        body,
        timestamp: new Date().toISOString()
      }]
    });
  })
);

// Reply to conversation
router.post(
  '/:id/reply',
  validate([
    body('body').notEmpty().withMessage('Message body is required')
  ]),
  asyncHandler(async (req: AuthRequest, res: Response) => {
    const { id } = req.params;
    const { body } = req.body;

    // Verify conversation belongs to user
    const convCheck = await query(
      'SELECT id FROM conversations WHERE id = $1 AND user_id = $2',
      [id, req.userId]
    );

    if (convCheck.rows.length === 0) {
      res.status(404).json({ error: 'Conversation not found' });
      return;
    }

    // Create message
    await query(
      `INSERT INTO messages (conversation_id, sender, body) 
       VALUES ($1, 'user', $2)`,
      [id, body]
    );

    // Update conversation
    await query(
      `UPDATE conversations SET last_message_at = CURRENT_TIMESTAMP, 
       is_read = true, needs_action = false 
       WHERE id = $1`,
      [id]
    );

    res.json({ message: 'Reply sent successfully' });
  })
);

// Mark as read
router.patch('/:id/read', asyncHandler(async (req: AuthRequest, res: Response) => {
  const { id } = req.params;

  await query(
    'UPDATE conversations SET is_read = true WHERE id = $1 AND user_id = $2',
    [id, req.userId]
  );

  res.json({ message: 'Conversation marked as read' });
}));

// Mark as deal won
router.patch('/:id/deal-won', asyncHandler(async (req: AuthRequest, res: Response) => {
  const { id } = req.params;

  const result = await query(
    `UPDATE conversations SET is_deal_won = true 
     WHERE id = $1 AND user_id = $2 
     RETURNING lead_id`,
    [id, req.userId]
  );

  if (result.rows.length > 0 && result.rows[0].lead_id) {
    await query(
      'UPDATE leads SET is_deal_won = true, status = \'converted\' WHERE id = $1',
      [result.rows[0].lead_id]
    );
  }

  res.json({ message: 'Marked as deal won' });
}));

// Archive conversation
router.patch('/:id/archive', asyncHandler(async (req: AuthRequest, res: Response) => {
  const { id } = req.params;

  await query(
    'UPDATE conversations SET is_archived = true WHERE id = $1 AND user_id = $2',
    [id, req.userId]
  );

  res.json({ message: 'Conversation archived' });
}));

export default router;

