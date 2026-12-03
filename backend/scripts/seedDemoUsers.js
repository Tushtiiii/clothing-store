const path = require('path');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User');

dotenv.config({ path: path.resolve(__dirname, '../.env') });

const demoUsers = [
  {
    name: 'Demo Customer',
    email: 'demo.customer@example.com',
    mobile: '9000000001',
    password: 'DemoCustomer123!',
    role: 'customer',
  },
  {
    name: 'Demo Merchant',
    email: 'demo.merchant@example.com',
    mobile: '9000000002',
    password: 'DemoMerchant123!',
    role: 'merchant',
  },
];

async function seedDemoUsers() {
  if (!process.env.MONGODB_URI) {
    throw new Error('MONGODB_URI is required to seed demo users');
  }
  if (process.env.NODE_ENV === 'production' && process.env.ALLOW_DEMO_USERS_IN_PRODUCTION !== 'true') {
    throw new Error('Demo users are disabled in production');
  }

  await mongoose.connect(process.env.MONGODB_URI);

  for (const demoUser of demoUsers) {
    const email = demoUser.email.trim().toLowerCase();
    const existing = await User.findOne({ email });

    if (existing) {
      if (existing.role !== demoUser.role) {
        throw new Error(`Cannot seed ${email}: an account with a different role already exists`);
      }
      console.log(`Demo ${demoUser.role} already exists: ${email}`);
      continue;
    }

    const password = await bcrypt.hash(demoUser.password, 10);
    await User.create({ ...demoUser, email, password });
    console.log(`Created demo ${demoUser.role}: ${email}`);
  }
}

seedDemoUsers()
  .catch((error) => {
    console.error('Unable to seed demo users:', error.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect();
    }
  });
