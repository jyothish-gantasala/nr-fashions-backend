// simple script to seed products (run with: node seed.js after setting MONGO_URI)
const mongoose = require('mongoose');
const Product = require('./models/Product');
require('dotenv').config();

const data = [
  { title: 'Banarasi Silk Saree - Red', slug: 'banarasi-red', price: 5999, mrp: 7999, description: 'Traditional Banarasi silk', categories:['banarasi','silk'], fabric:'silk', color:'red', images:[], stock:10 },
  { title: 'Kanjivaram Saree - Royal Blue', slug: 'kanjivaram-blue', price: 8999, mrp: 10999, description: 'Kanjivaram with gold zari', categories:['kanjivaram','silk'], fabric:'silk', color:'blue', images:[], stock:5 },
  { title: 'Chiffon Party Saree - Pink', slug: 'chiffon-pink', price: 2499, mrp: 3499, description: 'Lightweight chiffon', categories:['party','chiffon'], fabric:'chiffon', color:'pink', images:[], stock:15 }
];

mongoose.connect(process.env.MONGO_URI, { useNewUrlParser:true, useUnifiedTopology:true })
  .then(async () => {
    await Product.deleteMany({});
    await Product.insertMany(data);
    console.log('Seeded products');
    mongoose.disconnect();
  })
  .catch(err => console.error(err));
