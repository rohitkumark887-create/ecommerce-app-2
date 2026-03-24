const mongoose = require('mongoose');

const MONGODB_URL = "mongodb://rohitkumark887_db_user:iP0vk2gOub0McazN@ac-h7occi9-shard-00-00.tzzlugc.mongodb.net:27017,ac-h7occi9-shard-00-01.tzzlugc.mongodb.net:27017,ac-h7occi9-shard-00-02.tzzlugc.mongodb.net:27017/ecommerce?ssl=true&replicaSet=atlas-8jghz1-shard-0&authSource=admin&retryWrites=true&w=majority";

// Define schemas inline (since models use ES module import)
const categoriesSchema = new mongoose.Schema({
    name: { type: String, required: true, trim: true }
}, { timestamps: true });

const productSchema = new mongoose.Schema({
    title: { type: String, required: true, trim: true },
    price: { type: Number, required: true, trim: true },
    description: { type: String, required: true },
    content: { type: String, required: true },
    images: { type: Array, required: true },
    category: { type: String, required: true },
    checked: { type: Boolean, default: false },
    inStock: { type: Number, default: 0 },
    sold: { type: Number, default: 0 }
}, { timestamps: true });

const Categories = mongoose.model('categories', categoriesSchema);
const Product = mongoose.model('product', productSchema);

const categories = [
    { name: 'Smartphones' },
    { name: 'Laptops' },
    { name: 'Headphones' },
    { name: 'Watches' },
    { name: 'Cameras' },
    { name: 'Accessories' }
];

