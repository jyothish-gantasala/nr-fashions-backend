const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// list + simple search
router.get('/', async (req, res) => {
  try {
    const { q, category } = req.query;
    const filter = {};
    if (q) filter.title = { $regex: q, $options: 'i' };
    if (category) filter.categories = category;
    const products = await Product.find(filter).limit(200);
    res.json(products);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// get single
router.get('/:slug', async (req, res) => {
  try {
    const product = await Product.findOne({ slug: req.params.slug });
    if (!product) return res.status(404).json({ message: 'Not found' });
    res.json(product);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;
