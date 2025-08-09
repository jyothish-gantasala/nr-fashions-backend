const mongoose = require('mongoose');

const variantSchema = new mongoose.Schema({
  color: String,
  stock: Number
});

const productSchema = new mongoose.Schema({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  price: { type: Number, required: true },
  mrp: Number,
  description: String,
  categories: [String],
  fabric: String,
  color: String,
  images: [String],
  stock: { type: Number, default: 0 },
  variants: [variantSchema],
  tags: [String]
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);
