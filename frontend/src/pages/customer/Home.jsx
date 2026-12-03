import { Link } from 'react-router-dom';
import { useStore } from '../../services/storeHooks';
import { ProductGrid, ProductImage } from '../../components/common/StoreComponents';

const categoryNotes = {
  Saree: 'Heirloom drapes for unforgettable evenings.',
  Dress: 'Modern silhouettes, made for celebrations.',
  Accessories: 'The finishing touch to every story.',
};

export default function Home() {
  const {
    products,
    categories,
    productsLoading,
    productsError,
    categoriesLoading,
    categoriesError,
    loadInitialProducts,
    loadInitialCategories,
  } = useStore();
  const featured = products.slice(0, 4);

  return (
    <>
      <section className="home-hero">
        <div className="hero-copy">
          <p className="eyebrow">Dressed for your moments</p>
          <h1>Tradition, with a little <em>twinkle.</em></h1>
          <p>Thoughtful Indian occasionwear for the stories you’ll tell for years to come.</p>
          <Link className="button button-dark" to="/products">Explore the collection <span aria-hidden="true">→</span></Link>
          <div className="hero-note"><span>✦</span> Made for the moments that matter</div>
        </div>
        <div className="hero-art">
          {products[0] && <ProductImage product={products[0]} alt="Aaranya's occasionwear collection" />}
          <div className="hero-stamp"><span>THE</span><strong>occasion<br />edit</strong><span>VOL. 01</span></div>
          <div className="hero-caption">A little more you,<br />in every detail.</div>
        </div>
      </section>

      <section className="promise-strip" aria-label="Our service promise">
        <span>✦ Thoughtfully selected</span><span>✦ Easy, secure checkout</span><span>✦ Personal studio care</span>
      </section>

      <section className="store-section">
        <div className="section-heading">
          <div><p className="eyebrow">Find your feeling</p><h2>Shop by collection</h2></div>
          <Link className="text-link" to="/categories">View all collections <span>→</span></Link>
        </div>
        <div className="category-grid">
          {categories.map((category, index) => {
            const product = products.find((item) => item.category === category);
            return (
              <Link to={`/category/${encodeURIComponent(category)}`} className={`category-tile category-tone-${index % 3}`} key={category}>
                {product && <ProductImage product={product} />}
                <div><span className="eyebrow">The collection</span><h3>{category}</h3><p>{categoryNotes[category] || 'Pieces to treasure, season after season.'}</p><span className="category-arrow">Discover collection&nbsp; →</span></div>
              </Link>
            );
          })}
          {categoriesLoading && Array.from({ length: 3 }, (_, index) => <div className="category-skeleton" key={`loading-${index}`} />)}
        </div>
        {categoriesError && <p className="form-error" role="alert">{categoriesError} <button className="text-link" onClick={loadInitialCategories}>Try again</button></p>}
      </section>

      <section className="store-section featured-section">
        <div className="section-heading">
          <div><p className="eyebrow">A few favourites</p><h2>Pieces to keep close</h2></div>
          <Link className="text-link" to="/products">Shop all pieces <span>→</span></Link>
        </div>
        <ProductGrid
          products={featured}
          loading={productsLoading}
          error={productsError}
          onRetry={loadInitialProducts}
        />
      </section>

      <section className="editorial-banner">
        <div><p className="eyebrow">The Aaranya point of view</p><h2>Wear the feeling.<br /><em>Keep the memory.</em></h2><p>Considered details. Beautiful fabrics. Pieces that feel like you.</p><Link className="button button-light" to="/products">Find your occasion look</Link></div>
        <div className="editorial-mark">A<span>✦</span></div>
      </section>
    </>
  );
}
