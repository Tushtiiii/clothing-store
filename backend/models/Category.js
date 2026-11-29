const mongoose = require('mongoose');
const { Schema, model } = mongoose;

// Category schema holds product categories visible to merchants and customers
const categorySchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    image: { type: String, default: '' }, // URL to category image
    isActive: { type: Boolean, default: true },
    // optional owner reference if categories are store‑specific; omitted for global categories
  },
  { timestamps: true }
);

categorySchema.index({ name: 1 }, { unique: true, collation: { locale: 'en', strength: 2 } });

module.exports = model('Category', categorySchema);
