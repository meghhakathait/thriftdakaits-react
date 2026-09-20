const express = require('express');
const router = express.Router();
const {
  getProducts,
  getProductById,
  getFeaturedProducts,
  createProduct,
  updateProduct,
  deleteProduct,
  updateVariantStock,
  addProductReview,
  getFilterOptions,
} = require('../controllers/productController');
const { protect, admin } = require('../middleware/authMiddleware');

// Public routes
router.get('/', getProducts);
router.get('/featured', getFeaturedProducts);
router.get('/filters', getFilterOptions);
router.get('/:id', getProductById);

// Private (any logged-in user)
router.post('/:id/reviews', protect, addProductReview);

// Admin-only routes
router.post('/', protect, admin, createProduct);
router.put('/:id', protect, admin, updateProduct);
router.delete('/:id', protect, admin, deleteProduct);
router.put('/:id/stock', protect, admin, updateVariantStock);

module.exports = router;
