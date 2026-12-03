import { useCallback, useEffect, useMemo, useState } from 'react';
import { StoreContext } from './storeState';
import { fetchCategories, fetchProducts } from '../services/productApi';

const STORAGE_KEYS = {
  cart: 'ladies-store-cart',
  inquiries: 'ladies-store-inquiries',
  localCategories: 'ladies-store-local-categories',
  localProducts: 'ladies-store-local-products',
  orders: 'ladies-store-orders',
  productOverrides: 'ladies-store-product-overrides',
  deletedProducts: 'ladies-store-deleted-products',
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

function loadLocalProducts() {
  const savedProducts = readStorage(STORAGE_KEYS.localProducts, null);
  if (Array.isArray(savedProducts)) return savedProducts;

  return readStorage('ladies-store-products', [])
    .filter((product) => !['p1', 'p2'].includes(String(product.id)));
}

function loadLocalCategories() {
  const savedCategories = readStorage(STORAGE_KEYS.localCategories, null);
  if (Array.isArray(savedCategories)) return savedCategories;

  return readStorage('ladies-store-categories', [])
    .filter((category) => !['Saree', 'Dress'].includes(category));
}

export function StoreProvider({ children }) {
  const [remoteProducts, setRemoteProducts] = useState([]);
  const [localProducts, setLocalProducts] = useState(loadLocalProducts);
  const [productOverrides, setProductOverrides] = usePersistentState(STORAGE_KEYS.productOverrides, {});
  const [deletedProductIds, setDeletedProductIds] = usePersistentState(STORAGE_KEYS.deletedProducts, []);
  const [remoteCategories, setRemoteCategories] = useState([]);
  const [localCategories, setLocalCategories] = useState(loadLocalCategories);
  const [cart, setCart] = usePersistentState(STORAGE_KEYS.cart, []);
  const [orders, setOrders] = usePersistentState(STORAGE_KEYS.orders, []);
  const [reviews, setReviews] = usePersistentState(STORAGE_KEYS.reviews, []);
  const [inquiries, setInquiries] = usePersistentState(STORAGE_KEYS.inquiries, []);
  const [productLoad, setProductLoad] = useState({ status: 'loading', error: '' });
  const [categoryLoad, setCategoryLoad] = useState({ status: 'loading', error: '' });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.localProducts, JSON.stringify(localProducts));
    } catch (error) {
      console.error('Unable to save local products.', error);
    }
  }, [localProducts]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.localCategories, JSON.stringify(localCategories));
    } catch (error) {
      console.error('Unable to save local categories.', error);
    }
  }, [localCategories]);

  const cacheProducts = useCallback((incomingProducts) => {
    const normalized = incomingProducts.map((product) => ({
      ...product,
      id: String(product.id),
      images: Array.isArray(product.images) ? product.images : [],
    }));

    setRemoteProducts((current) => {
      const byId = new Map(current.map((product) => [product.id, product]));
      normalized.forEach((product) => byId.set(product.id, product));
      return [...byId.values()];
    });

    return normalized
      .filter((product) => !deletedProductIds.includes(product.id))
      .map((product) => ({ ...product, ...productOverrides[product.id] }));
  }, [deletedProductIds, productOverrides]);

  const products = useMemo(() => {
    const hiddenIds = new Set(deletedProductIds);
    const byId = new Map(remoteProducts.map((product) => [
      product.id,
      { ...product, ...productOverrides[product.id] },
    ]));
    localProducts.forEach((product) => byId.set(String(product.id), product));
    return [...byId.values()].filter((product) => !hiddenIds.has(String(product.id)));
  }, [deletedProductIds, localProducts, productOverrides, remoteProducts]);

  const categories = useMemo(
    () => [...new Set([...remoteCategories, ...localCategories])],
    [localCategories, remoteCategories],
  );

  const setCategories = useCallback((update) => {
    setLocalCategories((current) => {
      const allCategories = [...new Set([...remoteCategories, ...current])];
      const next = typeof update === 'function' ? update(allCategories) : update;
      return [...new Set(next.filter((category) => !remoteCategories.includes(category)))];
    });
  }, [remoteCategories]);

  const fetchInitialProducts = useCallback(async () => {
    const result = await fetchProducts({ limit: 20, skip: 0 });
    cacheProducts(result.products);
  }, [cacheProducts]);

  const loadInitialProducts = useCallback(async () => {
    setProductLoad({ status: 'loading', error: '' });
    try {
      await fetchInitialProducts();
      setProductLoad({ status: 'success', error: '' });
    } catch (error) {
      setProductLoad({ status: 'error', error: error.message });
    }
  }, [fetchInitialProducts]);

  const loadInitialCategories = useCallback(async () => {
    setCategoryLoad({ status: 'loading', error: '' });
    try {
      setRemoteCategories(await fetchCategories());
      setCategoryLoad({ status: 'success', error: '' });
    } catch (error) {
      setCategoryLoad({ status: 'error', error: error.message });
    }
  }, []);

  useEffect(() => {
    let active = true;
    fetchProducts({ limit: 20, skip: 0 })
      .then((result) => {
        if (active) {
          cacheProducts(result.products);
          setProductLoad({ status: 'success', error: '' });
        }
      })
      .catch((error) => { if (active) setProductLoad({ status: 'error', error: error.message }); });
    return () => { active = false; };
  }, [cacheProducts]);

  useEffect(() => {
    let active = true;
    fetchCategories()
      .then((result) => {
        if (active) {
          setRemoteCategories(result);
          setCategoryLoad({ status: 'success', error: '' });
        }
      })
      .catch((error) => {
        if (active) setCategoryLoad({ status: 'error', error: error.message });
      });
    return () => { active = false; };
  }, []);

  const addToCart = (productId) => {
    const product = products.find((item) => String(item.id) === String(productId));
    if (!product || product.stock === 0 || product.price == null) return;
    setCart((items) => {
      const current = items.find((item) => String(item.productId) === String(productId));
      if (current) {
        return items.map((item) => String(item.productId) === String(productId)
          ? {
            ...item,
            quantity: product.stock == null ? item.quantity + 1 : Math.min(item.quantity + 1, product.stock),
          }
          : item);
      }
      return [...items, { productId, quantity: 1 }];
    });
  };

  const setCartQuantity = (productId, quantity) => {
    const product = products.find((item) => String(item.id) === String(productId));
    if (!product || product.stock === 0 || product.price == null || quantity < 1) {
      setCart((items) => items.filter((item) => String(item.productId) !== String(productId)));
      return;
    }
    setCart((items) => items.map((item) => String(item.productId) === String(productId)
      ? { ...item, quantity: product.stock == null ? quantity : Math.min(quantity, product.stock) }
      : item));
  };

  const createOrder = (customer) => {
    const items = cart.map((entry) => {
      const product = products.find((item) => String(item.id) === String(entry.productId));
      if (!product) throw new Error('A product in your cart is no longer available.');
      if (product.price == null) throw new Error(`${product.name} does not have a price yet.`);
      return { ...product, quantity: entry.quantity };
    });
    if (items.length === 0) throw new Error('Your bag is empty.');

    const order = createOrderRecord(customer, items);
    order.total += order.total >= 5000 ? 0 : 250;
    setOrders((current) => [order, ...current]);
    items.forEach((item) => {
      updateProduct(item.id, {
        stock: item.stock == null ? null : Math.max(0, item.stock - item.quantity),
      });
    });
    setCart([]);
    return order;
  };

  const addProduct = (product) => {
    setLocalProducts((current) => [{
      ...product,
      id: `p-${Date.now()}`,
      images: ['/images/saree-editorial.jpg'],
      rating: 0,
      reviews: 0,
      specs: {},
    }, ...current]);
    if (product.category && !categories.includes(product.category)) {
      setCategories((current) => [...current, product.category]);
    }
  };

  const updateProduct = (productId, changes) => {
    const id = String(productId);
    if (localProducts.some((product) => String(product.id) === id)) {
      setLocalProducts((current) => current.map((product) => String(product.id) === id
        ? { ...product, ...changes }
        : product));
    } else {
      setProductOverrides((current) => ({
        ...current,
        [id]: { ...current[id], ...changes },
      }));
    }
    if (changes.category && !categories.includes(changes.category)) {
      setCategories((current) => [...current, changes.category]);
    }
  };

  const deleteProduct = (productId) => {
    const id = String(productId);
    if (localProducts.some((product) => String(product.id) === id)) {
      setLocalProducts((current) => current.filter((product) => String(product.id) !== id));
    } else {
      setDeletedProductIds((current) => [...new Set([...current, id])]);
    }
    setCart((current) => current.filter((item) => String(item.productId) !== id));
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
    productsLoading: productLoad.status === 'loading',
    productsError: productLoad.error,
    categoriesLoading: categoryLoad.status === 'loading',
    categoriesError: categoryLoad.error,
    loadInitialProducts,
    loadInitialCategories,
    cacheProducts,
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

function createOrderRecord(customer, items) {
  return {
    id: `LS-${Date.now().toString().slice(-7)}`,
    createdAt: new Date().toISOString(),
    customer,
    items,
    total: items.reduce((sum, item) => sum + item.price * (1 - (item.discount || 0)) * item.quantity, 0),
    status: 'Confirmed',
  };
}
