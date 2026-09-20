const asyncHandler = require('express-async-handler');
const Product = require('../models/Product');

// @desc    Get all products with filtering, search, sorting, pagination
// @route   GET /api/products
// @access  Public
// Supported query params:
//   keyword, category, subCategory, brand, gender, minPrice, maxPrice,
//   size, color, rating, sort ('price_asc'|'price_desc'|'newest'|'rating'|'popular'),
//   page, limit
const getProducts = asyncHandler(async (req, res) => {
  const {
    keyword,
    category,
    subCategory,
    brand,
    gender,
    minPrice,
    maxPrice,
    size,
    color,
    rating,
    sort,
    page = 1,
    limit = 12,
  } = req.query;

  const query = { isActive: true };

  if (keyword) {
    query.$text = { $search: keyword };
  }
  if (category) query.category = category;
  if (subCategory) query.subCategory = subCategory;
  if (brand) query.brand = brand;
  if (gender) query.gender = gender;
  if (rating) query.ratingsAverage = { $gte: Number(rating) };

  if (minPrice || maxPrice) {
    query.price = {};
    if (minPrice) query.price.$gte = Number(minPrice);
    if (maxPrice) query.price.$lte = Number(maxPrice);
  }

  if (size || color) {
    query.variants = { $elemMatch: {} };
    if (size) query.variants.$elemMatch.size = size;
    if (color) query.variants.$elemMatch.color = color;
  }

  const sortMap = {
    price_asc: { price: 1 },
    price_desc: { price: -1 },
    newest: { createdAt: -1 },
    rating: { ratingsAverage: -1 },
    popular: { numReviews: -1 },
  };
  const sortOption = sortMap[sort] || { createdAt: -1 };

  const pageNum = Math.max(1, Number(page));
  const limitNum = Math.min(50, Math.max(1, Number(limit)));
  const skip = (pageNum - 1) * limitNum;

  const [products, total] = await Promise.all([
    Product.find(query)
      .select('-reviews')
      .sort(sortOption)
      .skip(skip)
      .limit(limitNum),
    Product.countDocuments(query),
  ]);

  res.json({
    success: true,
    count: products.length,
    total,
    page: pageNum,
    pages: Math.ceil(total / limitNum),
    products,
  });
});

// @desc    Get a single product by ID
// @route   GET /api/products/:id
// @access  Public
const getProductById = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id).populate(
    'reviews.user',
    'name avatar'
  );

  if (!product || !product.isActive) {
    res.status(404);
    throw new Error('Product not found');
  }

  res.json({ success: true, product });
});

// @desc    Get featured products (for homepage)
// @route   GET /api/products/featured
// @access  Public
const getFeaturedProducts = asyncHandler(async (req, res) => {
  const products = await Product.find({ isFeatured: true, isActive: true })
    .select('-reviews')
    .limit(8);
  res.json({ success: true, count: products.length, products });
});

// @desc    Create a new product
// @route   POST /api/products
// @access  Private/Admin
const createProduct = asyncHandler(async (req, res) => {
  const {
    name,
    description,
    category,
    subCategory,
    brand,
    gender,
    price,
    discountPrice,
    images,
    variants,
    isFeatured,
    tags,
  } = req.body;

  if (!name || !description || !category || price == null) {
    res.status(400);
    throw new Error('Please provide name, description, category and price');
  }

  const product = await Product.create({
    name,
    description,
    category,
    subCategory,
    brand,
    gender,
    price,
    discountPrice,
    images: images || [],
    variants: variants || [],
    isFeatured: isFeatured || false,
    tags: tags || [],
    createdBy: req.user._id,
  });

  res.status(201).json({ success: true, product });
});

// @desc    Update a product
// @route   PUT /api/products/:id
// @access  Private/Admin
const updateProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  const updatableFields = [
    'name',
    'description',
    'category',
    'subCategory',
    'brand',
    'gender',
    'price',
    'discountPrice',
    'images',
    'variants',
    'isFeatured',
    'isActive',
    'tags',
  ];

  updatableFields.forEach((field) => {
    if (req.body[field] !== undefined) product[field] = req.body[field];
  });

  const updatedProduct = await product.save();
  res.json({ success: true, product: updatedProduct });
});

// @desc    Delete a product (soft delete by default, hard delete with ?hard=true)
// @route   DELETE /api/products/:id
// @access  Private/Admin
const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  if (req.query.hard === 'true') {
    await product.deleteOne();
    return res.json({ success: true, message: 'Product permanently deleted' });
  }

  product.isActive = false;
  await product.save();
  res.json({ success: true, message: 'Product deactivated (soft deleted)' });
});

// @desc    Update stock for a specific size/color variant
// @route   PUT /api/products/:id/stock
// @access  Private/Admin
const updateVariantStock = asyncHandler(async (req, res) => {
  const { size, color, stock } = req.body;
  const product = await Product.findById(req.params.id);

  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  const variant = product.variants.find((v) => v.size === size && v.color === color);

  if (!variant) {
    // create the variant if it doesn't exist yet
    product.variants.push({ size, color, stock });
  } else {
    variant.stock = stock;
  }

  const updatedProduct = await product.save();
  res.json({ success: true, product: updatedProduct });
});

// @desc    Add a review to a product
// @route   POST /api/products/:id/reviews
// @access  Private
const addProductReview = asyncHandler(async (req, res) => {
  const { rating, comment } = req.body;

  if (!rating || !comment) {
    res.status(400);
    throw new Error('Please provide a rating and comment');
  }

  const product = await Product.findById(req.params.id);
  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  const alreadyReviewed = product.reviews.find(
    (r) => r.user.toString() === req.user._id.toString()
  );
  if (alreadyReviewed) {
    res.status(400);
    throw new Error('You have already reviewed this product');
  }

  product.reviews.push({
    user: req.user._id,
    name: req.user.name,
    rating: Number(rating),
    comment,
  });

  product.numReviews = product.reviews.length;
  product.ratingsAverage =
    product.reviews.reduce((sum, r) => sum + r.rating, 0) / product.reviews.length;

  await product.save();
  res.status(201).json({ success: true, message: 'Review added' });
});

// @desc    Get distinct filter values (categories, brands) for building storefront filters
// @route   GET /api/products/filters
// @access  Public
const getFilterOptions = asyncHandler(async (req, res) => {
  const [categories, brands] = await Promise.all([
    Product.distinct('category', { isActive: true }),
    Product.distinct('brand', { isActive: true }),
  ]);
  res.json({ success: true, categories, brands });
});

module.exports = {
  getProducts,
  getProductById,
  getFeaturedProducts,
  createProduct,
  updateProduct,
  deleteProduct,
  updateVariantStock,
  addProductReview,
  getFilterOptions,
};
