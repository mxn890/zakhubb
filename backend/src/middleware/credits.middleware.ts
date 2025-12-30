// Middleware to check credits before allowing actions

import { Response, NextFunction } from 'express';
import { AuthRequest } from './auth.middleware.js';
import { hasSufficientCredits, CreditDeduction } from '../utils/credits.js';

export const requireCredits = (required: CreditDeduction) => {
  return async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
      if (!req.userId) {
        res.status(401).json({ error: 'Authentication required' });
        return;
      }

      const hasCredits = await hasSufficientCredits(req.userId, required);
      
      if (!hasCredits) {
        // Determine which credit type is insufficient
        const balance = await import('../utils/credits.js').then(m => m.getCreditBalance(req.userId));
        
        const missing: string[] = [];
        if (required.linkedin && balance.linkedin < required.linkedin) {
          missing.push('LinkedIn');
        }
        if (required.google && balance.google < required.google) {
          missing.push('Google');
        }
        if (required.youtube && balance.youtube < required.youtube) {
          missing.push('YouTube');
        }

        res.status(402).json({
          error: 'INSUFFICIENT_CREDITS',
          message: `Insufficient credits. Missing: ${missing.join(', ')}`,
          required,
          current: balance,
          action: 'purchase_credits'
        });
        return;
      }

      next();
    } catch (error) {
      res.status(500).json({ error: 'Failed to check credits' });
    }
  };
};

// Middleware to check if user has any active subscription or credits
export const requireActiveAccount = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    if (!req.userId) {
      res.status(401).json({ error: 'Authentication required' });
      return;
    }

    const { query } = await import('../config/database.js');
    
    // Check if user has credits or active subscription
    const userResult = await query(
      `SELECT 
        linkedin_credits, google_credits, youtube_credits,
        plan, payment_status,
        (SELECT COUNT(*) FROM subscriptions WHERE user_id = $1 AND status = 'active' AND (ends_at IS NULL OR ends_at > NOW())) as active_subscriptions
       FROM users WHERE id = $1`,
      [req.userId]
    );

    if (userResult.rows.length === 0) {
      res.status(404).json({ error: 'User not found' });
      return;
    }

    const user = userResult.rows[0];
    const totalCredits = user.linkedin_credits + user.google_credits + user.youtube_credits;
    const hasActiveSubscription = parseInt(user.active_subscriptions) > 0;

    // Free plan users need credits to continue
    if (user.plan === 'free' && totalCredits === 0 && !hasActiveSubscription) {
      res.status(402).json({
        error: 'NO_CREDITS_OR_SUBSCRIPTION',
        message: 'You have no credits remaining. Please purchase credits or upgrade your plan.',
        action: 'purchase_required'
      });
      return;
    }

    // Check payment status for paid plans
    if (user.plan !== 'free' && user.payment_status === 'past_due') {
      res.status(402).json({
        error: 'PAYMENT_PAST_DUE',
        message: 'Your subscription payment is past due. Please update your payment method.',
        action: 'update_payment'
      });
      return;
    }

    next();
  } catch (error) {
    res.status(500).json({ error: 'Failed to verify account status' });
  }
};

