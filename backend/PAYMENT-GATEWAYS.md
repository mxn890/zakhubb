# 💳 Payment Gateway Integration Guide

## Supported Payment Gateways

Your backend supports multiple payment gateways:

1. **EasyPaisa** (Pakistan) - Mobile wallet & online payments
2. **Safepay** (Pakistan) - Online payment gateway
3. **Stripe** (International)
4. **PayPal** (International)
5. **Razorpay** (India)

---

## 🔧 EasyPaisa Integration

### Step 1: Get EasyPaisa Credentials

1. Sign up at [EasyPaisa Developer Portal](https://developer.easypaisa.com.pk/)
2. Create a merchant account
3. Get your credentials:
   - **Merchant ID**
   - **Store ID**
   - **Hash Key**
   - **API Key**

### Step 2: Add to `.env`

```env
EASYPAISA_MERCHANT_ID=your-merchant-id
EASYPAISA_STORE_ID=your-store-id
EASYPAISA_HASH_KEY=your-hash-key
EASYPAISA_API_KEY=your-api-key
EASYPAISA_ENVIRONMENT=sandbox  # or 'production'
```

### Step 3: Enable in Code

The structure is already ready in `backend/src/utils/easypaisa.ts`. You just need to:

1. Uncomment the API calls in `payment.routes.ts`
2. Replace mock implementation with real EasyPaisa API calls

---

## 🔧 Safepay Integration

### Step 1: Get Safepay Credentials

1. Sign up at [Safepay](https://getsafepay.com/)
2. Create a merchant account
3. Get your credentials:
   - **API Key**
   - **Secret Key**

### Step 2: Add to `.env`

```env
SAFEPAY_API_KEY=your-api-key
SAFEPAY_SECRET_KEY=your-secret-key
SAFEPAY_ENVIRONMENT=sandbox  # or 'production'
```

### Step 3: Enable in Code

The structure is already ready in `backend/src/utils/safepay.ts`. You just need to:

1. Uncomment the API calls in `payment.routes.ts`
2. Implement HMAC signature generation
3. Replace mock implementation with real Safepay API calls

---

## 📝 Implementation Steps

### 1. Update Payment Processing

In `backend/src/routes/payment.routes.ts`, find the payment processing section and uncomment the EasyPaisa/Safepay code:

```typescript
// Around line 260-290
if (provider === 'easypaisa') {
  const { createEasyPaisaPayment } = await import('../utils/easypaisa');
  // ... EasyPaisa payment logic
} else if (provider === 'safepay') {
  const { createSafepayPayment } = await import('../utils/safepay');
  // ... Safepay payment logic
}
```

### 2. Implement API Calls

Update the utility files:
- `backend/src/utils/easypaisa.ts` - Add real API calls
- `backend/src/utils/safepay.ts` - Add real API calls

### 3. Add Webhook Handlers

Create webhook endpoints to handle payment confirmations:

```typescript
// backend/src/routes/payment.routes.ts

// EasyPaisa webhook
router.post('/webhooks/easypaisa', asyncHandler(async (req, res) => {
  // Verify webhook signature
  // Update transaction status
  // Add credits to user
}));

// Safepay webhook
router.post('/webhooks/safepay', asyncHandler(async (req, res) => {
  // Verify webhook signature
  // Update transaction status
  // Add credits to user
}));
```

---

## 🧪 Testing

### Sandbox Mode

Both EasyPaisa and Safepay have sandbox/test environments:

**EasyPaisa:**
- Use test credentials from developer portal
- Set `EASYPAISA_ENVIRONMENT=sandbox`

**Safepay:**
- Use sandbox API keys
- Set `SAFEPAY_ENVIRONMENT=sandbox`

### Test Payment Flow

1. User selects payment method (EasyPaisa/Safepay)
2. Frontend calls `/api/payment/credits/purchase`
3. Backend creates payment with gateway
4. User redirected to gateway payment page
5. After payment, user redirected back
6. Webhook confirms payment
7. Credits added to user account

---

## 📚 API Documentation Links

- **EasyPaisa**: https://developer.easypaisa.com.pk/
- **Safepay**: https://docs.getsafepay.com/
- **Stripe**: https://stripe.com/docs/api
- **PayPal**: https://developer.paypal.com/docs/api/overview/

---

## 🔒 Security Notes

1. **Never expose secret keys** in frontend
2. **Verify webhook signatures** before processing
3. **Use HTTPS** in production
4. **Store credentials** in environment variables only
5. **Validate amounts** server-side before processing

---

## ✅ Current Status

✅ **Database schema** - Supports EasyPaisa & Safepay  
✅ **Utility functions** - Structure ready  
✅ **Route handlers** - Placeholder code ready  
⏳ **API integration** - Needs actual API implementation  
⏳ **Webhook handlers** - Needs to be created  
⏳ **Testing** - Needs test credentials  

---

## 🚀 Quick Start

1. Get credentials from EasyPaisa/Safepay
2. Add to `.env` file
3. Uncomment payment gateway code in `payment.routes.ts`
4. Implement API calls in utility files
5. Test with sandbox credentials
6. Deploy to production with real credentials

**Structure is ready! Just add the actual API integration!** 🎉

