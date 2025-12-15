const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public'))); // Serve static files reliably from backend/public

// Allow overriding asset host in production; fall back to same origin
const IMAGE_BASE_URL = (process.env.IMAGE_BASE_URL || '').replace(/\/$/, '');
const buildImagePath = (file) => `${IMAGE_BASE_URL}/images/${file}`;

// Mock Data (Migrated from Frontend)
const categories = [
    {
        id: 'resin-art',
        title: 'Resin Art',
        image: buildImagePath('resin.png'),
        desc: 'Ocean waves & functional art',
        longDesc: 'Explore our mesmerizing Resin Art collection, featuring functional coasters, trays, and wall art that capture the fluid beauty of the ocean and abstract forms.',
        size: 'large',
    },
    {
        id: 'acrylic-art',
        title: 'Acrylic Art',
        image: buildImagePath('acrylic.png'),
        desc: 'Abstract canvas masterpieces',
        longDesc: 'Vibrant and expressive Acrylic Art pieces that bring life and emotion to any wall. Each canvas is a unique explosion of color and texture.',
        size: 'medium',
    },
    {
        id: 'crochet-art',
        title: 'Crochet Art',
        image: buildImagePath('crochet.png'),
        desc: 'Handmade plushies & decor',
        longDesc: 'Cozy and cute Crochet creations, from adorable plushies to intricate home decor. Handcrafted with soft, high-quality yarn.',
        size: 'tall',
    },
    {
        id: 'crystal-bags',
        title: 'Crystal Bags',
        image: buildImagePath('crystal.png'),
        desc: 'Luxury beaded accessories',
        longDesc: 'Shine bright with our Crystal Bags. Meticulously beaded by hand, these luxury accessories are perfect for making a statement.',
        size: 'wide',
    },
    {
        id: 'ceramic-art',
        title: 'Ceramic Art',
        image: buildImagePath('ceramic.png'),
        desc: 'Minimalist clay vases',
        longDesc: 'Earthy and elegant Ceramic Art. Hand-thrown vases and pots that add a touch of wabi-sabi minimalist beauty to your home.',
        size: 'medium',
    },
    {
        id: 'candle-art',
        title: 'Candle Art',
        image: buildImagePath('candle.png'),
        desc: 'Scented soy wax creations',
        longDesc: 'Ignite your senses with our Candle Art. Hand-poured soy wax candles embedded with botanicals and infused with soothing scents.',
        size: 'medium',
    },
];

