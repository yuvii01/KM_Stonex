require('dotenv').config();
const dns = require('dns');
try {
    dns.setServers(['8.8.8.8', '8.8.4.4']); // Force Google DNS to fix SRV resolution issue on Windows
} catch (e) {
    // DNS setServers fallback
}
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const Blog = require('./models/Blog');
const Product = require('./models/Product');

const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || "mongodb+srv://Stoneo:Stoneo@stoneo.hydiprf.mongodb.net/?appName=stoneo";

// Middleware
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

let isDbConnected = false;

// Connect to MongoDB
mongoose.connect(MONGODB_URI, {
    serverSelectionTimeoutMS: 5000,
})
.then(() => {
    isDbConnected = true;
    console.log("Connected to MongoDB Atlas successfully for KM Stonex!");
})
.catch((error) => {
    isDbConnected = false;
    console.warn("MongoDB connection warning:", error.message);
});

// Helper to sort products consistently
const sortProductsByOrder = (arr) => {
    if (!Array.isArray(arr)) return arr;
    return arr.sort((a, b) => {
        const orderA = (a && typeof a.sortOrder === 'number' && !isNaN(a.sortOrder)) ? a.sortOrder : 0;
        const orderB = (b && typeof b.sortOrder === 'number' && !isNaN(b.sortOrder)) ? b.sortOrder : 0;
        if (orderA !== orderB) {
            return orderA - orderB;
        }
        const timeA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
        const timeB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
        if (timeA !== timeB) {
            return timeB - timeA;
        }
        const idA = String(a._id || a.id || '');
        const idB = String(b._id || b.id || '');
        return idA.localeCompare(idB);
    });
};

// Fallback blogs in case DB is offline
const fallbackBlogs = [
    {
        id: "1",
        _id: "1",
        title: "The Ultimate Guide to Selecting Premium Granite for Modern Homes",
        category: "Architectural Journal",
        readTime: "5 Min Read",
        excerpt: "Discover the best granite varieties, finishes, and durability factors to elevate your kitchen countertops and interior flooring.",
        content: "Granite has long been celebrated as one of the most durable and visually stunning natural stones for architectural and interior design. From Black Galaxy to Alaska White, each slab carries unique veins and mineral compositions that tell a geological story millions of years in the making.\n\nAt KM Stonex, we source hand-selected granite blocks directly from top quarries to ensure unrivaled quality, stain resistance, and timeless elegance for both residential and commercial spaces.",
        image: "/home_prod/black.png",
        author: "KM Stonex Team",
        date: "October 15, 2024",
        tags: ["Granite", "Architecture", "Countertops"],
        featuredProducts: ["Black Galaxy Granite", "Absolute Black Granite"]
    },
    {
        id: "2",
        _id: "2",
        title: "Imported vs Indian Marble: Which is Right for Your Architecture?",
        category: "Stone Guide",
        readTime: "7 Min Read",
        excerpt: "Compare imported Italian marble and rich Indian marble in terms of aesthetics, maintenance, and structural longevity.",
        content: "When curating luxurious living spaces, the choice between imported and indigenous marble defines the character of the property. Imported varieties like Statuario and Botticino offer refined elegance and high luminosity, while Indian marbles like Makrana and Rainforest Green offer superior hardness and distinctive Indian heritage.\n\nUnderstanding porosity, sealing routines, and light reflection helps you make an informed decision for your project.",
        image: "/marble/white.png",
        author: "KM Stonex Team",
        date: "October 28, 2024",
        tags: ["Marble", "Italian Marble", "Indian Heritage"],
        featuredProducts: ["Statuario Marble", "Makrana White"]
    },
    {
        id: "3",
        _id: "3",
        title: "Sandstone Elegance: Transforming Exterior Facades and Landscapes",
        category: "Landscape Design",
        readTime: "4 Min Read",
        excerpt: "Explore how naturally textured sandstone elevates patios, cladding, and walkways with weather-resistant charm.",
        content: "Natural sandstone offers earthy tones, slip-resistant textures, and exceptional weather endurance. Perfect for external claddings, garden pathways, and poolside decks, sandstone effortlessly bridges interior luxury with outdoor natural aesthetics.\n\nLearn how our custom sizing and finish options can bring your architectural landscape visions to life.",
        image: "/home_prod/gold.png",
        author: "KM Stonex Team",
        date: "November 02, 2024",
        tags: ["Sandstone", "Exterior", "Landscape"],
        featuredProducts: ["Kandla Grey Sandstone", "Teakwood Sandstone"]
    }
];

