import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(__dirname, '../../.env') });

import User from '../models/user.model';
import Category from '../models/category.model';
import Product from '../models/product.model';

const CATEGORIES = [
  { name: 'Fruits & Vegetables', slug: 'fruits-vegetables', image: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=400&h=400&fit=crop&auto=format', description: 'Fresh farm-to-table produce' },
  { name: 'Dairy & Eggs', slug: 'dairy-eggs', image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400&h=400&fit=crop&auto=format', description: 'Fresh dairy products and eggs' },
  { name: 'Beverages', slug: 'beverages', image: 'https://images.unsplash.com/photo-1595981267035-7b04ca84a82d?w=400&h=400&fit=crop&auto=format', description: 'Juices, sodas, water and more' },
  { name: 'Snacks', slug: 'snacks', image: 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=400&h=400&fit=crop&auto=format', description: 'Chips, biscuits and snack items' },
  { name: 'Grains & Staples', slug: 'grains-staples', image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&h=400&fit=crop&auto=format', description: 'Rice, wheat, pulses and more' },
  { name: 'Cleaning & Household', slug: 'cleaning-household', image: 'https://images.unsplash.com/photo-1563453392212-326f5e854473?w=400&h=400&fit=crop&auto=format', description: 'Home cleaning essentials' },
  { name: 'Personal Care', slug: 'personal-care', image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400&h=400&fit=crop&auto=format', description: 'Skincare, hygiene and wellness' },
  { name: 'Bakery', slug: 'bakery', image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=400&fit=crop&auto=format', description: 'Fresh bread, cakes and more' },
  { name: 'Meat & Seafood', slug: 'meat-seafood', image: 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=400&h=400&fit=crop&auto=format', description: 'Fresh meat and seafood' },
  { name: 'Frozen Foods', slug: 'frozen-foods', image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&h=400&fit=crop&auto=format', description: 'Frozen meals and ingredients' },
];

async function seed() {
  try {
    const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/shopnest';
    await mongoose.connect(uri);
    console.log('Connected to MongoDB');

    // Clear existing data
    await Promise.all([
      User.deleteMany({}),
      Category.deleteMany({}),
      Product.deleteMany({}),
    ]);
    console.log('Cleared existing data');

    // Seed admin user
    const admin = await User.create({
      phone: '9999999999',
      name: 'Admin User',
      role: 'admin',
      isVerified: true,
    });
    console.log('Created admin user — phone: 9999999999');

    // Seed categories
    const categories = await Category.insertMany(CATEGORIES);
    console.log(`Created ${categories.length} categories`);

    const catMap = Object.fromEntries(categories.map((c) => [c.slug, c._id]));

    // Seed products
    const products = [
      // Fruits & Vegetables
      { name: 'Fresh Tomatoes', slug: 'fresh-tomatoes', description: 'Farm-fresh red tomatoes, rich in lycopene and vitamins. Perfect for curries and salads.', price: 49, discountPrice: 39, images: ['https://images.unsplash.com/photo-1546470427-227c4b9f6f7a?w=600&h=600&fit=crop&auto=format'], category: catMap['fruits-vegetables'], stock: 200, rating: 4.5, numReviews: 32, isFeatured: true, unit: 'kg', brand: 'Farm Fresh' },
      { name: 'Organic Bananas', slug: 'organic-bananas', description: 'Sweet organic bananas, naturally ripened. Great energy source.', price: 59, images: ['https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=600&h=600&fit=crop&auto=format'], category: catMap['fruits-vegetables'], stock: 150, rating: 4.3, numReviews: 18, isFeatured: true, unit: 'dozen', brand: 'Organic Valley' },
      { name: 'Baby Spinach', slug: 'baby-spinach', description: 'Tender baby spinach leaves, pre-washed and ready to eat. Rich in iron and calcium.', price: 45, discountPrice: 35, images: ['https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=600&h=600&fit=crop&auto=format'], category: catMap['fruits-vegetables'], stock: 80, rating: 4.6, numReviews: 24, unit: '250g' },
      { name: 'Red Apples (Pack of 6)', slug: 'red-apples-pack-6', description: 'Crisp, sweet red apples sourced from Himachal Pradesh.', price: 149, discountPrice: 129, images: ['https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?w=600&h=600&fit=crop&auto=format'], category: catMap['fruits-vegetables'], stock: 120, rating: 4.7, numReviews: 45, isFeatured: true, unit: 'pack' },
      { name: 'Fresh Ginger', slug: 'fresh-ginger', description: 'Aromatic fresh ginger, essential for Indian cooking and herbal teas.', price: 30, images: ['https://images.unsplash.com/photo-1615485500704-8e990f9900f7?w=600&h=600&fit=crop&auto=format'], category: catMap['fruits-vegetables'], stock: 300, rating: 4.2, numReviews: 12, unit: '250g' },

      // Dairy & Eggs
      { name: 'Full Cream Milk', slug: 'full-cream-milk', description: 'Fresh full cream milk from local dairy farms. Pasteurized and homogenized.', price: 62, images: ['https://images.unsplash.com/photo-1563636619-e9143da7973b?w=600&h=600&fit=crop&auto=format'], category: catMap['dairy-eggs'], stock: 100, rating: 4.5, numReviews: 56, isFeatured: true, unit: 'litre', brand: 'Amul' },
      { name: 'Farm Fresh Eggs (Tray of 30)', slug: 'farm-fresh-eggs-30', description: 'Large brown eggs from free-range hens. Rich in protein and omega-3.', price: 195, discountPrice: 179, images: ['https://images.unsplash.com/photo-1607791099929-d4deecc07ff6?w=600&h=600&fit=crop&auto=format'], category: catMap['dairy-eggs'], stock: 60, rating: 4.6, numReviews: 88, isFeatured: true, unit: 'tray', brand: 'Country Eggs' },
      { name: 'Salted Butter', slug: 'salted-butter', description: 'Creamy salted butter, made from the finest quality milk.', price: 55, images: ['https://images.unsplash.com/photo-1598103442097-8b74394b95c8?w=600&h=600&fit=crop&auto=format'], category: catMap['dairy-eggs'], stock: 90, rating: 4.4, numReviews: 30, unit: '100g', brand: 'Amul' },
      { name: 'Greek Yogurt', slug: 'greek-yogurt', description: 'Thick, creamy Greek yogurt. High protein, low fat. Great for breakfast.', price: 89, discountPrice: 75, images: ['https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600&h=600&fit=crop&auto=format'], category: catMap['dairy-eggs'], stock: 75, rating: 4.3, numReviews: 22, unit: '400g', brand: 'Epigamia' },

      // Beverages
      { name: 'Orange Juice (1L)', slug: 'orange-juice-1l', description: '100% pure squeezed orange juice, no added sugar or preservatives.', price: 120, discountPrice: 99, images: ['https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=600&h=600&fit=crop&auto=format'], category: catMap['beverages'], stock: 80, rating: 4.5, numReviews: 67, isFeatured: true, unit: 'litre', brand: 'Tropicana' },
      { name: 'Green Tea Pack (25 bags)', slug: 'green-tea-25', description: 'Premium green tea bags from Darjeeling. Rich in antioxidants.', price: 145, images: ['https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600&h=600&fit=crop&auto=format'], category: catMap['beverages'], stock: 120, rating: 4.7, numReviews: 89, unit: 'pack', brand: 'Twinings' },
      { name: 'Mineral Water (24 Pack)', slug: 'mineral-water-24', description: 'Natural mineral water sourced from the Himalayan springs. Pack of 24 x 500ml.', price: 299, discountPrice: 249, images: ['https://images.unsplash.com/photo-1523362628745-0c100150b504?w=600&h=600&fit=crop&auto=format'], category: catMap['beverages'], stock: 50, rating: 4.2, numReviews: 44, unit: 'pack', brand: 'Bisleri' },

      // Snacks
      { name: 'Masala Chips (Large)', slug: 'masala-chips-large', description: 'Crispy potato chips with authentic Indian masala flavoring.', price: 40, discountPrice: 35, images: ['https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=600&h=600&fit=crop&auto=format'], category: catMap['snacks'], stock: 200, rating: 4.1, numReviews: 120, isFeatured: true, unit: '90g', brand: "Lay's" },
      { name: 'Mixed Nuts & Dry Fruits', slug: 'mixed-nuts-dry-fruits', description: 'Premium mix of cashews, almonds, raisins and pistachios. Healthy and delicious.', price: 349, discountPrice: 299, images: ['https://images.unsplash.com/photo-1549590143-d5855148a9d5?w=600&h=600&fit=crop&auto=format'], category: catMap['snacks'], stock: 80, rating: 4.8, numReviews: 67, isFeatured: true, unit: '500g', brand: 'Happilo' },
      { name: 'Digestive Biscuits', slug: 'digestive-biscuits', description: 'Crispy whole wheat digestive biscuits. Great with tea.', price: 89, images: ['https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=600&fit=crop&auto=format'], category: catMap['snacks'], stock: 150, rating: 4.3, numReviews: 45, unit: '400g', brand: 'McVities' },

      // Grains & Staples
      { name: 'Basmati Rice (5kg)', slug: 'basmati-rice-5kg', description: 'Premium aged Basmati rice from the foothills of the Himalayas. Long grain, aromatic.', price: 599, discountPrice: 549, images: ['https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600&h=600&fit=crop&auto=format'], category: catMap['grains-staples'], stock: 60, rating: 4.7, numReviews: 134, isFeatured: true, unit: 'bag', brand: 'India Gate' },
      { name: 'Whole Wheat Flour (10kg)', slug: 'whole-wheat-flour-10kg', description: 'Stone-ground whole wheat flour (atta). Perfect for rotis and parathas.', price: 399, discountPrice: 349, images: ['https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=600&h=600&fit=crop&auto=format'], category: catMap['grains-staples'], stock: 80, rating: 4.5, numReviews: 89, unit: 'bag', brand: 'Aashirvaad' },
      { name: 'Toor Dal (1kg)', slug: 'toor-dal-1kg', description: 'Split pigeon peas (Arhar dal). Essential for everyday dal dishes.', price: 129, images: ['https://images.unsplash.com/photo-1585032226651-759b368d7246?w=600&h=600&fit=crop&auto=format'], category: catMap['grains-staples'], stock: 200, rating: 4.4, numReviews: 56, unit: 'kg', brand: 'Tata Sampann' },

      // Cleaning & Household
      { name: 'Dishwash Liquid (750ml)', slug: 'dishwash-liquid-750ml', description: 'Powerful grease-cutting dish washing liquid. Gentle on hands.', price: 115, discountPrice: 99, images: ['https://images.unsplash.com/photo-1585421514738-01798e348b17?w=600&h=600&fit=crop&auto=format'], category: catMap['cleaning-household'], stock: 120, rating: 4.2, numReviews: 34, unit: 'bottle', brand: 'Vim' },
      { name: 'Floor Cleaner (2L)', slug: 'floor-cleaner-2l', description: 'Anti-bacterial floor cleaner with fresh citrus fragrance.', price: 199, images: ['https://images.unsplash.com/photo-1563453392212-326f5e854473?w=600&h=600&fit=crop&auto=format'], category: catMap['cleaning-household'], stock: 80, rating: 4.1, numReviews: 22, unit: 'bottle', brand: 'Lizol' },

      // Personal Care
      { name: 'Aloe Vera Face Wash', slug: 'aloe-vera-face-wash', description: 'Gentle face wash with aloe vera extract. For all skin types.', price: 149, discountPrice: 129, images: ['https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600&h=600&fit=crop&auto=format'], category: catMap['personal-care'], stock: 90, rating: 4.4, numReviews: 67, unit: '150ml', brand: 'Himalaya' },
      { name: 'Moisturizing Lotion', slug: 'moisturizing-lotion', description: 'Deep moisturizing body lotion for soft, healthy skin. Non-greasy formula.', price: 199, discountPrice: 169, images: ['https://images.unsplash.com/photo-1631730486784-74757d4ff9ad?w=600&h=600&fit=crop&auto=format'], category: catMap['personal-care'], stock: 70, rating: 4.3, numReviews: 45, unit: '400ml', brand: 'Dove' },

      // Bakery
      { name: 'Whole Wheat Bread', slug: 'whole-wheat-bread', description: 'Freshly baked whole wheat sandwich bread. Soft, nutritious and delicious.', price: 45, images: ['https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&h=600&fit=crop&auto=format'], category: catMap['bakery'], stock: 50, rating: 4.2, numReviews: 28, unit: 'loaf', brand: "Harvest Gold" },
      { name: 'Chocolate Croissants (4-pack)', slug: 'chocolate-croissants-4-pack', description: 'Buttery, flaky croissants filled with rich Belgian chocolate.', price: 129, discountPrice: 109, images: ['https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600&h=600&fit=crop&auto=format'], category: catMap['bakery'], stock: 40, rating: 4.8, numReviews: 52, isFeatured: true, unit: 'pack' },
    ];

    await Product.insertMany(products);
    console.log(`Created ${products.length} products`);

    console.log('\n✅ Database seeded successfully!');
    console.log('\n🔑 Admin Login:');
    console.log('   Phone: 9999999999');
    console.log('   (Request OTP — will be shown in server console in dev mode)');

    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error);
    process.exit(1);
  }
}

seed();
