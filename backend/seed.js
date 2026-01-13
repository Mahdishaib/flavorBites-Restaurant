const mongoose = require('mongoose');
const Product = require('./models/Product');
const MONGO_URI = 'mongodb://127.0.0.1:27017/restaurant_db';

mongoose.connect(MONGO_URI)
  .then(() => console.log('✅ Connected for Seeding'))
  .catch(err => console.log(err));

const menuItems = [
  { name: "Smash Burger", category: "Burgers", price: 12.99, description: "Juicy beef patty.", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&q=80" },
  { name: "Pepperoni Pizza", category: "Pizza", price: 15.00, description: "Classic style.", image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500&q=80" },
  { name: "Caesar Salad", category: "Salads", price: 10.50, description: "Fresh greens.", image: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=500&q=80" },
  { name: "Chocolate Cake", category: "Desserts", price: 8.00, description: "Rich chocolate.", image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500&q=80" }
];

const seed = async () => {
    await Product.deleteMany({});
    await Product.insertMany(menuItems);
    console.log("🌱 Data Seeded!");
    process.exit();
};
seed();