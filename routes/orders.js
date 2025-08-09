const express = require('express');
const router = express.Router();
const Order = require('../models/Order');

// create order (payment verification handled separately)
router.post('/', async (req, res) => {
  try {
    const { userId, items, total, shippingAddress } = req.body;
    const order = new Order({ user: userId, items, total, shippingAddress });
    await order.save();
    res.status(201).json(order);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;
