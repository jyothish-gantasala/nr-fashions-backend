const express = require('express');
const router = express.Router();
const Razorpay = require('razorpay');

const instance = new Razorpay({ key_id: process.env.RAZORPAY_KEY_ID, key_secret: process.env.RAZORPAY_KEY_SECRET });

// create order (Razorpay) - client sends amount in paise
router.post('/create-order', async (req, res) => {
  try {
    const { amount, currency='INR', receipt='rcptid_' + Date.now() } = req.body;
    const options = { amount, currency, receipt };
    const order = await instance.orders.create(options);
    res.json(order);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;
