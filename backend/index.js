// require('dotenv').config();
const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']); // Force Google DNS to fix SRV resolution issue in Node.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const Blog = require('./models/Blog');
const Product = require('./models/Product');
const Enquiry = require('./models/Enquiry');
const {
    CANONICAL_APPLICATIONS,
    normalizeProductApplications,
    normalizeApplicationList,
    expandApplicationAliases
} = require('./utils/applications');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Connect to MongoDB
mongoose.connect("mongodb+srv://Stoneo:Stoneo@stoneo.hydiprf.mongodb.net/?appName=stoneo")
    .then(() => {
        console.log("Connected to MongoDB successfully!");
    })
    .catch((error) => {
        console.error("MongoDB connection error:", error);
    });

app.get('/api/blogs', async (req, res) => {
    try {
        const blogs = await Blog.find().sort({ createdAt: -1 });
        res.json(blogs);
    } catch (error) {
        res.status(500).json({ message: "Error fetching blogs", error: error.message });
    }
});

// GET single blog by ID
app.get('/api/blogs/:id', async (req, res) => {
    try {
        const blog = await Blog.findById(req.params.id);
        if (!blog) return res.status(404).json({ message: "Blog not found" });
        res.json(blog);
    } catch (error) {
        res.status(500).json({ message: "Error fetching blog", error: error.message });
    }
});