const products = [
    // Resin Art
    { id: 101, categoryId: 'resin-art', name: 'Ocean Breeze Coasters', price: 25, image: buildImagePath('resin.png') },
    { id: 102, categoryId: 'resin-art', name: 'Geode Serving Tray', price: 65, image: buildImagePath('resin.png') },
    { id: 103, categoryId: 'resin-art', name: 'Abstract Wall Clock', price: 80, image: buildImagePath('resin-clock.png') },
    { id: 104, categoryId: 'resin-art', name: 'Resin Bookmark Set', price: 15, image: buildImagePath('resin.png') },
    { id: 105, categoryId: 'resin-art', name: 'Floral Jewelry Dish', price: 22, image: buildImagePath('resin.png') },
    { id: 106, categoryId: 'resin-art', name: 'Resin Frame Clock', price: 95, image: buildImagePath('resin-clock.png') },
    { id: 107, categoryId: 'resin-art', name: 'Flower Preserve Block', price: 45, image: buildImagePath('flower-preserve.png') },

    // Acrylic Art
    { id: 201, categoryId: 'acrylic-art', name: 'Golden Swirl', price: 120, image: buildImagePath('acrylic.png') },
    { id: 202, categoryId: 'acrylic-art', name: 'Midnight Blues', price: 150, image: buildImagePath('acrylic.png') },
    { id: 203, categoryId: 'acrylic-art', name: 'Fiery Sunset', price: 110, image: buildImagePath('acrylic.png') },
    { id: 204, categoryId: 'acrylic-art', name: 'Emerald Forest', price: 135, image: buildImagePath('acrylic.png') },
    { id: 205, categoryId: 'acrylic-art', name: 'Cosmic Dust', price: 160, image: buildImagePath('acrylic.png') },
    { id: 206, categoryId: 'acrylic-art', name: 'Moonlight Frame', price: 140, image: buildImagePath('acrylic.png') },

    // Crochet Art
    { id: 301, categoryId: 'crochet-art', name: 'Bunny Plushie', price: 30, image: buildImagePath('crochet.png') },
    { id: 302, categoryId: 'crochet-art', name: 'Boho Wall Hanging', price: 45, image: buildImagePath('crochet.png') },
    { id: 303, categoryId: 'crochet-art', name: 'Sunflower Cushion', price: 50, image: buildImagePath('crochet.png') },
    { id: 304, categoryId: 'crochet-art', name: 'Baby Blanket', price: 75, image: buildImagePath('crochet.png') },
    { id: 305, categoryId: 'crochet-art', name: 'Amigurumi Bear', price: 35, image: buildImagePath('crochet.png') },

    // Crystal Bags
    { id: 401, categoryId: 'crystal-bags', name: 'Champagne Gold Clutch', price: 180, image: buildImagePath('crystal.png') },
    { id: 402, categoryId: 'crystal-bags', name: 'Silver Evening Bag', price: 160, image: buildImagePath('crystal.png') },
    { id: 403, categoryId: 'crystal-bags', name: 'Emerald Mini Tote', price: 200, image: buildImagePath('crystal.png') },
    { id: 404, categoryId: 'crystal-bags', name: 'Pearl Crossbody', price: 140, image: buildImagePath('crystal.png') },
    { id: 405, categoryId: 'crystal-bags', name: 'Ruby Box Bag', price: 195, image: buildImagePath('crystal.png') },

    // Ceramic Art
    { id: 501, categoryId: 'ceramic-art', name: 'Matte White Vase', price: 55, image: buildImagePath('ceramic.png') },
    { id: 502, categoryId: 'ceramic-art', name: 'Speckled Clay Pot', price: 40, image: buildImagePath('ceramic-pot.png') },
    { id: 503, categoryId: 'ceramic-art', name: 'Rustic Pitcher', price: 60, image: buildImagePath('ceramic.png') },
    { id: 504, categoryId: 'ceramic-art', name: 'Incense Holder', price: 18, image: buildImagePath('ceramic.png') },
    { id: 505, categoryId: 'ceramic-art', name: 'Textured Planter', price: 45, image: buildImagePath('ceramic-pot.png') },
    { id: 506, categoryId: 'ceramic-art', name: 'Handcrafted Pot', price: 50, image: buildImagePath('ceramic-pot.png') },
    { id: 507, categoryId: 'ceramic-art', name: 'Ceramic Serving Tray', price: 65, image: buildImagePath('ceramic-pot.png') },

    // Candle Art
    { id: 601, categoryId: 'candle-art', name: 'Lavender Bliss', price: 20, image: buildImagePath('candle.png') },
    { id: 602, categoryId: 'candle-art', name: 'Rose Petal Pillar', price: 25, image: buildImagePath('candle.png') },
    { id: 603, categoryId: 'candle-art', name: 'Vanilla Bean Jar', price: 18, image: buildImagePath('candle.png') },
    { id: 604, categoryId: 'candle-art', name: 'Sandalwood Soy', price: 22, image: buildImagePath('candle.png') },
    { id: 605, categoryId: 'candle-art', name: 'Ocean Mist Glass', price: 24, image: buildImagePath('candle.png') },
];

// Routes

// Root
app.get('/', (req, res) => {
    res.send('Unique Touch API is runnning');
});

// Get All Categories
app.get('/api/categories', (req, res) => {
    res.json(categories);
});

// Get All Products
app.get('/api/products', (req, res) => {
    const { category } = req.query;
    if (category) {
        const filtered = products.filter(p => p.categoryId === category);
        return res.json(filtered);
    }
    res.json(products);
});

// Get Single Product
app.get('/api/products/:id', (req, res) => {
    const product = products.find(p => p.id === parseInt(req.params.id));
    if (product) {
        res.json(product);
    } else {
        res.status(404).json({ message: 'Product not found' });
    }
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
