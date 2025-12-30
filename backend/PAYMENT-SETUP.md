# 💳 Payment System Setup Guide

## Overview

Complete payment system with:
- ✅ **Free Plan** - Users get 50 credits each (LinkedIn, Google, YouTube) on signup
- ✅ **Credit Purchase** - Buy credits when free credits finish
- ✅ **Subscription Plans** - Pro & Enterprise with monthly/yearly billing
- ✅ **Payment Methods** - Support for Stripe, PayPal, Razorpay (structure ready)
- ✅ **Credit Tracking** - Complete history of all credit usage and purchases
- ✅ **Auto Credit Deduction** - Credits automatically deducted on searches

---

## 🗄️ Database Tables

### Payment Tables Created:
1. **payment_methods** - Store user payment methods (cards, PayPal, etc.)
2. **subscriptions** - User subscription details
3. **transactions** - All payment transactions
4. **credit_packages** - Predefined credit packages for purchase
5. **credit_history** - Complete audit trail of credit usage

### Updated Tables:
- **users** - Added payment-related fields (subscription_id, payment_status, etc.)

---

## 🚀 Setup Instructions

### Step 1: Run Database Migration

```bash
cd backend
npm run db:migrate
```

This will create all payment tables and insert default credit packages.

### Step 2: Configure Payment Gateway (Choose One)

#### Option A: Stripe (Recommended)

