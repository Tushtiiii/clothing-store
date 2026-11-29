const mongoose = require('mongoose');
const { Schema, model } = mongoose;

// Product schema represents each item sold in the store
const productSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, trim: true },
    category: { type: Schema.Types.ObjectId, ref: 'Category', required: true },
    specifications: [
      {
        key: { type: String, required: true, trim: true },
        value: { type: String, required: true, trim: true },
      },
    ],
    price: { type: Number, required: true, min: 0 },
    discountPrice: {
      type: Number,
      min: 0,
      validate: {
        validator: function (v) {
          // `this` points to the document
          return v == null || v < this.price;
        },
        message: props => `Discount price (${props.value}) must be lower than the main price (${this.price})`
      },
    },
    photos: {
      type: [String],
      validate: {
        validator: function (arr) {
          return arr.length >= 1 && arr.length <= 5;
        },
        message: 'Photos array must contain between 1 and 5 URLs'
      },
    },
    video: { type: String, default: '' }, // optional video URL
    homeDeliveryAvailable: { type: Boolean, default: true },
    stock: { type: Number, required: true, min: 0 },
  isActive: { type: Boolean, default: true }, // product visible to customers
    sold: { type: Number, default: 0, min: 0 },
    sizes: [{ type: String, enum: ['XS', 'S', 'M', 'L', 'XL', 'XXL'] }],
  },
  { timestamps: true }
);

productSchema.index({ name: 1 }, { collation: { locale: 'en', strength: 2 } });
productSchema.index({ name: 'text', description: 'text' });
productSchema.index({ category: 1 });

module.exports = model('Product', productSchema);
