import { Router, Response } from 'express';
import { body } from 'express-validator';
import { query } from '../config/database.js';
import { authenticate, AuthRequest } from '../middleware/auth.middleware.js';
import { validate } from '../middleware/validation.middleware.js';
import { asyncHandler } from '../middleware/error.middleware.js';

const router = Router();

// All routes require authentication
router.use(authenticate);

// Get current user profile
router.get('/profile', asyncHandler(async (req: AuthRequest, res: Response) => {
  const result = await query(
    `SELECT id, email, name, plan, dark_mode, profile_picture,
            email_notifications, in_app_notifications, digest_notifications,
            initial_outreach_email_set, outreach_email_id,
            linkedin_credits, google_credits, youtube_credits, created_at
     FROM users WHERE id = $1`,
    [req.userId]
  );

  if (result.rows.length === 0) {
    res.status(404).json({ error: 'User not found' });
    return;
  }

  const user = result.rows[0];
  res.json({
    id: user.id,
    email: user.email,
    name: user.name,
    plan: user.plan,
    darkMode: user.dark_mode,
    profilePicture: user.profile_picture,
    notifications: {
      email: user.email_notifications,
      inApp: user.in_app_notifications,
      digest: user.digest_notifications
    },
    initial_outreach_email_set: user.initial_outreach_email_set,
    outreach_email_id: user.outreach_email_id,
    credits: {
      linkedin: user.linkedin_credits,
      google: user.google_credits,
      youtube: user.youtube_credits
    },
    createdAt: user.created_at
  });
}));

// Update user profile
router.patch('/profile', asyncHandler(async (req: AuthRequest, res: Response) => {
  const { 
    name, 
    darkMode, 
    notifications,
    initial_outreach_email_set,
    outreach_email_id 
  } = req.body;

  const updates: string[] = [];
  const values: any[] = [];
  let paramIndex = 1;

  if (name !== undefined) {
    updates.push(`name = $${paramIndex++}`);
    values.push(name);
  }
  if (darkMode !== undefined) {
    updates.push(`dark_mode = $${paramIndex++}`);
    values.push(darkMode);
  }
  if (notifications?.email !== undefined) {
    updates.push(`email_notifications = $${paramIndex++}`);
    values.push(notifications.email);
  }
  if (notifications?.inApp !== undefined) {
    updates.push(`in_app_notifications = $${paramIndex++}`);
    values.push(notifications.inApp);
  }
  if (notifications?.digest !== undefined) {
    updates.push(`digest_notifications = $${paramIndex++}`);
    values.push(notifications.digest);
  }
  if (initial_outreach_email_set !== undefined) {
    updates.push(`initial_outreach_email_set = $${paramIndex++}`);
    values.push(initial_outreach_email_set);
  }
  if (outreach_email_id !== undefined) {
    updates.push(`outreach_email_id = $${paramIndex++}`);
    values.push(outreach_email_id);
  }

  if (updates.length === 0) {
    res.status(400).json({ error: 'No updates provided' });
    return;
  }

  values.push(req.userId);
  await query(
    `UPDATE users SET ${updates.join(', ')} WHERE id = $${paramIndex}`,
    values
  );

  res.json({ message: 'Profile updated successfully' });
}));

// Upgrade plan
router.post(
  '/upgrade',
  validate([
    body('plan').isIn(['free', 'pro', 'enterprise']).withMessage('Invalid plan')
  ]),
  asyncHandler(async (req: AuthRequest, res: Response) => {
    const { plan } = req.body;

    await query(
      `UPDATE users SET plan = $1, 
       linkedin_credits = 100, google_credits = 100, youtube_credits = 100 
       WHERE id = $2`,
      [plan, req.userId]
    );

    res.json({ message: 'Plan upgraded successfully', plan });
  })
);

// Get user credits
router.get('/credits', asyncHandler(async (req: AuthRequest, res: Response) => {
  const result = await query(
    'SELECT linkedin_credits, google_credits, youtube_credits FROM users WHERE id = $1',
    [req.userId]
  );

  if (result.rows.length === 0) {
    res.status(404).json({ error: 'User not found' });
    return;
  }

  const user = result.rows[0];
  res.json({
    linkedin: user.linkedin_credits,
    google: user.google_credits,
    youtube: user.youtube_credits
  });
}));

// Deduct credits
router.post('/credits/deduct', asyncHandler(async (req: AuthRequest, res: Response) => {
  const { type, amount } = req.body;

  if (!['linkedin', 'google', 'youtube'].includes(type)) {
    res.status(400).json({ error: 'Invalid credit type' });
    return;
  }

  const columnName = `${type}_credits`;
  
  const result = await query(
    `UPDATE users SET ${columnName} = ${columnName} - $1 
     WHERE id = $2 AND ${columnName} >= $1
     RETURNING ${columnName}`,
    [amount, req.userId]
  );

  if (result.rows.length === 0) {
    res.status(400).json({ error: 'Insufficient credits' });
    return;
  }

  res.json({ 
    message: 'Credits deducted', 
    remaining: result.rows[0][columnName] 
  });
}));

export default router;