1. **Get Stripe Keys:**
   - Sign up at [stripe.com](https://stripe.com)
   - Go to Developers → API Keys
   - Copy **Publishable Key** and **Secret Key**

2. **Add to `.env`:**
   ```env
   STRIPE_SECRET_KEY=sk_test_...
   STRIPE_PUBLISHABLE_KEY=pk_test_...
   STRIPE_WEBHOOK_SECRET=whsec_... # For webhooks
   ```

3. **Install Stripe SDK:**
   ```bash
   npm install stripe
   ```

#### Option B: PayPal

1. **Get PayPal Credentials:**
   - Go to [PayPal Developer](https://developer.paypal.com)
   - Create app and get Client ID & Secret

2. **Add to `.env`:**
   ```env
   PAYPAL_CLIENT_ID=...
   PAYPAL_CLIENT_SECRET=...
   PAYPAL_MODE=sandbox # or 'live'
   ```

3. **Install PayPal SDK:**
   ```bash
   npm install @paypal/checkout-server-sdk
   ```

#### Option C: Razorpay (India)

1. **Get Razorpay Keys:**
   - Sign up at [razorpay.com](https://razorpay.com)
   - Get Key ID & Secret

2. **Add to `.env`:**
   ```env
   RAZORPAY_KEY_ID=...
   RAZORPAY_KEY_SECRET=...
   ```

3. **Install Razorpay SDK:**
   ```bash
   npm install razorpay
   ```

---

## 📡 API Endpoints

### Payment Methods
```
GET    /api/payment/methods              # Get user's payment methods
POST   /api/payment/methods              # Add payment method
PATCH  /api/payment/methods/:id/default  # Set default method
DELETE /api/payment/methods/:id          # Delete payment method
```

### Credits
```
GET    /api/payment/credits              # Get credit balance
GET    /api/payment/credits/history      # Get credit history
GET    /api/payment/packages              # Get available credit packages
POST   /api/payment/credits/purchase     # Purchase credits
```

### Subscriptions
```
GET    /api/payment/subscription         # Get current subscription
POST   /api/payment/subscription/upgrade # Upgrade/downgrade plan
```

### Transactions
```
GET    /api/payment/transactions         # Get transaction history
```

---

## 💰 Credit Packages (Pre-configured)

| Package | LinkedIn | Google | YouTube | Price |
|---------|----------|--------|---------|-------|
| Starter Pack | 50 | 50 | 50 | $9.99 |
| Professional Pack | 200 | 200 | 200 | $29.99 |
| Enterprise Pack | 500 | 500 | 500 | $69.99 |
| LinkedIn Focus | 100 | 0 | 0 | $14.99 |
| Google Focus | 0 | 100 | 0 | $14.99 |
| YouTube Focus | 0 | 0 | 100 | $14.99 |

---

## 🔄 User Flow

### 1. New User Signup
- User registers → Gets **50 credits each** (free plan)
- Can use credits for searches

### 2. Credits Running Low
- When credits finish → User sees "Purchase Credits" prompt
- Can buy credit packages or upgrade plan

### 3. Credit Purchase Flow
```
User clicks "Buy Credits" 
→ Selects package 
→ Selects payment method 
→ Payment processed 
→ Credits added to account 
→ Transaction recorded
```

### 4. Subscription Flow
```
User clicks "Upgrade Plan"
→ Selects plan (Pro/Enterprise)
→ Selects billing (Monthly/Yearly)
→ Payment processed
→ Subscription created
→ Welcome credits added
```

---

## 🔧 Integration with Payment Gateway

### Current Status: **Structure Ready, Payment Gateway Pending**

The code has placeholder for payment processing. You need to integrate actual payment gateway.

### Example: Stripe Integration

**Update `backend/src/routes/payment.routes.ts`:**

```typescript
// Replace the payment processing section with:

import Stripe from 'stripe';
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

// In the purchase credits route:
const paymentIntent = await stripe.paymentIntents.create({
  amount: Math.round(pkg.price * 100), // Convert to cents
  currency: pkg.currency.toLowerCase(),
  payment_method: paymentMethod.external_id,
  confirm: true,
  return_url: `${process.env.FRONTEND_URL}/payment/success`
});

if (paymentIntent.status === 'succeeded') {
  // Add credits
  await addCredits(...);
  // Update transaction
  await query('UPDATE transactions SET status = $1, provider_transaction_id = $2 WHERE id = $3',
    ['completed', paymentIntent.id, transaction.id]);
}
```

---

## 🛡️ Credit Deduction Middleware

### Automatic Credit Checking

All discovery/search endpoints automatically:
1. Check if user has sufficient credits
2. Deduct credits before processing
3. Log credit usage in history
4. Return error if insufficient credits

**Example:**
```typescript
router.post('/discovery/youtube/channels',
  requireCredits({ youtube: 5 }), // Requires 5 YouTube credits
  asyncHandler(async (req, res) => {
    // Credits already deducted by middleware
    // Process search...
  })
);
```

---

## 📊 Credit History Tracking

Every credit action is logged:
- **Purchase** - When credits are bought
- **Usage** - When credits are used for searches
- **Bonus** - Welcome credits, referral bonuses
- **Refund** - If credits are refunded
- **Expiry** - If credits expire (future feature)

**Query credit history:**
```typescript
GET /api/payment/credits/history?type=usage&limit=50
```

---

## 💡 Free Plan Logic

### Free Plan Users:
- ✅ Get 50 credits each on signup
- ✅ Can use all features (limited by credits)
- ✅ Must purchase credits when credits finish
- ✅ Can upgrade to Pro/Enterprise anytime

### When Credits Finish:
- User sees "Insufficient Credits" error
- Prompted to purchase credits or upgrade
- Cannot perform searches until credits added

---

## 🎯 Subscription Plans

### Pro Plan
- **Monthly:** $29.99/month
- **Yearly:** $299.99/year
- **Credits:** 200 each (LinkedIn, Google, YouTube) per month
- **Features:** All free features + advanced analytics

### Enterprise Plan
- **Monthly:** $99.99/month
- **Yearly:** $999.99/year
- **Credits:** 1000 each per month
- **Features:** All Pro features + priority support + API access

---

## 🔐 Security Notes

1. **Never store full card numbers** - Only last 4 digits
2. **Use payment provider tokens** - Store external_id, not actual card data
3. **HTTPS required** - All payment endpoints must use HTTPS
4. **Webhook verification** - Verify webhooks from payment providers
5. **Rate limiting** - Limit payment attempts to prevent abuse

---

## 📝 Environment Variables

Add to `backend/.env`:

```env
# Payment Gateway (Choose one)
STRIPE_SECRET_KEY=sk_test_...
STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...

# OR PayPal
PAYPAL_CLIENT_ID=...
PAYPAL_CLIENT_SECRET=...
PAYPAL_MODE=sandbox

# OR Razorpay
RAZORPAY_KEY_ID=...
RAZORPAY_KEY_SECRET=...

# Payment Settings
PAYMENT_SUCCESS_URL=http://localhost:5173/payment/success
PAYMENT_CANCEL_URL=http://localhost:5173/payment/cancel
```

---

## ✅ Testing

### Test Credit Purchase Flow:
1. Create test user
2. Use all free credits
3. Try to search → Should get "Insufficient Credits" error
4. Purchase credit package
5. Verify credits added
6. Try search again → Should work

### Test Subscription:
1. Upgrade to Pro plan
2. Verify subscription created
3. Verify welcome credits added
4. Check subscription status

---

## 🚨 Important Notes

1. **Payment Gateway Integration Required** - Currently has structure but needs actual gateway integration
2. **Webhook Handling** - Set up webhooks for payment confirmations
3. **Refund Logic** - Add refund handling if needed
4. **Credit Expiry** - Can add credit expiry logic later
5. **Invoice Generation** - Can add invoice PDF generation

---

## 📚 Next Steps

1. ✅ Database schema created
2. ✅ API endpoints created
3. ✅ Credit management utilities created
4. ⏳ **Integrate payment gateway** (Stripe/PayPal/Razorpay)
5. ⏳ **Add webhook handlers** for payment confirmations
6. ⏳ **Add invoice generation**
7. ⏳ **Add refund handling**

---

**Payment system structure is complete! Just add your payment gateway integration! 🎉**

