// Credit Management Utilities

import { query } from '../config/database.js';

export interface CreditDeduction {
  linkedin?: number;
  google?: number;
  youtube?: number;
}

export interface CreditBalance {
  linkedin: number;
  google: number;
  youtube: number;
}

// Check if user has sufficient credits
export const hasSufficientCredits = async (
  userId: string,
  required: CreditDeduction
): Promise<boolean> => {
  const result = await query(
    'SELECT linkedin_credits, google_credits, youtube_credits FROM users WHERE id = $1',
    [userId]
  );

  if (result.rows.length === 0) {
    return false;
  }

  const credits = result.rows[0];

  if (required.linkedin && credits.linkedin_credits < required.linkedin) {
    return false;
  }
  if (required.google && credits.google_credits < required.google) {
    return false;
  }
  if (required.youtube && credits.youtube_credits < required.youtube) {
    return false;
  }

  return true;
};

// Deduct credits and log history
export const deductCredits = async (
  userId: string,
  deduction: CreditDeduction,
  referenceId?: string,
  description?: string
): Promise<CreditBalance> => {
  // Get current balance
  const currentResult = await query(
    'SELECT linkedin_credits, google_credits, youtube_credits FROM users WHERE id = $1',
    [userId]
  );

  if (currentResult.rows.length === 0) {
    throw new Error('User not found');
  }

  const current = currentResult.rows[0];
  const updates: string[] = [];
  const values: any[] = [];
  let paramIndex = 1;

  // Build update query
  if (deduction.linkedin) {
    if (current.linkedin_credits < deduction.linkedin) {
      throw new Error('INSUFFICIENT_LINKEDIN_CREDITS');
    }
    updates.push(`linkedin_credits = linkedin_credits - $${paramIndex++}`);
    values.push(deduction.linkedin);
    
    // Log history
    await query(
      `INSERT INTO credit_history (user_id, type, credit_type, amount, balance_before, balance_after, reference_id, description)
       VALUES ($1, 'usage', 'linkedin', $2, $3, $4, $5, $6)`,
      [
        userId,
        -deduction.linkedin,
        current.linkedin_credits,
        current.linkedin_credits - deduction.linkedin,
        referenceId || null,
        description || 'Credit usage'
      ]
    );
  }

  if (deduction.google) {
    if (current.google_credits < deduction.google) {
      throw new Error('INSUFFICIENT_GOOGLE_CREDITS');
    }
    updates.push(`google_credits = google_credits - $${paramIndex++}`);
    values.push(deduction.google);
    
    await query(
      `INSERT INTO credit_history (user_id, type, credit_type, amount, balance_before, balance_after, reference_id, description)
       VALUES ($1, 'usage', 'google', $2, $3, $4, $5, $6)`,
      [
        userId,
        -deduction.google,
        current.google_credits,
        current.google_credits - deduction.google,
        referenceId || null,
        description || 'Credit usage'
      ]
    );
  }

  if (deduction.youtube) {
    if (current.youtube_credits < deduction.youtube) {
      throw new Error('INSUFFICIENT_YOUTUBE_CREDITS');
    }
    updates.push(`youtube_credits = youtube_credits - $${paramIndex++}`);
    values.push(deduction.youtube);
    
    await query(
      `INSERT INTO credit_history (user_id, type, credit_type, amount, balance_before, balance_after, reference_id, description)
       VALUES ($1, 'usage', 'youtube', $2, $3, $4, $5, $6)`,
      [
        userId,
        -deduction.youtube,
        current.youtube_credits,
        current.youtube_credits - deduction.youtube,
        referenceId || null,
        description || 'Credit usage'
      ]
    );
  }

  if (updates.length === 0) {
    return {
      linkedin: current.linkedin_credits,
      google: current.google_credits,
      youtube: current.youtube_credits
    };
  }

  values.push(userId);
  await query(
    `UPDATE users SET ${updates.join(', ')} WHERE id = $${paramIndex}`,
    values
  );

  // Get updated balance
  const updatedResult = await query(
    'SELECT linkedin_credits, google_credits, youtube_credits FROM users WHERE id = $1',
    [userId]
  );

  return {
    linkedin: updatedResult.rows[0].linkedin_credits,
    google: updatedResult.rows[0].google_credits,
    youtube: updatedResult.rows[0].youtube_credits
  };
};