// POST a new blog
app.post('/api/blogs', async (req, res) => {
    try {
        const { title, excerpt, content, image, author, date, tags, featuredProducts } = req.body;

        const newBlog = new Blog({
            title,
            excerpt,
            content,
            image,
            author,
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

// PUT update a blog by ID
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

// DELETE a blog by ID
app.delete('/api/blogs/:id', async (req, res) => {
    try {
        const deletedBlog = await Blog.findByIdAndDelete(req.params.id);
        if (!deletedBlog) return res.status(404).json({ message: "Blog not found" });
        res.json({ message: "Blog deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting blog", error: error.message });
    }
});

// ===== PRODUCT CRUD ROUTES =====

// Helper to sort products consistently by sortOrder in Node.js memory
// without exceeding MongoDB Atlas free tier 32MB in-database sort memory limit.
const sortProductsByOrder = (arr) => {
    if (!Array.isArray(arr)) return arr;
    return arr.sort((a, b) => {
        const orderA = (a && typeof a.sortOrder === 'number' && !isNaN(a.sortOrder)) ? a.sortOrder : 0;
        const orderB = (b && typeof b.sortOrder === 'number' && !isNaN(b.sortOrder)) ? b.sortOrder : 0;
        if (orderA !== orderB) {
            return orderA - orderB;
        }
        // Stable sort fallback if sortOrder is identical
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

const stripProductPricing = (obj) => {
    if (!obj || typeof obj !== 'object') return obj;
    const cleaned = { ...obj };
    delete cleaned.startingPrice;
    delete cleaned.maximumPrice;
    delete cleaned.estimatedPrice;
    delete cleaned.price;
    delete cleaned.priceRange;
    delete cleaned.minPrice;
    delete cleaned.maxPrice;
    delete cleaned.pricePerSqft;
    return cleaned;
};

const isHomeDecorCategory = (value) =>
    String(value || '').trim().toLowerCase() === 'home decor';

const isDisallowedHomeDecorPayload = (body) => {
    if (!body || typeof body !== 'object') return false;
    if (isHomeDecorCategory(body.category)) return true;
    return Array.isArray(body.categories) && body.categories.some(isHomeDecorCategory);
};

const buildProductQueryFilter = (query) => {
    if (query.category && isHomeDecorCategory(query.category)) {
        return null;
    }
    const filter = {
        categories: { $ne: 'Home Decor' }
    };
    if (query.category && query.category !== 'All' && query.category !== 'all') {
        if (query.category === 'Paving & Landscape' || query.category === 'Paving and Landscape') {
            filter.category = { $in: ['Paving and Landscape', 'Paving & Landscape'] };
        } else {
            filter.category = query.category;
        }
    } else {
        filter.category = { $ne: 'Home Decor' };
    }
    if (query.isRoyalGemStone !== undefined) {
        filter.isRoyalGemStone = query.isRoyalGemStone === 'true';
    }
    if (query.finish) filter.finish = query.finish;
    if (query.color) filter.color = { $regex: query.color, $options: 'i' };
    if (query.thickness) filter.thickness = query.thickness;
    if (query.slipResistance) filter.slipResistance = query.slipResistance;
    if (query.colorCategory) filter.colorCategory = query.colorCategory;
    const requestedApp = query.application || query.interior || query.exterior;
    if (requestedApp) {
        const appAliases = expandApplicationAliases(requestedApp);
        filter.$or = [
            { applications: { $in: appAliases } },
            { interior: { $in: appAliases } },
            { exterior: { $in: appAliases } },
            { gemstoneApplications: { $in: appAliases } }
        ];
    }
    return filter;
};

// GET all products (admin & frontend listing - lightweight without base64 images)
app.get('/api/products/list', async (req, res) => {
    try {
        const filter = buildProductQueryFilter(req.query);
        if (!filter) return res.json([]);

        // Fetch only the first image so base64 payloads stay excluded while preserving static /public paths
        const products = await Product.find(filter, { images: { $slice: 1 } }).lean();

        sortProductsByOrder(products);

        const productsWithThumbnail = products.map(p => {
            const firstImg = (Array.isArray(p.images) && p.images[0]) ? p.images[0] : (p.image || '');
            let thumbnailUrl = '';
            if (firstImg.startsWith('data:image/')) {
                thumbnailUrl = `/api/products/${p._id || p.id}/thumbnail`;
            } else if (firstImg) {
                thumbnailUrl = firstImg;
            }
            const rest = { ...p };
            delete rest.images;
            return stripProductPricing({
                ...rest,
                id: p._id || p.id,
                applications: normalizeProductApplications(p),
                thumbnail: thumbnailUrl
            });
        });

        res.json(productsWithThumbnail);
    } catch (error) {
        res.status(500).json({ message: "Error fetching products", error: error.message });
    }
});

// GET single product thumbnail image (lazy loading for admin & listing cards)
app.get('/api/products/:id/thumbnail', async (req, res) => {
    try {
        const product = await Product.findById(req.params.id, { images: { $slice: 1 } }).lean();
        if (!product || !product.images || product.images.length === 0) {
            return res.status(404).send('No image');
        }
        const img = product.images[0];
        if (!img) return res.status(404).send('No image');

        // If it's a base64 string, decode and send as binary image with Cache-Control
        const matches = img.match(/^data:([A-Za-z-+\/]+);base64,(.+)$/);
        if (matches && matches.length === 3) {
            const contentType = matches[1];
            const buffer = Buffer.from(matches[2], 'base64');
            res.setHeader('Content-Type', contentType);
            res.setHeader('Cache-Control', 'public, max-age=86400'); // Cache for 24 hours
            return res.send(buffer);
        }

        // Serve local public assets directly instead of redirecting relative paths onto the backend host
        if (img.startsWith('/') && !img.startsWith('//')) {
            const publicRoot = path.resolve(__dirname, '../frontend/public');
            const cleanRel = decodeURIComponent(img.split('?')[0]).replace(/^\/+/, '');
            const targetPath = path.resolve(publicRoot, cleanRel);
            if (targetPath.startsWith(publicRoot) && fs.existsSync(targetPath)) {
                res.setHeader('Cache-Control', 'public, max-age=86400');
                return res.sendFile(targetPath);
            }
        }

        return res.redirect(img);
    } catch (error) {
        res.status(500).send('Error loading thumbnail');
    }
});

// GET all products (full data including images - used by frontend category pages)
app.get('/api/products', async (req, res) => {
    try {
        const filter = buildProductQueryFilter(req.query);
        if (!filter) return res.json([]);

        // NOTE: No .sort() in MongoDB query — large base64 images cause MongoDB Atlas free tier to exceed 32MB sort memory limit
        // Sort in Node.js heap memory by sortOrder so customer UI matches admin panel order exactly.
        const products = await Product.find(filter).lean();
        sortProductsByOrder(products);
        const normalizedProducts = products.map(p => stripProductPricing({
            ...p,
            id: p._id || p.id,
            applications: normalizeProductApplications(p)
        }));
        res.json(normalizedProducts);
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

// POST convert product images to database Base64 URLs
app.post('/api/products/convert-images', async (req, res) => {
    try {
        const products = await Product.find({});
        const publicDir = path.join(__dirname, '../frontend/public');
        let updatedCount = 0;
        for (const p of products) {
            let modified = false;
            const newImages = [];
            for (const img of (p.images || [])) {
                if (!img || img.startsWith('data:image/')) {
                    newImages.push(img);
                    continue;
                }
                if (img.startsWith('/')) {
                    const localPath = path.join(publicDir, img);
                    if (fs.existsSync(localPath)) {
                        try {
                            const buffer = fs.readFileSync(localPath);
                            const ext = path.extname(localPath).toLowerCase().replace('.', '') || 'jpeg';
                            const mimeType = ext === 'jpg' ? 'image/jpeg' : `image/${ext}`;
                            newImages.push(`data:${mimeType};base64,${buffer.toString('base64')}`);
                            modified = true;
                        } catch (e) {
                            newImages.push(img);
                        }
                    } else {
                        newImages.push(img);
                    }
                } else {
                    newImages.push(img);
                }
            }
            if (modified) {
                p.images = newImages;
                await p.save();
                updatedCount++;
            }
        }
        res.json({ message: `Successfully converted images to database URLs for ${updatedCount} products.` });
    } catch (error) {
        res.status(500).json({ message: "Error converting images", error: error.message });
    }
});

// GET single product by ID
app.get('/api/products/:id', async (req, res) => {
    try {
        const product = await Product.findById(req.params.id).lean();
        if (!product || isDisallowedHomeDecorPayload(product)) {
            return res.status(404).json({ message: "Product not found" });
        }
        res.json(stripProductPricing({
            ...product,
            id: product._id || product.id,
            applications: normalizeProductApplications(product)
        }));
    } catch (error) {
        res.status(500).json({ message: "Error fetching product", error: error.message });
    }
});

const sanitizeProductApplicationBody = (body) => {
    const cleanedBody = stripProductPricing(body || {});
    const hasAppFields = cleanedBody && (
        Array.isArray(cleanedBody.applications) ||
        Array.isArray(cleanedBody.interior) ||
        Array.isArray(cleanedBody.exterior)
    );
    if (!hasAppFields) return cleanedBody;
    const normalized = normalizeApplicationList([
        ...(Array.isArray(cleanedBody.applications) ? cleanedBody.applications : []),
        ...(Array.isArray(cleanedBody.interior) ? cleanedBody.interior : []),
        ...(Array.isArray(cleanedBody.exterior) ? cleanedBody.exterior : [])
    ]);
    return {
        ...cleanedBody,
        applications: normalized,
        interior: normalized,
        exterior: []
    };
};

// POST create a new product
app.post('/api/products', async (req, res) => {
    try {
        if (isDisallowedHomeDecorPayload(req.body)) {
            return res.status(400).json({ message: "Home Decor category has been removed" });
        }
        const newProduct = new Product(sanitizeProductApplicationBody(req.body));
        const savedProduct = await newProduct.save();
        res.status(201).json(savedProduct);
    } catch (error) {
        res.status(400).json({ message: "Error creating product", error: error.message });
    }
});

// PUT update a product by ID
app.put('/api/products/:id', async (req, res) => {
    try {
        if (isDisallowedHomeDecorPayload(req.body)) {
            return res.status(400).json({ message: "Home Decor category has been removed" });
        }
        const updatedProduct = await Product.findByIdAndUpdate(
            req.params.id,
            sanitizeProductApplicationBody(req.body),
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

// GET finish enum values (for frontend dropdowns)
app.get('/api/enums/finish', (req, res) => {
    res.json(Product.FINISH_ENUM);
});

// GET category enum values (for frontend dropdowns)
app.get('/api/enums/category', (req, res) => {
    res.json(Product.CATEGORY_ENUM);
});

// GET canonical 6 application values (for frontend dropdowns)
app.get('/api/enums/applications', (req, res) => {
    res.json(CANONICAL_APPLICATIONS);
});

// ===== ENQUIRY CRUD & REAL-TIME SSE ROUTES =====
const enquiryStreamClients = new Set();

const serializeEnquiry = (doc) => {
    if (!doc) return null;
    const obj = typeof doc.toJSON === 'function' ? doc.toJSON() : { ...doc };
    if (obj._id) {
        obj.id = String(obj._id);
        delete obj._id;
    }
    return obj;
};

const broadcastEnquiryEvent = (eventName, payload) => {
    const frame = `event: ${eventName}\ndata: ${JSON.stringify(payload)}\n\n`;
    for (const clientRes of enquiryStreamClients) {
        try {
            clientRes.write(frame);
        } catch {
            enquiryStreamClients.delete(clientRes);
        }
    }
};

// Live SSE stream for Admin Panel instant enquiry notifications
app.get('/api/enquiries/stream', async (req, res) => {
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    res.setHeader('X-Accel-Buffering', 'no');
    if (typeof res.flushHeaders === 'function') res.flushHeaders();

    enquiryStreamClients.add(res);
    try {
        const unseenCount = await Enquiry.countDocuments({ isSeen: false });
        res.write(`event: init\ndata: ${JSON.stringify({ unseenCount })}\n\n`);
    } catch {
        // Ignore transient count error on initial connect
    }

    const heartbeat = setInterval(() => {
        try {
            res.write(': ping\n\n');
        } catch {
            clearInterval(heartbeat);
            enquiryStreamClients.delete(res);
        }
    }, 25000);

    req.on('close', () => {
        clearInterval(heartbeat);
        enquiryStreamClients.delete(res);
    });
});

// GET all enquiries sorted newest-first alongside unseenCount
app.get('/api/enquiries', async (req, res) => {
    try {
        const docs = await Enquiry.find().sort({ createdAt: -1 }).lean();
        const enquiries = docs.map(serializeEnquiry);
        const unseenCount = enquiries.filter((item) => !item.isSeen).length;
        res.json({
            enquiries,
            unseenCount,
            totalCount: enquiries.length,
        });
    } catch (error) {
        res.status(500).json({ message: 'Error fetching enquiries', error: error.message });
    }
});

// GET unseen enquiry count
app.get('/api/enquiries/unseen-count', async (req, res) => {
    try {
        const unseenCount = await Enquiry.countDocuments({ isSeen: false });
        res.json({ unseenCount });
    } catch (error) {
        res.status(500).json({ message: 'Error counting unseen enquiries', error: error.message });
    }
});

// POST submit new enquiry (defaults to unseen)
app.post('/api/enquiries', async (req, res) => {
    try {
        const { fullName, mobileNumber, requirements, sourcePage } = req.body || {};
        const cleanName = String(fullName || '').trim();
        const cleanMobile = String(mobileNumber || '').trim();
        const cleanRequirements = String(requirements || '').trim();

        if (!cleanName) {
            return res.status(400).json({ message: 'Full Name is required.' });
        }
        const digitsOnly = cleanMobile.replace(/\D/g, '');
        if (digitsOnly.length < 10 || digitsOnly.length > 15) {
            return res.status(400).json({ message: 'Please enter a valid 10-digit Mobile Number.' });
        }
        if (!cleanRequirements) {
            return res.status(400).json({ message: 'Your requirements are required.' });
        }

        const enquiry = new Enquiry({
            fullName: cleanName,
            mobileNumber: cleanMobile,
            requirements: cleanRequirements,
            sourcePage: String(sourcePage || '/').trim() || '/',
            isSeen: false,
            seenAt: null,
        });

        const saved = await enquiry.save();
        const serialized = serializeEnquiry(saved);
        const unseenCount = await Enquiry.countDocuments({ isSeen: false });

        broadcastEnquiryEvent('enquiry:created', { enquiry: serialized, unseenCount });
        res.status(201).json({ enquiry: serialized, unseenCount });
    } catch (error) {
        res.status(400).json({ message: 'Error saving enquiry', error: error.message });
    }
});

// PATCH / PUT mark an enquiry as seen when clicked in Admin Panel
const handleMarkEnquirySeen = async (req, res) => {
    try {
        const updated = await Enquiry.findByIdAndUpdate(
            req.params.id,
            { $set: { isSeen: true, seenAt: new Date() } },
            { returnDocument: 'after' }
        );
        if (!updated) {
            return res.status(404).json({ message: 'Enquiry not found' });
        }
        const serialized = serializeEnquiry(updated);
        const unseenCount = await Enquiry.countDocuments({ isSeen: false });

        broadcastEnquiryEvent('enquiry:updated', { enquiry: serialized, unseenCount });
        res.json({ enquiry: serialized, unseenCount });
    } catch (error) {
        res.status(400).json({ message: 'Error marking enquiry as seen', error: error.message });
    }
};

app.patch('/api/enquiries/:id/seen', handleMarkEnquirySeen);
app.put('/api/enquiries/:id/seen', handleMarkEnquirySeen);

// DELETE an enquiry
app.delete('/api/enquiries/:id', async (req, res) => {
    try {
        const deleted = await Enquiry.findByIdAndDelete(req.params.id);
        if (!deleted) {
            return res.status(404).json({ message: 'Enquiry not found' });
        }
        const unseenCount = await Enquiry.countDocuments({ isSeen: false });
        broadcastEnquiryEvent('enquiry:deleted', { id: String(req.params.id), unseenCount });
        res.json({ message: 'Enquiry deleted successfully', unseenCount });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting enquiry', error: error.message });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
