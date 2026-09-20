const mongoose = require('mongoose');
const slugify = require('slugify');

const reviewSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    name: { type: String, required: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

// Each size/color combination can have its own stock count
const variantSchema = new mongoose.Schema(
  {
    size: { type: String, required: true }, // e.g. S, M, L, XL, 7, 8, 9, One Size
    color: { type: String, required: true }, // e.g. Black, Red
    stock: { type: Number, required: true, min: 0, default: 0 },
    sku: { type: String },
  },
  { _id: true }
);

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true,
      maxlength: [120, 'Product name cannot exceed 120 characters'],
    },
    slug: {
      type: String,
      unique: true,
    },
    description: {
      type: String,
      required: [true, 'Product description is required'],
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: ['Clothing', 'Shoes', 'Hats', 'Accessories'],
    },
    subCategory: {
      type: String, // e.g. T-Shirts, Jeans, Sneakers, Boots, Caps, Beanies
      trim: true,
    },
    brand: {
      type: String,
      trim: true,
      default: 'Generic',
    },
    gender: {
      type: String,
      enum: ['Men', 'Women', 'Unisex', 'Kids'],
      default: 'Unisex',
    },
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: [0, 'Price cannot be negative'],
    },
    discountPrice: {
      type: Number,
      min: [0, 'Discount price cannot be negative'],
      validate: {
        validator: function (val) {
          return val == null || val < this.price;
        },
        message: 'Discount price must be lower than the regular price',
      },
    },
    images: [
      {
        url: { type: String, required: true },
        altText: { type: String, default: '' },
      },
    ],
    variants: [variantSchema], // size/color/stock combinations
    totalStock: {
      type: Number,
      default: 0, // kept in sync via pre-save hook, sum of variants[].stock
    },
    ratingsAverage: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
      set: (val) => Math.round(val * 10) / 10,
    },
    numReviews: {
      type: Number,
      default: 0,
    },
    reviews: [reviewSchema],
    isFeatured: {
      type: Boolean,
      default: false,
    },
    isActive: {
      type: Boolean,
      default: true, // soft-delete / hide from storefront without losing order history
    },
    tags: [{ type: String, trim: true, lowercase: true }],
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
  },
  { timestamps: true }
);

productSchema.index({ name: 'text', description: 'text', tags: 'text' });
productSchema.index({ category: 1, subCategory: 1 });
productSchema.index({ price: 1 });

// Auto-generate slug and keep totalStock in sync before saving
productSchema.pre('save', function (next) {
  if (this.isModified('name') || !this.slug) {
    this.slug = `${slugify(this.name, { lower: true, strict: true })}-${Date.now()
      .toString()
      .slice(-6)}`;
  }
  if (this.isModified('variants')) {
    this.totalStock = this.variants.reduce((sum, v) => sum + (v.stock || 0), 0);
  }
  next();
});

// Virtual for the effective selling price
productSchema.virtual('finalPrice').get(function () {
  return this.discountPrice && this.discountPrice > 0 ? this.discountPrice : this.price;
});

productSchema.set('toJSON', { virtuals: true });
productSchema.set('toObject', { virtuals: true });

module.exports = mongoose.model('Product', productSchema);
