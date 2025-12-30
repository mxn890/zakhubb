import { Router, Response } from 'express';
import { body } from 'express-validator';
import { query } from '../config/database.js';
import { authenticate, AuthRequest } from '../middleware/auth.middleware.js';
import { validate } from '../middleware/validation.middleware.js';
import { asyncHandler } from '../middleware/error.middleware.js';
import { addCredits, getCreditBalance, getCreditHistory } from '../utils/credits.js';

const router = Router();
router.use(authenticate);

// Get available credit packages
router.get('/packages', asyncHandler(async (req: AuthRequest, res: Response) => {
  const result = await query(
    `SELECT id, name, description, credits, price, currency, plan_required
     FROM credit_packages 
     WHERE is_active = true
     ORDER BY price ASC`
  );

  const packages = result.rows.map(pkg => ({
    id: pkg.id,
    name: pkg.name,
    description: pkg.description,
    credits: pkg.credits,
    price: parseFloat(pkg.price),
    currency: pkg.currency,
    planRequired: pkg.plan_required
  }));

  res.json(packages);
}));

// Get user's credit balance
router.get('/credits', asyncHandler(async (req: AuthRequest, res: Response) => {
  const balance = await getCreditBalance(req.userId!);
  res.json(balance);
}));

// Get credit history
router.get('/credits/history', asyncHandler(async (req: AuthRequest, res: Response) => {
  const { type, limit = 50 } = req.query;
  
  const history = await getCreditHistory(
    req.userId!,
    parseInt(limit as string),
    type as string
  );

  res.json(history);
}));

// Add payment method
router.post(
  '/methods',
  validate([
    body('type').isIn(['card', 'paypal', 'bank_transfer', 'crypto', 'mobile_wallet', 'easypaisa', 'safepay']).withMessage('Invalid payment type'),
    body('provider').isIn(['stripe', 'paypal', 'razorpay', 'easypaisa', 'safepay', 'manual']).withMessage('Invalid provider')
  ]),
  asyncHandler(async (req: AuthRequest, res: Response) => {
    const {
      type,
      provider,
      lastFour,
      brand,
      expiryMonth,
      expiryYear,
      isDefault,
      externalId,
      metadata
    } = req.body;

    // If setting as default, unset other defaults
    if (isDefault) {
      await query(
        'UPDATE payment_methods SET is_default = false WHERE user_id = $1',
        [req.userId]
      );
    }

    const result = await query(
      `INSERT INTO payment_methods (
        user_id, type, provider, last_four, brand, 
        expiry_month, expiry_year, is_default, external_id, metadata
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
      RETURNING *`,
      [
        req.userId,
        type,
        provider,
        lastFour || null,
        brand || null,
        expiryMonth || null,
        expiryYear || null,
        isDefault || false,
        externalId || null,
        metadata ? JSON.stringify(metadata) : null
      ]
    );

    const paymentMethod = result.rows[0];

    // Update user's default payment method if set
    if (isDefault) {
      await query(
        'UPDATE users SET default_payment_method_id = $1 WHERE id = $2',
        [paymentMethod.id, req.userId]
      );
    }

    res.status(201).json({
      id: paymentMethod.id,
      type: paymentMethod.type,
      provider: paymentMethod.provider,
      lastFour: paymentMethod.last_four,
      brand: paymentMethod.brand,
      isDefault: paymentMethod.is_default,
      isActive: paymentMethod.is_active
    });
  })
);

// Get user's payment methods
router.get('/methods', asyncHandler(async (req: AuthRequest, res: Response) => {
  const result = await query(
    `SELECT id, type, provider, last_four, brand, expiry_month, expiry_year, 
            is_default, is_active, created_at
     FROM payment_methods
     WHERE user_id = $1 AND is_active = true
     ORDER BY is_default DESC, created_at DESC`,
    [req.userId]
  );

  const methods = result.rows.map(method => ({
    id: method.id,
    type: method.type,
    provider: method.provider,
    lastFour: method.last_four,
    brand: method.brand,
    expiryMonth: method.expiry_month,
    expiryYear: method.expiry_year,
    isDefault: method.is_default,
    isActive: method.is_active,
    createdAt: method.created_at
  }));

  res.json(methods);
}));

