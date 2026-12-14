// backend/index.js
const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const mongoose = require('mongoose');

dotenv.config();

const app = express();

const PORT = process.env.PORT || 3000;
let connectionPromise;

// Middleware
app.use(express.json());
app.use(cors());

async function connectToDatabase() {
  if (!process.env.MONGODB_URI) {
    throw new Error('MONGODB_URI is required');
  }
  if (mongoose.connection.readyState === 1) return;

  if (!connectionPromise) {
    connectionPromise = mongoose.connect(process.env.MONGODB_URI)
      .then(() => undefined)
      .finally(() => {
        connectionPromise = undefined;
      });
  }
  await connectionPromise;
}

app.use(async (req, res, next) => {
  try {
    await connectToDatabase();
    next();
  } catch (error) {
    console.error('Unable to connect to MongoDB:', error.message);
    res.status(503).json({ message: 'The store database is unavailable.' });
  }
});

// Real API routes – mount actual routers
const authRouter = require('./routes/auth');
const productRouter = require('./routes/publicProductRoutes');
const fakeStoreRouter = require('./routes/fakeStoreRoutes');
const orderRouter = require('./routes/orderRoutes');
const reviewRouter = require('./routes/reviewRoutes');

app.use('/api/auth', authRouter);
app.use('/auth', authRouter);
app.use('/api/fake-store', fakeStoreRouter);
app.use('/products', productRouter);
app.use('/orders', orderRouter);
app.use('/reviews', reviewRouter);

async function startServer() {
  if (!process.env.JWT_SECRET) {
    throw new Error('JWT_SECRET is required');
  }

  await connectToDatabase();
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
}

if (require.main === module) {
  startServer().catch((error) => {
    console.error('Unable to start server:', error.message);
    process.exitCode = 1;
  });
}

module.exports = app;
