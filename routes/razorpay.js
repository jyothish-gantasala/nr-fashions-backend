const express = require('express');
const router = express.Router();
const Razorpay = require('razorpay');
const crypto = require('crypto');
const instance = new Razorpay({ key_id: process.env.RAZORPAY_KEY_ID, key_secret: process.env.RAZORPAY_KEY_SECRET });

// create order
router.post('/create-order', async (req, res) => {
  try {
    const { amount, currency='INR', receipt='rcpt_'+Date.now() } = req.body;
    const order = await instance.orders.create({ amount, currency, receipt });
    res.json(order);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// verify payment signature (client posts back razorpay_order_id, razorpay_payment_id, razorpay_signature)
router.post('/verify', express.json(), (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;
    const hmac = crypto.createHmac('sha256', process.env.RAZORPAY_KEY_SECRET);
    hmac.update(razorpay_order_id + '|' + razorpay_payment_id);
    const generated_signature = hmac.digest('hex');
    if (generated_signature === razorpay_signature) return res.json({ valid: true });
    return res.status(400).json({ valid: false });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// webhook endpoint (if you configure in Razorpay dashboard)
router.post('/webhook', (req,res) => {
  // implement webhook handling and verify using your webhook secret
  console.log('Webhook received', req.body);
  res.json({ ok: true });
});

module.exports = router;
