const API_BASE_URL = import.meta.env?.VITE_API_URL || 'http://localhost:3000/api';
const WOMENS_CLOTHING_ENDPOINT = `${API_BASE_URL.replace(/\/+$/, '')}/fake-store/womens-clothing`;
let responsePromise;

function numberOrNull(value) {
  if (value === null || value === undefined || value === '') return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

function mapProduct(product) {
  const name = typeof product.title === 'string' ? product.title.trim() : '';
  if (product.id == null || !name) return null;
  return {
    id: String(product.id),
    name,
    category: typeof product.category === 'string' ? product.category : '',
    price: numberOrNull(product.price),
    discount: 0,
    images: typeof product.image === 'string' && product.image ? [product.image] : [],
    description: typeof product.description === 'string' ? product.description : '',
    specs: {},
    stock: null,
    rating: numberOrNull(product.rating?.rate),
    reviews: numberOrNull(product.rating?.count),
    searchText: '',
  };
}

async function loadProducts() {
  if (!responsePromise) {
    responsePromise = fetch(WOMENS_CLOTHING_ENDPOINT, {
      headers: { Accept: 'application/json' },
    }).then(async (response) => {
      const body = await response.json().catch(() => null);
      if (!response.ok) {
        throw new Error(body?.message || `Product service returned ${response.status}`);
      }
      if (!Array.isArray(body)) {
        throw new Error('FakeStoreAPI returned an unexpected product response.');
      }

      const products = body.map(mapProduct).filter(Boolean);
      if (body.length && !products.length) {
        throw new Error('FakeStoreAPI returned no products with usable IDs and names.');
      }
      return products;
    }).catch((error) => {
      responsePromise = undefined;
      throw error;
    });
  }

  return responsePromise;
}

function sortProducts(products, sort) {
  const sortOptions = {
    'price-low': ['price', 'asc'],
    'price-high': ['price', 'desc'],
    rating: ['rating', 'desc'],
  };
  const selected = sortOptions[sort];
  if (!selected) return products;

  const [field, direction] = selected;
  return [...products].sort((first, second) => {
    const firstValue = first[field];
    const secondValue = second[field];
    if (firstValue == null) return 1;
    if (secondValue == null) return -1;
    return (firstValue - secondValue) * (direction === 'desc' ? -1 : 1);
  });
}

function matchesSearch(product, query) {
  return `${product.name} ${product.category} ${product.description} ${product.searchText}`
    .toLowerCase()
    .includes(query);
}

export async function fetchProducts({
  limit = 20,
  skip = 0,
  category = '',
  search = '',
  sort = 'featured',
} = {}) {
  const allProducts = await loadProducts();
  const normalizedCategory = category.trim().toLowerCase();
  const normalizedSearch = search.trim().toLowerCase();
  const filtered = allProducts.filter((product) => (
    (!normalizedCategory || product.category.toLowerCase() === normalizedCategory)
    && (!normalizedSearch || matchesSearch(product, normalizedSearch))
  ));
  const sorted = sortProducts(filtered, sort);

  return {
    products: sorted.slice(skip, skip + limit),
    total: sorted.length,
    limit,
    skip,
  };
}

export async function fetchProductById(id) {
  const products = await loadProducts();
  const product = products.find((item) => item.id === String(id));
  if (!product) throw new Error('Product not found.');
  return product;
}

export async function fetchCategories() {
  const products = await loadProducts();
  return [...new Set(products.map((product) => product.category).filter(Boolean))]
    .sort((first, second) => first.localeCompare(second));
}
