const mongoose = require('mongoose');

const couponSchema = new mongoose.Schema(
  {
    code: {
      type: String,
      required: [true, 'Coupon code is required'],
      unique: true,
      uppercase: true,
      trim: true,
    },
    description: {
      type: String,
      default: '',
    },
    discountType: {
      type: String,
      enum: ['percentage', 'fixed'],
      required: true,
    },
    discountValue: {
      type: Number,
      required: true,
      min: [0, 'Discount value cannot be negative'],
    },
    maxDiscountAmount: {
      type: Number, // caps the discount for percentage-based coupons
    },
    minPurchaseAmount: {
      type: Number,
      default: 0,
    },
    expiryDate: {
      type: Date,
      required: true,
    },
    usageLimit: {
      type: Number, // total number of times this coupon can be used across all users
      default: null, // null = unlimited
    },
    usedCount: {
      type: Number,
      default: 0,
    },
    perUserLimit: {
      type: Number,
      default: 1,
    },
    usedBy: [
      {
        user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        count: { type: Number, default: 1 },
      },
    ],
    isActive: {
      type: Boolean,
      default: true,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
  },
  { timestamps: true }
);

// Validity check used by both cart-preview and checkout flows
couponSchema.methods.isValidForUse = function (userId, cartSubtotal) {
  const errors = [];
  const now = new Date();

  if (!this.isActive) errors.push('This coupon is no longer active');
  if (this.expiryDate < now) errors.push('This coupon has expired');
  if (cartSubtotal < this.minPurchaseAmount) {
    errors.push(`Minimum purchase of ₹${this.minPurchaseAmount} required for this coupon`);
  }
  if (this.usageLimit != null && this.usedCount >= this.usageLimit) {
    errors.push('This coupon has reached its usage limit');
  }
  if (userId) {
    const userUsage = this.usedBy.find((u) => u.user.toString() === userId.toString());
    if (userUsage && userUsage.count >= this.perUserLimit) {
      errors.push('You have already used this coupon the maximum number of times');
    }
  }

  return { valid: errors.length === 0, errors };
};

couponSchema.methods.calculateDiscount = function (subtotal) {
  let discount = 0;
  if (this.discountType === 'percentage') {
    discount = (subtotal * this.discountValue) / 100;
    if (this.maxDiscountAmount) {
      discount = Math.min(discount, this.maxDiscountAmount);
    }
  } else {
    discount = this.discountValue;
  }
  return Math.round(Math.min(discount, subtotal));
};

module.exports = mongoose.model('Coupon', couponSchema);