// Set default payment method
router.patch('/methods/:id/default', asyncHandler(async (req: AuthRequest, res: Response) => {
  const { id } = req.params;

  // Verify ownership
  const check = await query(
    'SELECT id FROM payment_methods WHERE id = $1 AND user_id = $2',
    [id, req.userId]
  );

  if (check.rows.length === 0) {
    res.status(404).json({ error: 'Payment method not found' });
    return;
  }

  // Unset all defaults
  await query(
    'UPDATE payment_methods SET is_default = false WHERE user_id = $1',
    [req.userId]
  );

  // Set this as default
  await query(
    'UPDATE payment_methods SET is_default = true WHERE id = $1',
    [id]
  );

  // Update user record
  await query(
    'UPDATE users SET default_payment_method_id = $1 WHERE id = $2',
    [id, req.userId]
  );

  res.json({ message: 'Default payment method updated' });
}));

// Delete payment method
router.delete('/methods/:id', asyncHandler(async (req: AuthRequest, res: Response) => {
  const { id } = req.params;

  await query(
    'UPDATE payment_methods SET is_active = false WHERE id = $1 AND user_id = $2',
    [id, req.userId]
  );

  res.json({ message: 'Payment method deleted' });
}));

// Purchase credits (Create transaction - actual payment processing will be added later)
router.post(
  '/credits/purchase',
  validate([
    body('packageId').notEmpty().withMessage('Package ID is required'),
    body('paymentMethodId').notEmpty().withMessage('Payment method ID is required')
  ]),
  asyncHandler(async (req: AuthRequest, res: Response) => {
    const { packageId, paymentMethodId, providerTransactionId } = req.body;

    // Get package details
    const packageResult = await query(
      'SELECT * FROM credit_packages WHERE id = $1 AND is_active = true',
      [packageId]
    );

    if (packageResult.rows.length === 0) {
      res.status(404).json({ error: 'Credit package not found' });
      return;
    }

    const pkg = packageResult.rows[0];

    // Verify payment method belongs to user
    const paymentMethodCheck = await query(
      'SELECT id FROM payment_methods WHERE id = $1 AND user_id = $2 AND is_active = true',
      [paymentMethodId, req.userId]
    );

    if (paymentMethodCheck.rows.length === 0) {
      res.status(404).json({ error: 'Payment method not found' });
      return;
    }

    // Get payment method and user info
    const paymentMethod = await query(
      'SELECT provider FROM payment_methods WHERE id = $1',
      [paymentMethodId]
    );
    const provider = paymentMethod.rows[0]?.provider || 'easypaisa'; // Default to easypaisa
    
    // Get user info for payment gateway
    const userInfo = await query(
      'SELECT name, email FROM users WHERE id = $1',
      [req.userId]
    );
    const user = userInfo.rows[0];

    // Create transaction record
    const transactionResult = await query(
      `INSERT INTO transactions (
        user_id, payment_method_id, type, amount, currency, status,
        provider, provider_transaction_id, credits_added, description
      ) VALUES ($1, $2, 'credit_purchase', $3, $4, 'pending', $5, $6, $7, $8)
      RETURNING *`,
      [
        req.userId,
        paymentMethodId,
        pkg.price,
        pkg.currency,
        provider,
        providerTransactionId || null,
        JSON.stringify(pkg.credits),
        `Purchase: ${pkg.name}`
      ]
    );

    const transaction = transactionResult.rows[0];

    // Call actual payment gateway based on payment method provider
    let paymentSuccess = false;
    let redirectUrl: string | null = null;
    
    // TODO: Uncomment and implement actual payment gateway calls when you get credentials:
    
    if (provider === 'easypaisa') {
      // EasyPaisa Payment Integration
      const { createEasyPaisaPayment } = await import('../utils/easypaisa');
      const easypaisaConfig = {
        merchantId: process.env.EASYPAISA_MERCHANT_ID!,
        storeId: process.env.EASYPAISA_STORE_ID!,
        hashKey: process.env.EASYPAISA_HASH_KEY!,
        apiKey: process.env.EASYPAISA_API_KEY!
      };
      
      // Check if credentials are configured
      if (easypaisaConfig.merchantId && easypaisaConfig.storeId) {
        const paymentResult = await createEasyPaisaPayment(easypaisaConfig, {
          orderId: transaction.id,
          amount: pkg.price,
          description: `Purchase: ${pkg.name}`,
          customerName: user.name,
          customerEmail: user.email,
          customerPhone: '', // Add phone field to users table if needed
          returnUrl: `${process.env.FRONTEND_URL || 'http://localhost:5173'}/payment/success?transactionId=${transaction.id}`
        });
        redirectUrl = paymentResult.redirectUrl;
        // For EasyPaisa, payment is processed on their site, so we return redirect URL
        // Payment success will be confirmed via webhook
        if (redirectUrl) {
          res.json({
            message: 'Redirect to payment gateway',
            redirectUrl,
            transactionId: transaction.id,
            requiresRedirect: true
          });
          return;
        }
      } else {
        // Credentials not configured, simulate for testing
        paymentSuccess = true;
      }
    } else if (provider === 'safepay') {
      // Safepay Payment Integration
      const { createSafepayPayment } = await import('../utils/safepay');
      const safepayConfig = {
        apiKey: process.env.SAFEPAY_API_KEY!,
        secretKey: process.env.SAFEPAY_SECRET_KEY!,
        environment: (process.env.SAFEPAY_ENVIRONMENT || 'sandbox') as 'sandbox' | 'production'
      };
      
      // Check if credentials are configured
      if (safepayConfig.apiKey && safepayConfig.secretKey) {
        const paymentResult = await createSafepayPayment(safepayConfig, {
          amount: pkg.price,
          currency: 'PKR',
          orderId: transaction.id,
          customerName: user.name,
          customerEmail: user.email,
          returnUrl: `${process.env.FRONTEND_URL || 'http://localhost:5173'}/payment/success?transactionId=${transaction.id}`,
          cancelUrl: `${process.env.FRONTEND_URL || 'http://localhost:5173'}/payment/cancel?transactionId=${transaction.id}`,
          description: `Purchase: ${pkg.name}`
        });
        redirectUrl = paymentResult.redirectUrl;
        // For Safepay, payment is processed on their site, so we return redirect URL
        if (redirectUrl) {
          res.json({
            message: 'Redirect to payment gateway',
            redirectUrl,
            transactionId: transaction.id,
            requiresRedirect: true
          });
          return;
        }
      } else {
        // Credentials not configured, simulate for testing
        paymentSuccess = true;
      }
    } else {
      // Other providers (Stripe, PayPal, etc.) - handle inline payment
      // For now, simulate success
      paymentSuccess = true;
    }
    
    // If no redirect needed (or testing), process payment directly

    if (paymentSuccess) {
      // Update transaction status
      await query(
        'UPDATE transactions SET status = $1 WHERE id = $2',
        ['completed', transaction.id]
      );

      // Parse credits from JSONB if needed
      const credits = typeof pkg.credits === 'string' ? JSON.parse(pkg.credits) : pkg.credits;

      // Add credits to user
      await addCredits(
        req.userId!,
        credits,
        'purchase',
        transaction.id,
        `Purchased: ${pkg.name}`
      );

      // Update user's total spent
      await query(
        'UPDATE users SET total_spent = total_spent + $1, last_payment_date = CURRENT_TIMESTAMP WHERE id = $2',
        [pkg.price, req.userId]
      );

      res.json({
        message: 'Credits purchased successfully',
        transactionId: transaction.id,
        creditsAdded: credits
      });
    } else {
      // Payment failed
      await query(
        'UPDATE transactions SET status = $1, error_message = $2 WHERE id = $3',
        ['failed', 'Payment processing failed', transaction.id]
      );

      res.status(402).json({
        error: 'PAYMENT_FAILED',
        message: 'Payment processing failed. Please try again.',
        transactionId: transaction.id
      });
    }
  })
);

