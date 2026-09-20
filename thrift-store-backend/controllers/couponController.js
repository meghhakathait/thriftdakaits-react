const asyncHandler = require('express-async-handler');
const Coupon = require('../models/Coupon');
const { getOrCreateCart } = require('./cartController');

// @desc    Get all coupons
// @route   GET /api/coupons
// @access  Private/Admin
const getCoupons = asyncHandler(async (req, res) => {
  const coupons = await Coupon.find().sort({ createdAt: -1 });
  res.json({ success: true, count: coupons.length, coupons });
});

// @desc    Get a single coupon
// @route   GET /api/coupons/:id
// @access  Private/Admin
const getCouponById = asyncHandler(async (req, res) => {
  const coupon = await Coupon.findById(req.params.id);
  if (!coupon) {
    res.status(404);
    throw new Error('Coupon not found');
  }
  res.json({ success: true, coupon });
});

// @desc    Create a coupon
// @route   POST /api/coupons
// @access  Private/Admin
const createCoupon = asyncHandler(async (req, res) => {
  const {
    code,
    description,
    discountType,
    discountValue,
    maxDiscountAmount,
    minPurchaseAmount,
    expiryDate,
    usageLimit,
    perUserLimit,
  } = req.body;

  if (!code || !discountType || discountValue == null || !expiryDate) {
    res.status(400);
    throw new Error('Please provide code, discountType, discountValue and expiryDate');
  }

  const existing = await Coupon.findOne({ code: code.toUpperCase() });
  if (existing) {
    res.status(400);
    throw new Error('A coupon with this code already exists');
  }

  const coupon = await Coupon.create({
    code,
    description,
    discountType,
    discountValue,
    maxDiscountAmount,
    minPurchaseAmount,
    expiryDate,
    usageLimit,
    perUserLimit,
    createdBy: req.user._id,
  });

  res.status(201).json({ success: true, coupon });
});

// @desc    Update a coupon
// @route   PUT /api/coupons/:id
// @access  Private/Admin
const updateCoupon = asyncHandler(async (req, res) => {
  const coupon = await Coupon.findById(req.params.id);
  if (!coupon) {
    res.status(404);
    throw new Error('Coupon not found');
  }

  const updatableFields = [
    'description',
    'discountType',
    'discountValue',
    'maxDiscountAmount',
    'minPurchaseAmount',
    'expiryDate',
    'usageLimit',
    'perUserLimit',
    'isActive',
  ];
  updatableFields.forEach((field) => {
    if (req.body[field] !== undefined) coupon[field] = req.body[field];
  });
  if (req.body.code) coupon.code = req.body.code.toUpperCase();

  const updated = await coupon.save();
  res.json({ success: true, coupon: updated });
});

// @desc    Delete a coupon
// @route   DELETE /api/coupons/:id
// @access  Private/Admin
const deleteCoupon = asyncHandler(async (req, res) => {
  const coupon = await Coupon.findById(req.params.id);
  if (!coupon) {
    res.status(404);
    throw new Error('Coupon not found');
  }
  await coupon.deleteOne();
  res.json({ success: true, message: 'Coupon deleted' });
});

// @desc    Validate and apply a coupon to the logged-in user's cart
// @route   POST /api/coupons/apply
// @access  Private
const applyCoupon = asyncHandler(async (req, res) => {
  const { code } = req.body;
  if (!code) {
    res.status(400);
    throw new Error('Please provide a coupon code');
  }

  const coupon = await Coupon.findOne({ code: code.toUpperCase() });
  if (!coupon) {
    res.status(404);
    throw new Error('Invalid coupon code');
  }

  const cart = await getOrCreateCart(req.user._id);
  if (cart.items.length === 0) {
    res.status(400);
    throw new Error('Your cart is empty');
  }

  const { valid, errors } = coupon.isValidForUse(req.user._id, cart.subtotal);
  if (!valid) {
    res.status(400);
    throw new Error(errors.join('. '));
  }

  cart.coupon = {
    code: coupon.code,
    discountType: coupon.discountType,
    discountValue:
      coupon.discountType === 'percentage'
        ? coupon.discountValue
        : coupon.calculateDiscount(cart.subtotal), // pre-resolve fixed/max-capped amount
  };

  await cart.save();

  res.json({
    success: true,
    message: `Coupon "${coupon.code}" applied successfully`,
    cart,
  });
});

// @desc    Remove the coupon currently applied to the cart
// @route   DELETE /api/coupons/apply
// @access  Private
const removeCoupon = asyncHandler(async (req, res) => {
  const cart = await getOrCreateCart(req.user._id);
  cart.coupon = undefined;
  await cart.save();
  res.json({ success: true, message: 'Coupon removed', cart });
});

module.exports = {
  getCoupons,
  getCouponById,
  createCoupon,
  updateCoupon,
  deleteCoupon,
  applyCoupon,
  removeCoupon,
};