// ===== BLOG ROUTES =====
app.get('/api/blogs', async (req, res) => {
    try {
        if (mongoose.connection.readyState === 1) {
            const blogs = await Blog.find().sort({ createdAt: -1 });
            if (blogs && blogs.length > 0) return res.json(blogs);
        }
        res.json(fallbackBlogs);
    } catch (error) {
        res.json(fallbackBlogs);
    }
});

app.get('/api/blogs/:id', async (req, res) => {
    try {
        if (mongoose.connection.readyState === 1) {
            const blog = await Blog.findById(req.params.id);
            if (blog) return res.json(blog);
        }
        const found = fallbackBlogs.find(b => b.id === req.params.id || b._id === req.params.id);
        if (found) return res.json(found);
        res.status(404).json({ message: "Blog not found" });
    } catch (error) {
        const found = fallbackBlogs.find(b => b.id === req.params.id || b._id === req.params.id);
        if (found) return res.json(found);
        res.status(500).json({ message: "Error fetching blog", error: error.message });
    }
});

app.post('/api/blogs', async (req, res) => {
    try {
        const { title, excerpt, content, image, author, date, tags, featuredProducts, category, readTime } = req.body;
        const newBlog = new Blog({
            title,
            category: category || 'Architectural Journal',
            readTime: readTime || '5 Min Read',
            excerpt,
            content,
            image,
            author: author || 'KM Stonex Team',
            date,
            tags,
            featuredProducts
        });
        const savedBlog = await newBlog.save();
        res.status(201).json(savedBlog);
    } catch (error) {
        res.status(400).json({ message: "Error creating blog", error: error.message });
    }
});

app.put('/api/blogs/:id', async (req, res) => {
    try {
        const updatedBlog = await Blog.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        if (!updatedBlog) return res.status(404).json({ message: "Blog not found" });
        res.json(updatedBlog);
    } catch (error) {
        res.status(400).json({ message: "Error updating blog", error: error.message });
    }
});

app.delete('/api/blogs/:id', async (req, res) => {
    try {
        const deletedBlog = await Blog.findByIdAndDelete(req.params.id);
        if (!deletedBlog) return res.status(404).json({ message: "Blog not found" });
        res.json({ message: "Blog deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting blog", error: error.message });
    }
});

// ===== PRODUCT ROUTES =====

// GET products list (lightweight metadata)
app.get('/api/products/list', async (req, res) => {
    try {
        const filter = {};
        if (req.query.category && req.query.category !== 'All' && req.query.category !== 'all') {
            filter.category = req.query.category;
        }
        if (req.query.isRoyalGemStone !== undefined) {
            filter.isRoyalGemStone = req.query.isRoyalGemStone === 'true';
        }
        if (req.query.finish) filter.finish = req.query.finish;
        if (req.query.color) filter.color = { $regex: req.query.color, $options: 'i' };
        if (req.query.thickness) filter.thickness = req.query.thickness;
        if (req.query.slipResistance) filter.slipResistance = req.query.slipResistance;
        if (req.query.priceRange) filter.priceRange = req.query.priceRange;
        if (req.query.colorCategory) filter.colorCategory = req.query.colorCategory;
        if (req.query.interior) filter.interior = req.query.interior;
        if (req.query.exterior) filter.exterior = req.query.exterior;

        const products = await Product.find(filter, { images: 0 }).lean();
        sortProductsByOrder(products);

        const productsWithThumbnail = products.map(p => ({
            ...p,
            id: p._id || p.id,
            thumbnail: `/api/products/${p._id || p.id}/thumbnail`
        }));

        res.json(productsWithThumbnail);
    } catch (error) {
        res.status(500).json({ message: "Error fetching products", error: error.message });
    }
});

// GET single product thumbnail
app.get('/api/products/:id/thumbnail', async (req, res) => {
    try {
        const product = await Product.findById(req.params.id, { images: { $slice: 1 } }).lean();
        if (!product || !product.images || product.images.length === 0) {
            return res.status(404).send('No image');
        }
        const img = product.images[0];
        if (!img) return res.status(404).send('No image');

        const matches = img.match(/^data:([A-Za-z-+\/]+);base64,(.+)$/);
        if (matches && matches.length === 3) {
            const contentType = matches[1];
            const buffer = Buffer.from(matches[2], 'base64');
            res.setHeader('Content-Type', contentType);
            res.setHeader('Cache-Control', 'public, max-age=86400');
            return res.send(buffer);
        }

        res.redirect(img);
    } catch (error) {
        res.status(500).send('Error loading thumbnail');
    }
});