// Get user's transactions
router.get('/transactions', asyncHandler(async (req: AuthRequest, res: Response) => {
  const { limit = 50, status } = req.query;

  let queryText = `
    SELECT id, type, amount, currency, status, provider, description,
           credits_added, invoice_url, receipt_url, created_at
    FROM transactions
    WHERE user_id = $1
  `;
  const params: any[] = [req.userId];
  let paramIndex = 2;

  if (status) {
    queryText += ` AND status = $${paramIndex++}`;
    params.push(status);
  }

  queryText += ` ORDER BY created_at DESC LIMIT $${paramIndex}`;
  params.push(parseInt(limit as string));

  const result = await query(queryText, params);

  const transactions = result.rows.map(tx => ({
    id: tx.id,
    type: tx.type,
    amount: parseFloat(tx.amount),
    currency: tx.currency,
    status: tx.status,
    provider: tx.provider,
    description: tx.description,
    creditsAdded: tx.credits_added,
    invoiceUrl: tx.invoice_url,
    receiptUrl: tx.receipt_url,
    createdAt: tx.created_at
  }));

  res.json(transactions);
}));

// Get subscription details
router.get('/subscription', asyncHandler(async (req: AuthRequest, res: Response) => {
  const result = await query(
    `SELECT s.*, pm.type as payment_method_type, pm.last_four
     FROM subscriptions s
     LEFT JOIN payment_methods pm ON s.payment_method_id = pm.id
     WHERE s.user_id = $1 AND s.status = 'active'
     ORDER BY s.created_at DESC
     LIMIT 1`,
    [req.userId]
  );

  if (result.rows.length === 0) {
    res.json({ 
      hasSubscription: false,
      plan: 'free'
    });
    return;
  }

  const sub = result.rows[0];
  res.json({
    hasSubscription: true,
    id: sub.id,
    plan: sub.plan,
    status: sub.status,
    billingCycle: sub.billing_cycle,
    amount: parseFloat(sub.amount),
    currency: sub.currency,
    startsAt: sub.starts_at,
    endsAt: sub.ends_at,
    autoRenew: sub.auto_renew,
    paymentMethod: {
      type: sub.payment_method_type,
      lastFour: sub.last_four
    }
  });
}));

