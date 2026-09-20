const asyncHandler = require('express-async-handler');
const crypto = require('crypto');
const Order = require('../models/Order');
const Product = require('../models/Product');
const Coupon = require('../models/Coupon');
const { getOrCreateCart } = require('./cartController');

const TAX_RATE = 0.05; // 5% flat tax, adjust as needed
const FREE_SHIPPING_THRESHOLD = 999;
const FLAT_SHIPPING_FEE = 79;

// Simulates a payment gateway call. Always "succeeds" unless method is
// explicitly CashOnDelivery (which stays Pending until delivery).
const mockProcessPayment = (method) => {
  if (method === 'CashOnDelivery') {
    return { status: 'Pending', transactionId: null, paidAt: null };
  }
  return {
    status: 'Paid',
    transactionId: `MOCK-${crypto.randomBytes(8).toString('hex').toUpperCase()}`,
    paidAt: new Date(),
  };
};

// @desc    Create an order from the current cart (checkout)
// @route   POST /api/orders
// @access  Private
const createOrder = asyncHandler(async (req, res) => {
  const { shippingAddress, paymentMethod } = req.body;

  if (!shippingAddress || !paymentMethod) {
    res.status(400);
    throw new Error('Please provide shippingAddress and paymentMethod');
  }

  const cart = await getOrCreateCart(req.user._id);
  if (cart.items.length === 0) {
    res.status(400);
    throw new Error('Your cart is empty');
  }

  // Re-validate stock and lock in current prices at checkout time
  const orderItems = [];
  for (const item of cart.items) {
    const product = await Product.findById(item.product);
    if (!product || !product.isActive) {
      res.status(400);
      throw new Error(`"${item.name}" is no longer available`);
    }
    const variant = product.variants.find((v) => v.size === item.size && v.color === item.color);
    if (!variant || variant.stock < item.quantity) {
      res.status(400);
      throw new Error(`Insufficient stock for "${item.name}" (${item.size}/${item.color})`);
    }
    orderItems.push({
      product: product._id,
      name: product.name,
      image: product.images?.[0]?.url || '',
      size: item.size,
      color: item.color,
      price: item.price,
      quantity: item.quantity,
    });
  }

  const itemsPrice = cart.subtotal;
  const discountAmount = cart.discountAmount;
  const priceAfterDiscount = Math.max(0, itemsPrice - discountAmount);
  const shippingPrice = priceAfterDiscount >= FREE_SHIPPING_THRESHOLD ? 0 : FLAT_SHIPPING_FEE;
  const taxPrice = Math.round(priceAfterDiscount * TAX_RATE);
  const totalPrice = priceAfterDiscount + shippingPrice + taxPrice;

  const paymentResult = mockProcessPayment(paymentMethod);

  const order = await Order.create({
    user: req.user._id,
    orderItems,
    shippingAddress,
    paymentInfo: {
      method: paymentMethod,
      status: paymentResult.status,
      transactionId: paymentResult.transactionId,
      paidAt: paymentResult.paidAt,
    },
    itemsPrice,
    shippingPrice,
    taxPrice,
    discountAmount,
    couponCode: cart.coupon?.code,
    totalPrice,
    orderStatus: 'Pending',
    statusHistory: [{ status: 'Pending', note: 'Order placed' }],
  });

  // Decrement stock for each purchased variant
  for (const item of orderItems) {
    await Product.updateOne(
      { _id: item.product, 'variants.size': item.size, 'variants.color': item.color },
      { $inc: { 'variants.$.stock': -item.quantity, totalStock: -item.quantity } }
    );
  }

  // Record coupon usage
  if (cart.coupon?.code) {
    const coupon = await Coupon.findOne({ code: cart.coupon.code });
    if (coupon) {
      coupon.usedCount += 1;
      const userUsage = coupon.usedBy.find(
        (u) => u.user.toString() === req.user._id.toString()
      );
      if (userUsage) userUsage.count += 1;
      else coupon.usedBy.push({ user: req.user._id, count: 1 });
      await coupon.save();
    }
  }

  // Empty the cart after successful checkout
  cart.items = [];
  cart.coupon = undefined;
  await cart.save();

  res.status(201).json({ success: true, order });
});

