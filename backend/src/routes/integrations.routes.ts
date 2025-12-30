import { Router, Response } from 'express';
import { query } from '../config/database.js';
import { authenticate, AuthRequest } from '../middleware/auth.middleware.js';
import { asyncHandler } from '../middleware/error.middleware.js';

const router = Router();
router.use(authenticate);

const INTEGRATION_METADATA: Record<string, any> = {
  salesforce: { minPlan: 'enterprise', badges: ['CRM'] },
  hubspot: { minPlan: 'pro', badges: ['CRM'] },
  pipedrive: { minPlan: 'pro', badges: ['CRM', 'NEW'] },
  'zoho-crm': { minPlan: 'pro', badges: ['Workflow'] },
  zapier: { minPlan: 'free', badges: ['Automation'] },
  slack: { minPlan: 'free', badges: ['Communication'] },
  // Add more as needed
};

const PLAN_LEVELS: Record<string, number> = {
  free: 0,
  pro: 1,
  enterprise: 2
};

// Get all integrations
router.get('/', asyncHandler(async (req: AuthRequest, res: Response) => {
  // Get user plan
  const userResult = await query(
    'SELECT plan FROM users WHERE id = $1',
    [req.userId]
  );

  const userPlan = userResult.rows[0]?.plan || 'free';
  const userLevel = PLAN_LEVELS[userPlan];

  // Get user's integrations
  const result = await query(
    `SELECT integration_name, status, enabled, last_synced, config
     FROM integrations
     WHERE user_id = $1`,
    [req.userId]
  );

  const userIntegrations = new Map(
    result.rows.map(row => [row.integration_name, row])
  );

  // Merge with metadata
  const integrations = Object.entries(INTEGRATION_METADATA).map(([name, meta]) => {
    const userIntegration = userIntegrations.get(name);
    const minPlanLevel = PLAN_LEVELS[meta.minPlan];

    return {
      id: name,
      name: name.charAt(0).toUpperCase() + name.slice(1),
      status: userIntegration?.status || 'disconnected',
      enabled: userIntegration?.enabled || false,
      lastSynced: userIntegration?.last_synced,
      badges: meta.badges,
      minPlan: meta.minPlan,
      isLocked: userLevel < minPlanLevel
    };
  });

  res.json(integrations);
}));

// Toggle integration
router.post('/:name/toggle', asyncHandler(async (req: AuthRequest, res: Response) => {
  const { name } = req.params;

  // Check if integration exists in metadata
  if (!INTEGRATION_METADATA[name]) {
    res.status(404).json({ error: 'Integration not found' });
    return;
  }

  // Check user plan
  const userResult = await query(
    'SELECT plan FROM users WHERE id = $1',
    [req.userId]
  );

  const userPlan = userResult.rows[0]?.plan || 'free';
  const requiredPlan = INTEGRATION_METADATA[name].minPlan;

  if (PLAN_LEVELS[userPlan] < PLAN_LEVELS[requiredPlan]) {
    res.status(403).json({ error: 'UPGRADE_REQUIRED', requiredPlan });
    return;
  }

  // Check if integration record exists
  const existing = await query(
    'SELECT enabled FROM integrations WHERE user_id = $1 AND integration_name = $2',
    [req.userId, name]
  );

  if (existing.rows.length > 0) {
    // Toggle
    const newEnabled = !existing.rows[0].enabled;
    await query(
      `UPDATE integrations 
       SET enabled = $1, status = $2, last_synced = $3
       WHERE user_id = $4 AND integration_name = $5`,
      [
        newEnabled,
        newEnabled ? 'connected' : 'disconnected',
        newEnabled ? new Date() : null,
        req.userId,
        name
      ]
    );

    if (newEnabled) {
      await query(
        `INSERT INTO activity_log (user_id, text, type) 
         VALUES ($1, $2, 'integration')`,
        [req.userId, `Connected ${name}`]
      );
    }

    res.json({ message: 'Integration toggled', enabled: newEnabled });
  } else {
    // Create new
    await query(
      `INSERT INTO integrations (user_id, integration_name, enabled, status, last_synced) 
       VALUES ($1, $2, true, 'connected', CURRENT_TIMESTAMP)`,
      [req.userId, name]
    );

    await query(
      `INSERT INTO activity_log (user_id, text, type) 
       VALUES ($1, $2, 'integration')`,
      [req.userId, `Connected ${name}`]
    );

    res.json({ message: 'Integration connected', enabled: true });
  }
}));

export default router;

