const mongoose = require('mongoose');
const { Schema, model } = mongoose;

// Store Schema represents a merchant's store profile
const storeSchema = new Schema(
  {
    name: { type: String, required: true, trim: true }, // Store name
    description: { type: String, trim: true },
    owner: { type: Schema.Types.ObjectId, ref: 'User', required: true }, // reference to merchant user
    mobile: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    address: { type: String, required: true, trim: true },
    logo: { type: String, default: '' }, // URL/path to logo image
  },
  { timestamps: true }
);

storeSchema.index({ email: 1 }, { unique: true });
storeSchema.index({ mobile: 1 }, { unique: true });

module.exports = model('Store', storeSchema);
