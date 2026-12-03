import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PageHeading, ProductGrid } from '../../components/common/StoreComponents';
import { useStore } from '../../services/storeHooks';
import { fetchProducts } from '../../services/productApi';

const PAGE_SIZE = 20;

function matchesFilters(product, category, query) {
  const matchesCategory = category === 'All pieces' || product.category === category;
  const matchesSearch = !query || `${product.name} ${product.category} ${product.description}`.toLowerCase().includes(query);
  return matchesCategory && matchesSearch;
}

export default function Products() {
  const { products, categories, cacheProducts } = useStore();
  const [searchParams] = useSearchParams();
  const [category, setCategory] = useState('All pieces');
  const [sort, setSort] = useState('featured');
  const [pagination, setPagination] = useState({ key: '', page: 0 });
  const [request, setRequest] = useState({ key: '', status: 'loading', products: [], total: 0, error: '' });
  const [retry, setRetry] = useState(0);
  const query = searchParams.get('q')?.toLowerCase().trim() || '';
  const filterKey = `${category}\u0000${query}\u0000${sort}`;
  const page = pagination.key === filterKey ? pagination.page : 0;
  const requestKey = `${filterKey}\u0000${page}\u0000${retry}`;
  const loading = request.key !== requestKey || request.status === 'loading';
  const error = request.key === requestKey && request.status === 'error' ? request.error : '';
  const pageProducts = request.products;
  const total = request.key === requestKey ? request.total : 0;

  useEffect(() => {
    let active = true;

    fetchProducts({
      category: category === 'All pieces' ? '' : category,
      search: query,
      sort,
      limit: PAGE_SIZE,
      skip: page * PAGE_SIZE,
    }).then((result) => {
      if (!active) return;
      setRequest({
        key: requestKey,
        status: 'success',
        products: cacheProducts(result.products),
        total: result.total,
        error: '',
      });
    }).catch((fetchError) => {
      if (active) setRequest({ key: requestKey, status: 'error', products: [], total: 0, error: fetchError.message });
    });

    return () => { active = false; };
  }, [cacheProducts, category, page, query, requestKey, retry, sort]);

  const localProducts = useMemo(
    () => products.filter((product) => String(product.id).startsWith('p-') && matchesFilters(product, category, query)),
    [category, products, query],
  );
  const visibleProducts = useMemo(
    () => page === 0 ? [...pageProducts, ...localProducts] : pageProducts,
    [localProducts, page, pageProducts],
  );
  const totalProducts = total + localProducts.length;
  const pageCount = Math.ceil(totalProducts / PAGE_SIZE);

  return (
    <section className="store-section catalog-page">
      <PageHeading eyebrow="Made for your moments" title="The collection" description="A considered edit of pieces to wear, love and pass along." />
      {query && <p className="search-result-note">Showing results for <strong>“{searchParams.get('q')}”</strong></p>}
      <div className="catalog-controls">
        <div className="filter-pills" aria-label="Filter by collection">
          {['All pieces', ...categories].map((item) => <button key={item} className={category === item ? 'filter-pill active' : 'filter-pill'} onClick={() => setCategory(item)}>{item}</button>)}
        </div>
        <label className="sort-control">Sort by
          <select value={sort} onChange={(event) => setSort(event.target.value)}>
            <option value="featured">Featured</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option><option value="rating">Top rated</option>
          </select>
        </label>
      </div>
      <p className="result-count">{totalProducts} {totalProducts === 1 ? 'piece' : 'pieces'}</p>
      <ProductGrid products={visibleProducts} loading={loading} error={error} onRetry={() => setRetry((current) => current + 1)} />
      {pageCount > 1 && !loading && !error && <nav className="catalog-pagination" aria-label="Product pages">
        <button className="button button-outline button-small" disabled={page === 0} onClick={() => setPagination({ key: filterKey, page: page - 1 })}>Previous</button>
        <span>Page {page + 1} of {pageCount}</span>
        <button className="button button-outline button-small" disabled={page + 1 >= pageCount} onClick={() => setPagination({ key: filterKey, page: page + 1 })}>Next</button>
      </nav>}
    </section>
  );
}
