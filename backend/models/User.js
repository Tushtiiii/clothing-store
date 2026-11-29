const mongoose = require('mongoose');

const { Schema, model } = mongoose;

// 1. User Schema (already created above, but keep for reference)
const userSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    mobile: { type: String, required: true, unique: true, trim: true },
    password: { type: String, required: true }, // hashed password
    role: { type: String, enum: ['customer', 'merchant'], default: 'customer' },
  },
  { timestamps: true }
);

userSchema.index({ email: 1 }, { unique: true });
userSchema.index({ mobile: 1 }, { unique: true });

module.exports = model('User', userSchema);