// Add credits (from purchase or bonus)
export const addCredits = async (
  userId: string,
  credits: CreditDeduction,
  type: 'purchase' | 'bonus' | 'refund' = 'purchase',
  transactionId?: string,
  description?: string
): Promise<CreditBalance> => {
  const currentResult = await query(
    'SELECT linkedin_credits, google_credits, youtube_credits FROM users WHERE id = $1',
    [userId]
  );

  if (currentResult.rows.length === 0) {
    throw new Error('User not found');
  }

  const current = currentResult.rows[0];
  const updates: string[] = [];
  const values: any[] = [];
  let paramIndex = 1;

  if (credits.linkedin) {
    updates.push(`linkedin_credits = linkedin_credits + $${paramIndex++}`);
    values.push(credits.linkedin);
    
    await query(
      `INSERT INTO credit_history (user_id, transaction_id, type, credit_type, amount, balance_before, balance_after, description)
       VALUES ($1, $2, $3, 'linkedin', $4, $5, $6, $7)`,
      [
        userId,
        transactionId || null,
        type,
        credits.linkedin,
        current.linkedin_credits,
        current.linkedin_credits + credits.linkedin,
        description || 'Credits added'
      ]
    );
  }

  if (credits.google) {
    updates.push(`google_credits = google_credits + $${paramIndex++}`);
    values.push(credits.google);
    
    await query(
      `INSERT INTO credit_history (user_id, transaction_id, type, credit_type, amount, balance_before, balance_after, description)
       VALUES ($1, $2, $3, 'google', $4, $5, $6, $7)`,
      [
        userId,
        transactionId || null,
        type,
        credits.google,
        current.google_credits,
        current.google_credits + credits.google,
        description || 'Credits added'
      ]
    );
  }

  if (credits.youtube) {
    updates.push(`youtube_credits = youtube_credits + $${paramIndex++}`);
    values.push(credits.youtube);
    
    await query(
      `INSERT INTO credit_history (user_id, transaction_id, type, credit_type, amount, balance_before, balance_after, description)
       VALUES ($1, $2, $3, 'youtube', $4, $5, $6, $7)`,
      [
        userId,
        transactionId || null,
        type,
        credits.youtube,
        current.youtube_credits,
        current.youtube_credits + credits.youtube,
        description || 'Credits added'
      ]
    );
  }

  if (updates.length === 0) {
    return {
      linkedin: current.linkedin_credits,
      google: current.google_credits,
      youtube: current.youtube_credits
    };
  }

  values.push(userId);
  await query(
    `UPDATE users SET ${updates.join(', ')} WHERE id = $${paramIndex}`,
    values
  );

  const updatedResult = await query(
    'SELECT linkedin_credits, google_credits, youtube_credits FROM users WHERE id = $1',
    [userId]
  );

  return {
    linkedin: updatedResult.rows[0].linkedin_credits,
    google: updatedResult.rows[0].google_credits,
    youtube: updatedResult.rows[0].youtube_credits
  };
};

// Get credit balance
export const getCreditBalance = async (userId: string): Promise<CreditBalance> => {
  const result = await query(
    'SELECT linkedin_credits, google_credits, youtube_credits FROM users WHERE id = $1',
    [userId]
  );

  if (result.rows.length === 0) {
    throw new Error('User not found');
  }

  return {
    linkedin: result.rows[0].linkedin_credits,
    google: result.rows[0].google_credits,
    youtube: result.rows[0].youtube_credits
  };
};

// Get credit history
export const getCreditHistory = async (
  userId: string,
  limit: number = 50,
  creditType?: string
) => {
  let queryText = `
    SELECT * FROM credit_history 
    WHERE user_id = $1
  `;
  const params: any[] = [userId];
  let paramIndex = 2;

  if (creditType) {
    queryText += ` AND credit_type = $${paramIndex++}`;
    params.push(creditType);
  }

  queryText += ` ORDER BY created_at DESC LIMIT $${paramIndex}`;
  params.push(limit);

  const result = await query(queryText, params);
  return result.rows;
};