async function seed() {
    try {
        await mongoose.connect(MONGODB_URL, {
            useNewUrlParser: true,
            useUnifiedTopology: true
        });
        console.log('Connected to MongoDB!');

        // Clear existing data
        await Categories.deleteMany({});
        await Product.deleteMany({});
        console.log('Cleared existing data.');

        // Insert categories
        const createdCategories = await Categories.insertMany(categories);
        console.log(`Inserted ${createdCategories.length} categories.`);

        // Map category names to IDs
        const catMap = {};
        createdCategories.forEach(c => { catMap[c.name] = c._id.toString(); });

        // Sample products with real web images
        const products = [
            {
                title: 'iPhone 15 Pro Max',
                price: 1199,
                description: 'The most powerful iPhone ever with A17 Pro chip, titanium design, and advanced camera system.',
                content: 'Apple iPhone 15 Pro Max features a 6.7-inch Super Retina XDR display, A17 Pro chip, 48MP main camera with 5x optical zoom, titanium frame, USB-C, and all-day battery life.',
                images: [{ url: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&h=600&fit=crop' }],
                category: catMap['Smartphones'],
                inStock: 25,
                sold: 12
            },
            {
                title: 'Samsung Galaxy S24 Ultra',
                price: 1299,
                description: 'Samsung flagship with S Pen, AI features, and a stunning 200MP camera.',
                content: 'Galaxy S24 Ultra features a 6.8-inch QHD+ display, Snapdragon 8 Gen 3, 200MP camera, built-in S Pen, titanium frame, and Galaxy AI capabilities.',
                images: [{ url: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=600&h=600&fit=crop' }],
                category: catMap['Smartphones'],
                inStock: 30,
                sold: 18
            },
            {
                title: 'MacBook Pro 16" M3 Max',
                price: 2499,
                description: 'The ultimate pro laptop with M3 Max chip, Liquid Retina XDR display, and incredible battery life.',
                content: 'MacBook Pro 16-inch powered by M3 Max chip with up to 128GB RAM, Liquid Retina XDR display, up to 22 hours battery, MagSafe charging, and pro connectivity.',
                images: [{ url: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&h=600&fit=crop' }],
                category: catMap['Laptops'],
                inStock: 15,
                sold: 8
            },
            {
                title: 'Dell XPS 15',
                price: 1799,
                description: 'Premium Windows ultrabook with InfinityEdge display and powerful performance.',
                content: 'Dell XPS 15 features a 15.6-inch OLED InfinityEdge display, Intel Core i9, 32GB RAM, 1TB SSD, NVIDIA GeForce RTX graphics, and premium build quality.',
                images: [{ url: 'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=600&h=600&fit=crop' }],
                category: catMap['Laptops'],
                inStock: 20,
                sold: 5
            },
            {
                title: 'Sony WH-1000XM5',
                price: 349,
                description: 'Industry-leading noise canceling wireless headphones with exceptional sound quality.',
                content: 'Sony WH-1000XM5 wireless headphones with best-in-class ANC, 30-hour battery life, multipoint connection, crystal clear calls, and lightweight comfort.',
                images: [{ url: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=600&h=600&fit=crop' }],
                category: catMap['Headphones'],
                inStock: 50,
                sold: 35
            },
            {
                title: 'AirPods Pro 2nd Gen',
                price: 249,
                description: 'Apple premium earbuds with active noise cancellation and adaptive transparency.',
                content: 'AirPods Pro 2nd generation with H2 chip, 2x more ANC, adaptive transparency, personalized spatial audio, touch controls, and MagSafe charging case.',
                images: [{ url: 'https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=600&h=600&fit=crop' }],
                category: catMap['Headphones'],
                inStock: 40,
                sold: 22
            },
            {
                title: 'Apple Watch Ultra 2',
                price: 799,
                description: 'The most rugged and capable Apple Watch with precision dual-frequency GPS.',
                content: 'Apple Watch Ultra 2 with S9 chip, 49mm titanium case, always-on Retina display (3000 nits), precision GPS, 100m water resistance, and 36-hour battery.',
                images: [{ url: 'https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=600&h=600&fit=crop' }],
                category: catMap['Watches'],
                inStock: 18,
                sold: 10
            },
            {
                title: 'Samsung Galaxy Watch 6 Classic',
                price: 399,
                description: 'Classic smartwatch with rotating bezel and advanced health monitoring.',
                content: 'Samsung Galaxy Watch 6 Classic with rotating bezel, Super AMOLED display, BioActive sensor, sleep tracking, body composition analysis, and Wear OS.',
                images: [{ url: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=600&h=600&fit=crop' }],
                category: catMap['Watches'],
                inStock: 25,
                sold: 14
            },
            {
                title: 'Sony Alpha A7 IV',
                price: 2498,
                description: 'Full-frame mirrorless camera with exceptional image quality and versatile performance.',
                content: 'Sony A7 IV features a 33MP full-frame sensor, BIONZ XR processor, 4K 60p video, real-time tracking AF, 10fps burst shooting, and 5-axis stabilization.',
                images: [{ url: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600&h=600&fit=crop' }],
                category: catMap['Cameras'],
                inStock: 10,
                sold: 6
            },
            {
                title: 'Canon EOS R6 Mark II',
                price: 2299,
                description: 'High-speed full-frame mirrorless camera for photo and video creators.',
                content: 'Canon EOS R6 Mark II with 24.2MP sensor, DIGIC X processor, 40fps burst, 4K 60p video, subject detection AF, in-body stabilization, and dual card slots.',
                images: [{ url: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=600&h=600&fit=crop' }],
                category: catMap['Cameras'],
                inStock: 12,
                sold: 4
            },
            {
                title: 'Leather AirPods Case',
                price: 29,
                description: 'Premium genuine leather protective case for AirPods Pro with keychain.',
                content: 'Handcrafted genuine leather case for AirPods Pro. Features precise cutouts, wireless charging compatible, built-in keychain clip, and scratch protection.',
                images: [{ url: 'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=600&h=600&fit=crop' }],
                category: catMap['Accessories'],
                inStock: 100,
                sold: 65
            },
            {
                title: 'USB-C Hub 8-in-1',
                price: 59,
                description: 'Multi-port USB-C hub with HDMI, USB 3.0, SD card reader, and PD charging.',
                content: '8-in-1 USB-C hub featuring 4K HDMI, 3x USB 3.0, SD/TF card reader, 100W PD pass-through charging, and ethernet port. Compatible with MacBook and laptops.',
                images: [{ url: 'https://images.unsplash.com/photo-1625842268584-8f3296236761?w=600&h=600&fit=crop' }],
                category: catMap['Accessories'],
                inStock: 80,
                sold: 42
            }
        ];

        const createdProducts = await Product.insertMany(products);
        console.log(`Inserted ${createdProducts.length} products.`);

        console.log('\n✅ Database seeded successfully!');
        console.log('Products added:');
        createdProducts.forEach(p => {
            console.log(`  - ${p.title} ($${p.price})`);
        });

        await mongoose.disconnect();
        console.log('\nDisconnected from MongoDB.');
        process.exit(0);

    } catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
}

seed();
