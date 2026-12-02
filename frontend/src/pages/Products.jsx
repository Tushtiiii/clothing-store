import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PageHeading, ProductGrid } from '../components/StoreUI';
import { useStore } from '../services/storeHooks';

export default function Products() {
  const { products, categories } = useStore();
  const [searchParams] = useSearchParams();
  const [category, setCategory] = useState('All pieces');
  const [sort, setSort] = useState('featured');
  const query = searchParams.get('q')?.toLowerCase().trim() || '';

  const visibleProducts = useMemo(() => {
    const filtered = products.filter((product) => {
      const matchesCategory = category === 'All pieces' || product.category === category;
      const matchesSearch = !query || `${product.name} ${product.category} ${product.description}`.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
    if (sort === 'price-low') filtered.sort((a, b) => a.price - b.price);
    if (sort === 'price-high') filtered.sort((a, b) => b.price - a.price);
    if (sort === 'rating') filtered.sort((a, b) => b.rating - a.rating);
    return filtered;
  }, [products, category, query, sort]);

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
      <p className="result-count">{visibleProducts.length} {visibleProducts.length === 1 ? 'piece' : 'pieces'}</p>
      <ProductGrid products={visibleProducts} />
    </section>
  );
}
