import { useEffect, useState } from 'react';
import productSeed from '../data/products.json';
import { StoreContext } from './storeState';

const STORAGE_KEYS = {
  cart: 'ladies-store-cart',
  categories: 'ladies-store-categories',
  inquiries: 'ladies-store-inquiries',
  orders: 'ladies-store-orders',
  products: 'ladies-store-products',
  reviews: 'ladies-store-reviews',
};

function readStorage(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch (error) {
    console.error(`Unable to read ${key} from local storage.`, error);
    return fallback;
  }
}

function usePersistentState(key, initialValue, normalize = (storedValue) => storedValue) {
  const [value, setValue] = useState(() => normalize(readStorage(key, initialValue)));

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(`Unable to save ${key} to local storage.`, error);
    }
  }, [key, value]);

  return [value, setValue];
}

function normalizeProducts(products) {
  return products.map((product) => ({
    ...product,
    images: product.images.map((image) => {
      if (!image.includes('hero.png')) return image;
      return product.category === 'Dress' ? '/images/festive-gown.jpg' : '/images/saree-editorial.jpg';
    }),
  }));
}

const initialProducts = normalizeProducts(productSeed);
const initialCategories = [...new Set(initialProducts.map((product) => product.category))];

export function StoreProvider({ children }) {
  const [products, setProducts] = usePersistentState(STORAGE_KEYS.products, initialProducts, normalizeProducts);
  const [categories, setCategories] = usePersistentState(STORAGE_KEYS.categories, initialCategories);
  const [cart, setCart] = usePersistentState(STORAGE_KEYS.cart, []);
  const [orders, setOrders] = usePersistentState(STORAGE_KEYS.orders, []);
  const [reviews, setReviews] = usePersistentState(STORAGE_KEYS.reviews, []);
  const [inquiries, setInquiries] = usePersistentState(STORAGE_KEYS.inquiries, []);

  const addToCart = (productId) => {
    const product = products.find((item) => item.id === productId);
    if (!product || product.stock < 1) return;
    setCart((items) => {
      const current = items.find((item) => item.productId === productId);
      if (current) {
        return items.map((item) => item.productId === productId
          ? { ...item, quantity: Math.min(item.quantity + 1, product.stock) }
          : item);
      }
      return [...items, { productId, quantity: 1 }];
    });
  };

  const setCartQuantity = (productId, quantity) => {
    const product = products.find((item) => item.id === productId);
    if (!product || product.stock < 1 || quantity < 1) {
      setCart((items) => items.filter((item) => item.productId !== productId));
      return;
    }
    setCart((items) => items.map((item) => item.productId === productId
      ? { ...item, quantity: Math.min(quantity, product.stock) }
      : item));
  };

  const createOrder = (customer) => {
    const items = cart.map((entry) => {
      const product = products.find((item) => item.id === entry.productId);
      if (!product) throw new Error('A product in your cart is no longer available.');
      return { ...product, quantity: entry.quantity };
    });
    if (items.length === 0) throw new Error('Your bag is empty.');

    const order = {
      id: `LS-${Date.now().toString().slice(-7)}`,
      createdAt: new Date().toISOString(),
      customer,
      items,
      total: items.reduce((sum, item) => sum + item.price * (1 - (item.discount || 0)) * item.quantity, 0),
      status: 'Confirmed',
    };
    order.total += order.total >= 5000 ? 0 : 250;
    setOrders((current) => [order, ...current]);
    setProducts((current) => current.map((product) => {
      const ordered = items.find((item) => item.id === product.id);
      return ordered ? { ...product, stock: Math.max(0, product.stock - ordered.quantity) } : product;
    }));
    setCart([]);
    return order;
  };

  const addProduct = (product) => {
    setProducts((current) => [{ ...product, id: `p-${Date.now()}`, images: ['/images/saree-editorial.jpg'], rating: 0, reviews: 0 }, ...current]);
    if (product.category && !categories.includes(product.category)) {
      setCategories((current) => [...current, product.category]);
    }
  };

  const updateProduct = (productId, changes) => {
    setProducts((current) => current.map((product) => product.id === productId
      ? { ...product, ...changes }
      : product));
    if (changes.category && !categories.includes(changes.category)) {
      setCategories((current) => [...current, changes.category]);
    }
  };

  const deleteProduct = (productId) => {
    setProducts((current) => current.filter((product) => product.id !== productId));
    setCart((current) => current.filter((item) => item.productId !== productId));
  };

  const addReview = (review) => {
    setReviews((current) => [{ ...review, id: `review-${Date.now()}`, createdAt: new Date().toISOString() }, ...current]);
  };

  const addInquiry = (inquiry) => {
    setInquiries((current) => [{ ...inquiry, id: `inquiry-${Date.now()}`, createdAt: new Date().toISOString(), reply: '' }, ...current]);
  };

  const value = {
    products,
    categories,
    cart,
    orders,
    reviews,
    inquiries,
    addToCart,
    setCartQuantity,
    createOrder,
    addProduct,
    updateProduct,
    deleteProduct,
    addReview,
    addInquiry,
    setCategories,
    setOrders,
    setReviews,
    setInquiries,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}
