const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const jwt = require('jsonwebtoken');

// simple auth middleware for admin routes (expects Authorization: Bearer <token>)
function adminAuth(req, res, next) {
  try {
    const header = req.headers.authorization;
    if (!header) return res.status(401).json({ message: 'Unauthorized' });
    const token = header.split(' ')[1];
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    if (!payload.isAdmin) return res.status(403).json({ message: 'Forbidden' });
    req.user = payload;
    next();
  } catch (err) { res.status(401).json({ message: 'Invalid token' }); }
}

// create product
router.post('/products', adminAuth, async (req, res) => {
  try {
    const data = req.body;
    const p = new Product(data);
    await p.save();
    res.status(201).json(p);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// update product
router.put('/products/:id', adminAuth, async (req, res) => {
  try {
    const p = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(p);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// list orders/products (simple)
router.get('/products', adminAuth, async (req, res) => {
  const products = await Product.find().limit(500);
  res.json(products);
});

module.exports = router;
