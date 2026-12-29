const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']);
const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
const Product = require('../models/Product');

const MONGO_URI = process.env.MONGODB_URI || 'mongodb+srv://Stoneo:Stoneo@stoneo.hydiprf.mongodb.net/?appName=stoneo';

async function seedExoticMarble() {
  try {
    const jsonPath = path.join(__dirname, '../../frontend/src/utils/exotic_marble.json');
    const exoticItems = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));

    await mongoose.connect(MONGO_URI);
    console.log(`Connected to MongoDB. Seeding ${exoticItems.length} exotic marble products...`);

    let inserted = 0;
    let updated = 0;

    for (let idx = 0; idx < exoticItems.length; idx++) {
      const item = exoticItems[idx];
      const payload = {
        name: item.name,
        category: 'Exotic Marble',
        categories: ['Exotic Marble', 'Imported Marble', 'Marble'],
        variety: item.material || 'Exotic Marble',
        colorCategory: item.color || 'Multicolor',
        color: item.color || 'Multicolor',
        origin: item.origin || 'Imported (Exotic Collection)',
        startingPrice: String(item.startingPrice || item.price || 250),
        maximumPrice: String(item.maxPrice || 650),
        price: String(item.price || 250),
        description: item.description || item.tagline || 'Exotic natural slab curated for luxury interiors.',
        features: item.features || ['Exotic Natural Slab', 'Bookmatch Ready'],
        finish: item.finish || ['Polished', 'Honed', 'Leathered'],
        thickness: item.thickness || '18 / 20 mm',
        images: item.images && item.images.length > 0 ? item.images : [item.image],
        interior: item.interior || ['Feature Back Paneling', 'Living Room Walls', 'Luxury Flooring'],
        exterior: item.exterior || ['Covered Feature Walls'],
        isBacklit: Boolean(item.isBacklit),
        sortOrder: 900 + idx
      };

      const existing = await Product.findOne({ name: item.name });
      if (!existing) {
        await Product.create(payload);
        inserted++;
      } else {
        await Product.findByIdAndUpdate(existing._id, payload);
        updated++;
      }
    }

    console.log(`Done! Inserted: ${inserted}, Updated: ${updated}`);
  } catch (err) {
    console.error('Error seeding exotic marble:', err);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seedExoticMarble();
