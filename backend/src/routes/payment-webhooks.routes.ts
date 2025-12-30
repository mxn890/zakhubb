import { Router, Response } from 'express';
import { query } from '../config/database.js';
import { asyncHandler } from '../middleware/error.middleware.js';
import { addCredits } from '../utils/credits.js';

const router = Router();

// EasyPaisa Webhook Handler
router.post('/easypaisa', asyncHandler(async (req: any, res: Response) => {
  // TODO: Verify webhook signature from EasyPaisa
  const { orderId, transactionId, status, amount } = req.body;

  // Find transaction
  const transactionResult = await query(
    'SELECT * FROM transactions WHERE id = $1',
    [orderId]
  );

  if (transactionResult.rows.length === 0) {
    res.status(404).json({ error: 'Transaction not found' });
    return;
  }

  const transaction = transactionResult.rows[0];

  if (status === 'success' || status === 'completed') {
    // Update transaction
    await query(
      `UPDATE transactions SET 
       status = 'completed', 
       provider_transaction_id = $1,
       invoice_url = $2
       WHERE id = $3`,
      [transactionId, null, transaction.id]
    );

    // Parse credits
    const credits = typeof transaction.credits_added === 'string' 
      ? JSON.parse(transaction.credits_added) 
      : transaction.credits_added;

    // Add credits to user
    await addCredits(
      transaction.user_id,
      credits,
      'purchase',
      transaction.id,
      `Purchased via EasyPaisa`
    );

    // Update user's total spent
    await query(
      'UPDATE users SET total_spent = total_spent + $1, last_payment_date = CURRENT_TIMESTAMP WHERE id = $2',
      [transaction.amount, transaction.user_id]
    );
  } else {
    // Payment failed
    await query(
      'UPDATE transactions SET status = $1, error_message = $2 WHERE id = $3',
      ['failed', `Payment failed: ${status}`, transaction.id]
    );
  }

  res.json({ received: true });
}));

// Safepay Webhook Handler
router.post('/safepay', asyncHandler(async (req: any, res: Response) => {
  // TODO: Verify webhook signature from Safepay
  const { reference_id, transaction_id, state, amount } = req.body;

  // Find transaction
  const transactionResult = await query(
    'SELECT * FROM transactions WHERE id = $1',
    [reference_id]
  );

  if (transactionResult.rows.length === 0) {
    res.status(404).json({ error: 'Transaction not found' });
    return;
  }

  const transaction = transactionResult.rows[0];

  if (state === 'chargable' || state === 'completed') {
    // Update transaction
    await query(
      `UPDATE transactions SET 
       status = 'completed', 
       provider_transaction_id = $1
       WHERE id = $2`,
      [transaction_id, transaction.id]
    );

    // Parse credits
    const credits = typeof transaction.credits_added === 'string' 
      ? JSON.parse(transaction.credits_added) 
      : transaction.credits_added;

    // Add credits to user
    await addCredits(
      transaction.user_id,
      credits,
      'purchase',
      transaction.id,
      `Purchased via Safepay`
    );

    // Update user's total spent
    await query(
      'UPDATE users SET total_spent = total_spent + $1, last_payment_date = CURRENT_TIMESTAMP WHERE id = $2',
      [transaction.amount, transaction.user_id]
    );
  } else {
    // Payment failed
    await query(
      'UPDATE transactions SET status = $1, error_message = $2 WHERE id = $3',
      ['failed', `Payment failed: ${state}`, transaction.id]
    );
  }

  res.json({ received: true });
}));

export default router;

