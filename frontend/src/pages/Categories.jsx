import { Link, useParams } from 'react-router-dom';
import { EmptyState, PageHeading, ProductGrid } from '../components/StoreUI';
import { useStore } from '../services/storeHooks';

export default function Categories() {
  const { categoryId } = useParams();
  const { products, categories } = useStore();

  if (categoryId) {
    const category = decodeURIComponent(categoryId);
    const selection = products.filter((product) => product.category.toLowerCase() === category.toLowerCase());
    return (
      <section className="store-section catalog-page">
        <Link className="back-link" to="/categories">← All collections</Link>
        <PageHeading eyebrow="Aaranya collections" title={category} description="Thoughtful pieces for every kind of celebration." />
        <ProductGrid products={selection} />
      </section>
    );
  }

  return (
    <section className="store-section catalog-page">
      <PageHeading eyebrow="Find your feeling" title="Collections" description="Explore the pieces we’ve gathered for every celebration, big and small." />
      <div className="category-grid category-page-grid">
        {categories.map((category, index) => {
          const product = products.find((item) => item.category === category);
          const count = products.filter((item) => item.category === category).length;
          return (
            <Link to={`/category/${encodeURIComponent(category)}`} className={`category-tile category-tone-${index % 3}`} key={category}>
              {product?.images?.[0] && <img src={product.images[0]} alt="" />}
              <div><span className="eyebrow">{count} {count === 1 ? 'piece' : 'pieces'}</span><h3>{category}</h3><p>Crafted for moments worth remembering.</p><span className="category-arrow">Explore collection&nbsp; →</span></div>
            </Link>
          );
        })}
      </div>
      {categories.length === 0 && <EmptyState title="New collections are on the way." />}
    </section>
  );
}
