import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { EmptyState, PageHeading, ProductGrid, ProductImage } from '../../components/common/StoreComponents';
import { useStore } from '../../services/storeHooks';
import { fetchProducts } from '../../services/productApi';

const PAGE_SIZE = 20;

export default function Categories() {
  const { categoryId } = useParams();
  const {
    products,
    categories,
    cacheProducts,
    categoriesLoading,
    categoriesError,
    loadInitialCategories,
  } = useStore();
  const [pageState, setPageState] = useState({ category: '', page: 0 });
  const [request, setRequest] = useState({ key: '', status: 'loading', products: [], total: 0, error: '' });
  const [retry, setRetry] = useState(0);
  const category = categoryId ? decodeURIComponent(categoryId) : '';
  const page = pageState.category === category ? pageState.page : 0;
  const requestKey = `${category}\u0000${page}\u0000${retry}`;
  const loading = request.key !== requestKey || request.status === 'loading';
  const error = request.key === requestKey && request.status === 'error' ? request.error : '';
  const pageProducts = request.products;
  const total = request.key === requestKey ? request.total : 0;

  useEffect(() => {
    if (!category) return undefined;
    let active = true;

    fetchProducts({ category, limit: PAGE_SIZE, skip: page * PAGE_SIZE }).then((result) => {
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
  }, [cacheProducts, category, page, requestKey, retry]);

  if (categoryId) {
    const localProducts = products.filter((product) => (
      String(product.id).startsWith('p-') && product.category.toLowerCase() === category.toLowerCase()
    ));
    const selection = page === 0 ? [...pageProducts, ...localProducts] : pageProducts;
    const pageCount = Math.ceil((total + localProducts.length) / PAGE_SIZE);
    return (
      <section className="store-section catalog-page">
        <Link className="back-link" to="/categories">← All collections</Link>
        <PageHeading eyebrow="Aaranya collections" title={category} description="Thoughtful pieces for every kind of celebration." />
        <ProductGrid products={selection} loading={loading} error={error} onRetry={() => setRetry((current) => current + 1)} />
        {pageCount > 1 && !loading && !error && <nav className="catalog-pagination" aria-label="Collection pages">
          <button className="button button-outline button-small" disabled={page === 0} onClick={() => setPageState({ category, page: page - 1 })}>Previous</button>
          <span>Page {page + 1} of {pageCount}</span>
          <button className="button button-outline button-small" disabled={page + 1 >= pageCount} onClick={() => setPageState({ category, page: page + 1 })}>Next</button>
        </nav>}
      </section>
    );
  }

  return (
    <section className="store-section catalog-page">
      <PageHeading eyebrow="Find your feeling" title="Collections" description="Explore the pieces we’ve gathered for every celebration, big and small." />
      {categoriesError
        ? <div className="empty-state" role="alert"><h2>We couldn’t load the collections.</h2><p>{categoriesError}</p><button className="button button-outline" onClick={loadInitialCategories}>Try again</button></div>
        : categoriesLoading
          ? <div className="category-grid category-page-grid" aria-busy="true">{Array.from({ length: 6 }, (_, index) => <div className="category-skeleton" key={index} />)}</div>
          : <div className="category-grid category-page-grid">
            {categories.map((item, index) => {
              const product = products.find((entry) => entry.category === item);
              return (
                <Link to={`/category/${encodeURIComponent(item)}`} className={`category-tile category-tone-${index % 3}`} key={item}>
                  {product && <ProductImage product={product} />}
                  <div><span className="eyebrow">The collection</span><h3>{item}</h3><p>Crafted for moments worth remembering.</p><span className="category-arrow">Explore collection&nbsp; →</span></div>
                </Link>
              );
            })}
            {categories.length === 0 && <EmptyState title="New collections are on the way." />}
          </div>}
    </section>
  );
}