// GET all products (full dataset)
app.get('/api/products', async (req, res) => {
    try {
        const filter = {};
        if (req.query.category && req.query.category !== 'All' && req.query.category !== 'all') filter.category = req.query.category;
        if (req.query.isRoyalGemStone !== undefined) {
            filter.isRoyalGemStone = req.query.isRoyalGemStone === 'true';
        }
        if (req.query.finish) filter.finish = req.query.finish;
        if (req.query.color) filter.color = { $regex: req.query.color, $options: 'i' };
        if (req.query.thickness) filter.thickness = req.query.thickness;
        if (req.query.slipResistance) filter.slipResistance = req.query.slipResistance;
        if (req.query.priceRange) filter.priceRange = req.query.priceRange;
        if (req.query.colorCategory) filter.colorCategory = req.query.colorCategory;
        if (req.query.interior) filter.interior = req.query.interior;
        if (req.query.exterior) filter.exterior = req.query.exterior;

        const products = await Product.find(filter).lean();
        sortProductsByOrder(products);
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: "Error fetching products", error: error.message });
    }
});

// PUT reorder products
app.put('/api/products/reorder', async (req, res) => {
    try {
        const { products } = req.body;
        if (Array.isArray(products)) {
            for (const item of products) {
                await Product.findByIdAndUpdate(item.id || item._id, { sortOrder: item.sortOrder });
            }
        }
        res.json({ message: "Products reordered successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error reordering products", error: error.message });
    }
});

// POST seed products
app.post('/api/products/seed', async (req, res) => {
    try {
        const { products } = req.body;
        let count = 0;
        if (Array.isArray(products)) {
            const validCategories = ['Granite', 'Marble', 'Sandstone', 'Quartz', 'Onyx', 'Paving and Landscape', 'Other Natural Stones', 'Royal Gemstone'];
            for (let i = 0; i < products.length; i++) {
                const p = products[i];
                const existing = await Product.findOne({ name: p.name });
                if (!existing) {
                    let stoneCategory = 'Granite';
                    if (p.material) {
                        if (validCategories.includes(p.material)) {
                            stoneCategory = p.material;
                        } else if (['Quartzite', 'Limestone', 'Slate', 'Basalt', 'Travertine', 'Soapstone', 'Terrazzo', 'Tiles', 'Slate Stone'].includes(p.material)) {
                            stoneCategory = 'Other Natural Stones';
                        }
                    } else if (validCategories.includes(p.category)) {
                        stoneCategory = p.category;
                    }

                    const stoneColor = p.color || (p.material ? p.category : p.colorCategory || 'White');
                    const isRoyal = Boolean(p.isRoyalGemStone || stoneCategory === 'Royal Gemstone');

                    await Product.create({
                        name: p.name,
                        category: stoneCategory,
                        categories: Array.isArray(p.categories) ? p.categories : [stoneCategory],
                        variety: p.variety || p.material || stoneCategory,
                        color: stoneColor,
                        colorCategory: p.colorCategory || stoneColor || '',
                        origin: p.origin || 'India',
                        price: String(p.price || 50),
                        images: Array.isArray(p.images) ? p.images : [p.image || ''],
                        sortOrder: i,
                        isRoyalGemStone: isRoyal
                    });
                    count++;
                }
            }
        }
        res.json({ message: `Seeded ${count} new products into database.` });
    } catch (error) {
        res.status(500).json({ message: "Error seeding products", error: error.message });
    }
});

// GET single product by ID
app.get('/api/products/:id', async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) return res.status(404).json({ message: "Product not found" });
        res.json(product);
    } catch (error) {
        res.status(500).json({ message: "Error fetching product", error: error.message });
    }
});

// POST create a new product
app.post('/api/products', async (req, res) => {
    try {
        const newProduct = new Product(req.body);
        const savedProduct = await newProduct.save();
        res.status(201).json(savedProduct);
    } catch (error) {
        res.status(400).json({ message: "Error creating product", error: error.message });
    }
});

// PUT update a product by ID
app.put('/api/products/:id', async (req, res) => {
    try {
        const updatedProduct = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        if (!updatedProduct) return res.status(404).json({ message: "Product not found" });
        res.json(updatedProduct);
    } catch (error) {
        res.status(400).json({ message: "Error updating product", error: error.message });
    }
});

// DELETE a product by ID
app.delete('/api/products/:id', async (req, res) => {
    try {
        const deletedProduct = await Product.findByIdAndDelete(req.params.id);
        if (!deletedProduct) return res.status(404).json({ message: "Product not found" });
        res.json({ message: "Product deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting product", error: error.message });
    }
});

// GET finish enum values
app.get('/api/enums/finish', (req, res) => {
    res.json(Product.FINISH_ENUM);
});

// GET category enum values
app.get('/api/enums/category', (req, res) => {
    res.json(Product.CATEGORY_ENUM);
});

app.listen(PORT, () => {
    console.log(`KM Stonex Backend Server running on port ${PORT}`);
});