// Upgrade/Downgrade subscription
router.post(
  '/subscription/upgrade',
  validate([
    body('plan').isIn(['free', 'pro', 'enterprise']).withMessage('Invalid plan'),
    body('billingCycle').isIn(['monthly', 'yearly']).withMessage('Invalid billing cycle')
  ]),
  asyncHandler(async (req: AuthRequest, res: Response) => {
    const { plan, billingCycle, paymentMethodId } = req.body;

    // Get user's current plan
    const userResult = await query(
      'SELECT plan FROM users WHERE id = $1',
      [req.userId]
    );

    const currentPlan = userResult.rows[0]?.plan || 'free';

    // Plan pricing (you can move this to a config file)
    const pricing: Record<string, Record<string, number>> = {
      pro: { monthly: 29.99, yearly: 299.99 },
      enterprise: { monthly: 99.99, yearly: 999.99 }
    };

    if (plan === 'free') {
      // Downgrade to free
      await query(
        `UPDATE subscriptions SET status = 'cancelled', cancelled_at = CURRENT_TIMESTAMP 
         WHERE user_id = $1 AND status = 'active'`,
        [req.userId]
      );

      await query(
        'UPDATE users SET plan = $1 WHERE id = $2',
        ['free', req.userId]
      );

      res.json({ message: 'Downgraded to free plan' });
      return;
    }

    const amount = pricing[plan]?.[billingCycle];
    if (!amount) {
      res.status(400).json({ error: 'Invalid plan or billing cycle' });
      return;
    }

    // Cancel existing subscription
    await query(
      `UPDATE subscriptions SET status = 'cancelled', cancelled_at = CURRENT_TIMESTAMP 
       WHERE user_id = $1 AND status = 'active'`,
      [req.userId]
    );

    // Create new subscription
    const intervalUnit = billingCycle === 'monthly' ? 'month' : 'year';
    const intervalValue = `1 ${intervalUnit}`;
    const subscriptionResult = await query(
      `INSERT INTO subscriptions (
        user_id, plan, status, payment_method_id, billing_cycle,
        amount, currency, starts_at, ends_at, auto_renew
      ) VALUES ($1, $2, 'active', $3, $4, $5, 'USD', CURRENT_TIMESTAMP, 
                CURRENT_TIMESTAMP + INTERVAL '${intervalValue}', true)
      RETURNING *`,
      [req.userId, plan, paymentMethodId, billingCycle, amount]
    );

    // Create transaction
    await query(
      `INSERT INTO transactions (
        user_id, subscription_id, payment_method_id, type, amount, currency, status, provider, description
      ) VALUES ($1, $2, $3, 'subscription', $4, 'USD', 'completed', 'stripe', $5)`,
      [req.userId, subscriptionResult.rows[0].id, paymentMethodId, amount, `Subscription: ${plan} (${billingCycle})`]
    );

    // Update user plan
    await query(
      'UPDATE users SET plan = $1, subscription_id = $2, payment_status = $3 WHERE id = $4',
      [plan, subscriptionResult.rows[0].id, 'active', req.userId]
    );

    // Add credits based on plan
    const planCredits: Record<string, any> = {
      pro: { linkedin: 200, google: 200, youtube: 200 },
      enterprise: { linkedin: 1000, google: 1000, youtube: 1000 }
    };

    if (planCredits[plan]) {
      await addCredits(
        req.userId!,
        planCredits[plan],
        'bonus',
        undefined,
        `Welcome bonus for ${plan} plan`
      );
    }

    res.json({
      message: 'Subscription upgraded successfully',
      plan,
      billingCycle,
      creditsAdded: planCredits[plan]
    });
  })
);

export default router;

