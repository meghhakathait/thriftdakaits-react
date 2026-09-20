// Run with: npm run seed        -> populates admin user + sample products
//           npm run seed:destroy -> wipes users/products/carts/wishlists/orders/coupons
require("node:dns/promises").setServers(["1.1.1.1", "8.8.8.8"]);
require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');

const User = require('../models/User');
const Product = require('../models/Product');
const Cart = require('../models/Cart');
const Wishlist = require('../models/Wishlist');
const Order = require('../models/Order');
const Coupon = require('../models/Coupon');

const sampleProducts = [
  {
    name: 'Classic Cotton T-Shirt',
    description: 'A soft, breathable 100% cotton t-shirt for everyday wear.',
    category: 'Clothing',
    subCategory: 'T-Shirts',
    brand: 'UrbanBasics',
    gender: 'Unisex',
    price: 599,
    discountPrice: 449,
    images: [{ url: 'https://picsum.photos/seed/tshirt1/600/700', altText: 'Classic Cotton T-Shirt' }],
    variants: [
      { size: 'S', color: 'Black', stock: 20 },
      { size: 'M', color: 'Black', stock: 25 },
      { size: 'L', color: 'Black', stock: 15 },
      { size: 'M', color: 'White', stock: 18 },
    ],
    isFeatured: true,
    tags: ['tshirt', 'casual', 'cotton'],
  },
  {
    name: 'Slim Fit Denim Jeans',
    description: 'Stretchable slim-fit jeans with a modern tapered leg.',
    category: 'Clothing',
    subCategory: 'Jeans',
    brand: 'DenimCo',
    gender: 'Men',
    price: 1799,
    images: [{ url: 'https://picsum.photos/seed/jeans1/600/700', altText: 'Slim Fit Denim Jeans' }],
    variants: [
      { size: '30', color: 'Blue', stock: 12 },
      { size: '32', color: 'Blue', stock: 20 },
      { size: '34', color: 'Blue', stock: 10 },
    ],
    isFeatured: true,
    tags: ['jeans', 'denim'],
  },
  {
    name: 'Running Sneakers',
    description: 'Lightweight running shoes with cushioned soles for daily training.',
    category: 'Shoes',
    subCategory: 'Sneakers',
    brand: 'SprintX',
    gender: 'Unisex',
    price: 2999,
    discountPrice: 2399,
    images: [{ url: 'https://picsum.photos/seed/shoes1/600/700', altText: 'Running Sneakers' }],
    variants: [
      { size: '7', color: 'White', stock: 10 },
      { size: '8', color: 'White', stock: 14 },
      { size: '9', color: 'Black', stock: 8 },
      { size: '10', color: 'Black', stock: 6 },
    ],
    isFeatured: true,
    tags: ['shoes', 'running', 'sneakers'],
  },
  {
    name: 'Leather Chelsea Boots',
    description: 'Premium leather Chelsea boots, perfect for casual and semi-formal outfits.',
    category: 'Shoes',
    subCategory: 'Boots',
    brand: 'CraftLeather',
    gender: 'Men',
    price: 4499,
    images: [{ url: 'https://picsum.photos/seed/boots1/600/700', altText: 'Leather Chelsea Boots' }],
    variants: [
      { size: '8', color: 'Brown', stock: 5 },
      { size: '9', color: 'Brown', stock: 7 },
      { size: '10', color: 'Black', stock: 4 },
    ],
    tags: ['boots', 'leather', 'formal'],
  },
  {
    name: 'Classic Baseball Cap',
    description: 'Adjustable cotton baseball cap with embroidered logo.',
    category: 'Hats',
    subCategory: 'Caps',
    brand: 'UrbanBasics',
    gender: 'Unisex',
    price: 399,
    images: [{ url: 'https://picsum.photos/seed/cap1/600/700', altText: 'Classic Baseball Cap' }],
    variants: [
      { size: 'One Size', color: 'Black', stock: 30 },
      { size: 'One Size', color: 'Navy', stock: 22 },
    ],
    tags: ['cap', 'hat', 'accessory'],
  },
  {
    name: 'Wool Blend Beanie',
    description: 'Warm knitted beanie made from a soft wool blend, ideal for winter.',
    category: 'Hats',
    subCategory: 'Beanies',
    brand: 'WarmWear',
    gender: 'Unisex',
    price: 349,
    discountPrice: 279,
    images: [{ url: 'https://picsum.photos/seed/beanie1/600/700', altText: 'Wool Blend Beanie' }],
    variants: [
      { size: 'One Size', color: 'Grey', stock: 25 },
      { size: 'One Size', color: 'Maroon', stock: 15 },
    ],
    tags: ['beanie', 'winter', 'hat'],
  },
];

const sampleCoupons = [
  {
    code: 'WELCOME10',
    description: '10% off for new customers',
    discountType: 'percentage',
    discountValue: 10,
    maxDiscountAmount: 300,
    minPurchaseAmount: 500,
    expiryDate: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000),
    usageLimit: 500,
    perUserLimit: 1,
  },
  {
    code: 'FLAT200',
    description: 'Flat ₹200 off on orders above ₹1500',
    discountType: 'fixed',
    discountValue: 200,
    minPurchaseAmount: 1500,
    expiryDate: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000),
    usageLimit: null,
    perUserLimit: 2,
  },
];

const importData = async () => {
  try {
    await connectDB();

    const adminEmail = (process.env.ADMIN_EMAIL || 'admin@example.com').toLowerCase();
    let admin = await User.findOne({ email: adminEmail });
    if (!admin) {
      admin = await User.create({
        name: process.env.ADMIN_NAME || 'Admin User',
        email: adminEmail,
        password: process.env.ADMIN_PASSWORD || 'Admin@12345',
        role: 'admin',
      });
      console.log(`Admin user created: ${adminEmail}`);
    } else {
      console.log(`Admin user already exists: ${adminEmail}`);
    }

    await Product.deleteMany();
    const productsWithCreator = sampleProducts.map((p) => ({ ...p, createdBy: admin._id }));
    await Product.insertMany(productsWithCreator);
    console.log(`${productsWithCreator.length} sample products inserted`);

    await Coupon.deleteMany();
    const couponsWithCreator = sampleCoupons.map((c) => ({ ...c, createdBy: admin._id }));
    await Coupon.insertMany(couponsWithCreator);
    console.log(`${couponsWithCreator.length} sample coupons inserted`);

    console.log('Seeding complete!');
    process.exit(0);
  } catch (error) {
    console.error(`Seeding failed: ${error.message}`);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await connectDB();
    await Promise.all([
      Product.deleteMany(),
      Coupon.deleteMany(),
      Cart.deleteMany(),
      Wishlist.deleteMany(),
      Order.deleteMany(),
      User.deleteMany({ role: { $ne: 'admin' } }), // keep admin accounts intact
    ]);
    console.log('Data destroyed (non-admin users, products, coupons, carts, wishlists, orders)');
    process.exit(0);
  } catch (error) {
    console.error(`Destroy failed: ${error.message}`);
    process.exit(1);
  }
};

if (process.argv[2] === '-d') {
  destroyData();
} else {
  importData();
}
