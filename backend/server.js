const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// --- CONNECT DB ---
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/restaurant_db';
mongoose.connect(MONGO_URI)
  .then(() => console.log('✅ MongoDB Connected'))
  .catch(err => console.error('❌ DB Error:', err));

// --- IMPORT MODELS ---
const User = require('./models/User');
const Product = require('./models/Product');

// --- ROUTES ---

// 1. GET MENU
app.get('/api/products', async (req, res) => {
    try {
        const products = await Product.find();
        res.json(products);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 2. REGISTER (Plain Text)
app.post('/api/register', async (req, res) => {
    try {
        const { username, email, password } = req.body;
        
        const existing = await User.findOne({ email });
        if (existing) return res.status(400).json("User exists");

        // Save password directly without encryption
        const newUser = await User.create({ username, email, password });
        res.status(201).json(newUser);
    } catch (err) {
        res.status(500).json(err.message);
    }
});

// 3. LOGIN (Simple Check)
app.post('/api/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });

        if (!user) return res.status(404).json("User not found");

        // Direct String Comparison
        if (password !== user.password) {
            return res.status(400).json("Invalid Password");
        }

        // Success - No Token needed
        res.json({ status: "Success", user: user.username });
    } catch (err) {
        res.status(500).json(err.message);
    }
});

const PORT = 5000;
app.listen(PORT, () => console.log(` Server running on port ${PORT}`));