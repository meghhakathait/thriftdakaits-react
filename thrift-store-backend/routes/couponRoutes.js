const express = require('express');
const router = express.Router();
const {
  getCoupons,
  getCouponById,
  createCoupon,
  updateCoupon,
  deleteCoupon,
  applyCoupon,
  removeCoupon,
} = require('../controllers/couponController');
const { protect, admin } = require('../middleware/authMiddleware');

// User-facing: apply/remove a coupon on their own cart
router.post('/apply', protect, applyCoupon);
router.delete('/apply', protect, removeCoupon);

// Admin-only: manage coupons
router.get('/', protect, admin, getCoupons);
router.post('/', protect, admin, createCoupon);
router.get('/:id', protect, admin, getCouponById);
router.put('/:id', protect, admin, updateCoupon);
router.delete('/:id', protect, admin, deleteCoupon);

module.exports = router;
