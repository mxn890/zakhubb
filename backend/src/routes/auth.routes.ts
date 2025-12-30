import { Router, Response } from 'express';
import { body } from 'express-validator';
import { query } from '../config/database.js';
import { generateToken, hashPassword, comparePassword, generateInitials } from '../utils/auth.js';
import { verifyGoogleToken, getGoogleAuthUrl } from '../utils/google-auth.js';
import { validate } from '../middleware/validation.middleware.js';
import { asyncHandler } from '../middleware/error.middleware.js';
import { AuthRequest } from '../middleware/auth.middleware.js';

const router = Router();

// Register with email/password
router.post(
  '/register',
  validate([
    body('email').isEmail().withMessage('Valid email is required'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
    body('name').notEmpty().withMessage('Name is required')
  ]),
  asyncHandler(async (req: AuthRequest, res: Response) => {
    const { email, password, name } = req.body;

    // Check if user exists
    const existingUser = await query(
      'SELECT id FROM users WHERE email = $1',
      [email]
    );

    if (existingUser.rows.length > 0) {
      res.status(400).json({ error: 'User already exists with this email' });
      return;
    }

    // Hash password
    const passwordHash = await hashPassword(password);

    // Create user
    const result = await query(
      `INSERT INTO users (email, name, password_hash) 
       VALUES ($1, $2, $3) 
       RETURNING id, email, name, plan, dark_mode, linkedin_credits, google_credits, youtube_credits`,
      [email, name, passwordHash]
    );

    const user = result.rows[0];

    // Generate token
    const token = generateToken({
      userId: user.id,
      email: user.email
    });

    res.status(201).json({
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        plan: user.plan,
        darkMode: user.dark_mode,
        credits: {
          linkedin: user.linkedin_credits,
          google: user.google_credits,
          youtube: user.youtube_credits
        }
      }
    });
  })
);

// Login with email/password
router.post(
  '/login',
  validate([
    body('email').isEmail().withMessage('Valid email is required'),
    body('password').notEmpty().withMessage('Password is required')
  ]),
  asyncHandler(async (req: AuthRequest, res: Response) => {
    const { email, password } = req.body;

    // Find user
    const result = await query(
      `SELECT id, email, name, password_hash, plan, dark_mode, 
              email_notifications, in_app_notifications, digest_notifications,
              initial_outreach_email_set, outreach_email_id,
              linkedin_credits, google_credits, youtube_credits, profile_picture
       FROM users WHERE email = $1`,
      [email]
    );

    if (result.rows.length === 0) {
      res.status(401).json({ error: 'Invalid email or password' });
      return;
    }

    const user = result.rows[0];

    // Check if user has password (not OAuth only)
    if (!user.password_hash) {
      res.status(400).json({ error: 'Please login with Google' });
      return;
    }

    // Verify password
    const isValid = await comparePassword(password, user.password_hash);
    if (!isValid) {
      res.status(401).json({ error: 'Invalid email or password' });
      return;
    }

    // Update last login
    await query('UPDATE users SET last_login = CURRENT_TIMESTAMP WHERE id = $1', [user.id]);

    // Generate token
    const token = generateToken({
      userId: user.id,
      email: user.email
    });

    res.json({
      token,
      user: {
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
        }
      }
    });
  })
);

// Google OAuth - Get auth URL
router.get('/google/url', (req, res) => {
  const url = getGoogleAuthUrl();
  res.json({ url });
});

// Google OAuth - Login/Register
router.post(
  '/google',
  validate([
    body('token').notEmpty().withMessage('Google token is required')
  ]),
  asyncHandler(async (req: AuthRequest, res: Response) => {
    const { token } = req.body;

    // Verify Google token
    const googleUser = await verifyGoogleToken(token);

    // Check if user exists
    let result = await query(
      `SELECT id, email, name, plan, dark_mode, profile_picture,
              email_notifications, in_app_notifications, digest_notifications,
              initial_outreach_email_set, outreach_email_id,
              linkedin_credits, google_credits, youtube_credits
       FROM users WHERE email = $1 OR google_id = $2`,
      [googleUser.email, googleUser.sub]
    );

    let user;
    let isNewUser = false;

    if (result.rows.length === 0) {
      // Create new user
      const initials = generateInitials(googleUser.name);
      result = await query(
        `INSERT INTO users (email, name, google_id, profile_picture) 
         VALUES ($1, $2, $3, $4) 
         RETURNING id, email, name, plan, dark_mode, profile_picture,
                   linkedin_credits, google_credits, youtube_credits`,
        [googleUser.email, googleUser.name, googleUser.sub, googleUser.picture || null]
      );
      user = result.rows[0];
      isNewUser = true;
    } else {
      user = result.rows[0];
      
      // Update google_id if not set
      await query(
        'UPDATE users SET google_id = $1, profile_picture = $2, last_login = CURRENT_TIMESTAMP WHERE id = $3',
        [googleUser.sub, googleUser.picture || user.profile_picture, user.id]
      );
    }

    // Generate JWT token
    const jwtToken = generateToken({
      userId: user.id,
      email: user.email
    });

    res.json({
      token: jwtToken,
      isNewUser,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        plan: user.plan,
        darkMode: user.dark_mode,
        profilePicture: user.profile_picture,
        notifications: {
          email: user.email_notifications || true,
          inApp: user.in_app_notifications || true,
          digest: user.digest_notifications || false
        },
        initial_outreach_email_set: user.initial_outreach_email_set || false,
        outreach_email_id: user.outreach_email_id || null,
        credits: {
          linkedin: user.linkedin_credits,
          google: user.google_credits,
          youtube: user.youtube_credits
        }
      }
    });
  })
);

// Verify token
router.get('/verify', asyncHandler(async (req: AuthRequest, res: Response) => {
  const authHeader = req.headers.authorization;
  const token = authHeader?.startsWith('Bearer ') ? authHeader.substring(7) : null;

  if (!token) {
    res.status(401).json({ error: 'No token provided' });
    return;
  }

  try {
    const { verifyToken } = await import('../utils/auth.js');
    const payload = verifyToken(token);
    
    const result = await query(
      `SELECT id, email, name FROM users WHERE id = $1`,
      [payload.userId]
    );

    if (result.rows.length === 0) {
      res.status(401).json({ error: 'User not found' });
      return;
    }

    res.json({ valid: true, user: result.rows[0] });
  } catch (error) {
    res.status(401).json({ error: 'Invalid token' });
  }
}));

export default router;

