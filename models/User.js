const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  passwordHash: { type: String, required: true },
  isAdmin: { type: Boolean, default: false },
  address: [{ line1: String, city: String, state: String, pincode: String }],
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
