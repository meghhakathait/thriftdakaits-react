const asyncHandler = require('express-async-handler');
const Cart = require('../models/Cart');
const Product = require('../models/Product');

// Helper to find or lazily create a user's cart
const getOrCreateCart = async (userId) => {
  let cart = await Cart.findOne({ user: userId });
  if (!cart) {
    cart = await Cart.create({ user: userId, items: [] });
  }
  return cart;
};

// @desc    Get current user's cart
// @route   GET /api/cart
// @access  Private
const getCart = asyncHandler(async (req, res) => {
  const cart = await getOrCreateCart(req.user._id);
  res.json({ success: true, cart });
});

// @desc    Add an item to the cart (or increase quantity if it already exists)
// @route   POST /api/cart/items
// @access  Private
const addItemToCart = asyncHandler(async (req, res) => {
  const { productId, size, color, quantity = 1 } = req.body;

  if (!productId || !size || !color) {
    res.status(400);
    throw new Error('Please provide productId, size and color');
  }

  const product = await Product.findById(productId);
  if (!product || !product.isActive) {
    res.status(404);
    throw new Error('Product not found');
  }

  const variant = product.variants.find((v) => v.size === size && v.color === color);
  if (!variant) {
    res.status(400);
    throw new Error('Selected size/color combination is not available');
  }
  if (variant.stock < quantity) {
    res.status(400);
    throw new Error(`Only ${variant.stock} item(s) left in stock for this option`);
  }

  const cart = await getOrCreateCart(req.user._id);
  const existingItem = cart.items.find(
    (item) =>
      item.product.toString() === productId && item.size === size && item.color === color
  );

  if (existingItem) {
    const newQty = existingItem.quantity + Number(quantity);
    if (newQty > variant.stock) {
      res.status(400);
      throw new Error(`Only ${variant.stock} item(s) left in stock for this option`);
    }
    existingItem.quantity = newQty;
  } else {
    cart.items.push({
      product: product._id,
      name: product.name,
      image: product.images?.[0]?.url || '',
      size,
      color,
      price: product.finalPrice,
      quantity: Number(quantity),
    });
  }

  await cart.save();
  res.status(201).json({ success: true, cart });
});

// @desc    Update quantity of a cart item
// @route   PUT /api/cart/items/:itemId
// @access  Private
const updateCartItem = asyncHandler(async (req, res) => {
  const { quantity } = req.body;

  if (!quantity || quantity < 1) {
    res.status(400);
    throw new Error('Quantity must be at least 1');
  }

  const cart = await getOrCreateCart(req.user._id);
  const item = cart.items.id(req.params.itemId);

  if (!item) {
    res.status(404);
    throw new Error('Cart item not found');
  }

  const product = await Product.findById(item.product);
  const variant = product?.variants.find((v) => v.size === item.size && v.color === item.color);

  if (variant && quantity > variant.stock) {
    res.status(400);
    throw new Error(`Only ${variant.stock} item(s) left in stock for this option`);
  }

  item.quantity = quantity;
  await cart.save();

  res.json({ success: true, cart });
});

// @desc    Remove an item from the cart
// @route   DELETE /api/cart/items/:itemId
// @access  Private
const removeCartItem = asyncHandler(async (req, res) => {
  const cart = await getOrCreateCart(req.user._id);
  const item = cart.items.id(req.params.itemId);

  if (!item) {
    res.status(404);
    throw new Error('Cart item not found');
  }

  item.deleteOne();
  await cart.save();

  res.json({ success: true, cart });
});

// @desc    Clear entire cart
// @route   DELETE /api/cart
// @access  Private
const clearCart = asyncHandler(async (req, res) => {
  const cart = await getOrCreateCart(req.user._id);
  cart.items = [];
  cart.coupon = undefined;
  await cart.save();

  res.json({ success: true, cart });
});

module.exports = {
  getCart,
  addItemToCart,
  updateCartItem,
  removeCartItem,
  clearCart,
  getOrCreateCart,
};