// @desc    Get logged-in user's own orders
// @route   GET /api/orders/my-orders
// @access  Private
const getMyOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json({ success: true, count: orders.length, orders });
});

// @desc    Get a single order (owner or admin only)
// @route   GET /api/orders/:id
// @access  Private
const getOrderById = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id).populate('user', 'name email');

  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }

  const isOwner = order.user._id.toString() === req.user._id.toString();
  if (!isOwner && req.user.role !== 'admin') {
    res.status(403);
    throw new Error('Not authorized to view this order');
  }

  res.json({ success: true, order });
});

// @desc    Cancel an order (only while Pending/Processing)
// @route   PUT /api/orders/:id/cancel
// @access  Private
const cancelOrder = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id);

  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }
  if (order.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    res.status(403);
    throw new Error('Not authorized to cancel this order');
  }
  if (!['Pending', 'Processing'].includes(order.orderStatus)) {
    res.status(400);
    throw new Error(`Order cannot be cancelled once it is ${order.orderStatus}`);
  }

  order.orderStatus = 'Cancelled';
  order.cancelledAt = new Date();
  order.cancelReason = req.body.reason || 'Cancelled by user';
  order.statusHistory.push({ status: 'Cancelled', note: order.cancelReason });

  // Restock items
  for (const item of order.orderItems) {
    await Product.updateOne(
      { _id: item.product, 'variants.size': item.size, 'variants.color': item.color },
      { $inc: { 'variants.$.stock': item.quantity, totalStock: item.quantity } }
    );
  }

  // Mark mock payment refunded if it had been paid
  if (order.paymentInfo.status === 'Paid') {
    order.paymentInfo.status = 'Refunded';
  }

  await order.save();
  res.json({ success: true, message: 'Order cancelled', order });
});

// ----------------- Admin-only order management -----------------

// @desc    Get all orders (admin)
// @route   GET /api/orders
// @access  Private/Admin
const getAllOrders = asyncHandler(async (req, res) => {
  const { status, page = 1, limit = 20 } = req.query;

  const query = {};
  if (status) query.orderStatus = status;

  const pageNum = Math.max(1, Number(page));
  const limitNum = Math.min(100, Math.max(1, Number(limit)));

  const [orders, total] = await Promise.all([
    Order.find(query)
      .populate('user', 'name email')
      .sort({ createdAt: -1 })
      .skip((pageNum - 1) * limitNum)
      .limit(limitNum),
    Order.countDocuments(query),
  ]);

  res.json({
    success: true,
    count: orders.length,
    total,
    page: pageNum,
    pages: Math.ceil(total / limitNum),
    orders,
  });
});

// @desc    Update order status (admin)
// @route   PUT /api/orders/:id/status
// @access  Private/Admin
const updateOrderStatus = asyncHandler(async (req, res) => {
  const { status, note } = req.body;
  const validStatuses = ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];

  if (!validStatuses.includes(status)) {
    res.status(400);
    throw new Error(`Status must be one of: ${validStatuses.join(', ')}`);
  }

  const order = await Order.findById(req.params.id);
  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }

  order.orderStatus = status;
  order.statusHistory.push({ status, note });

  if (status === 'Delivered') {
    order.deliveredAt = new Date();
    if (order.paymentInfo.method === 'CashOnDelivery') {
      order.paymentInfo.status = 'Paid';
      order.paymentInfo.paidAt = new Date();
      order.paymentInfo.transactionId = `MOCK-COD-${crypto
        .randomBytes(6)
        .toString('hex')
        .toUpperCase()}`;
    }
  }

  if (status === 'Cancelled' && order.orderStatus !== 'Cancelled') {
    for (const item of order.orderItems) {
      await Product.updateOne(
        { _id: item.product, 'variants.size': item.size, 'variants.color': item.color },
        { $inc: { 'variants.$.stock': item.quantity, totalStock: item.quantity } }
      );
    }
  }

  await order.save();
  res.json({ success: true, order });
});

module.exports = {
  createOrder,
  getMyOrders,
  getOrderById,
  cancelOrder,
  getAllOrders,
  updateOrderStatus,
};
