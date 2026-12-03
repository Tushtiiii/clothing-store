import { useState } from 'react';
import { Link } from 'react-router-dom';
import { formatPrice } from '../../services/storeHooks';

export function ProductImage({ product, alt = '' }) {
  const [unavailable, setUnavailable] = useState(false);
  const image = product?.images?.find(Boolean);
  if (!image || unavailable) {
    return <span className="image-unavailable" role="img" aria-label={`${alt || product?.name || 'Product'} image unavailable`}>Image unavailable</span>;
  }
  return <img src={image} alt={alt || product.name} onError={() => setUnavailable(true)} />;
}

export function PageHeading({ eyebrow, title, description, action }) {
  return (
    <div className="page-heading">
      <div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1>{title}</h1>
        {description && <p className="page-description">{description}</p>}
      </div>
      {action}
    </div>
  );
}

export function EmptyState({ title, children, action }) {
  return (
    <div className="empty-state">
      <span className="empty-state-icon" aria-hidden="true">✦</span>
      <h2>{title}</h2>
      {children && <p>{children}</p>}
      {action}
    </div>
  );
}

export function ProductGrid({ products = [], loading = false, error = '', onRetry }) {
  if (loading) {
    return (
      <div className="product-grid" aria-busy="true" aria-label="Loading products">
        {Array.from({ length: 8 }, (_, index) => (
          <div className="product-skeleton" key={index}>
            <div className="product-skeleton-image" />
            <div className="product-skeleton-line product-skeleton-category" />
            <div className="product-skeleton-line product-skeleton-title" />
            <div className="product-skeleton-line product-skeleton-price" />
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="empty-state" role="alert">
        <span className="empty-state-icon" aria-hidden="true">✦</span>
        <h2>We couldn’t load the collection.</h2>
        <p>{error}</p>
        {onRetry && <button className="button button-outline" onClick={onRetry}>Try again</button>}
      </div>
    );
  }

  if (!products.length) {
    return <EmptyState title="Nothing here just yet" action={<Link className="button button-outline" to="/products">Browse the collection</Link>} />;
  }

  return (
    <div className="product-grid">
      {products.map((product) => (
        <Link className="product-card" to={`/product/${product.id}`} key={product.id}>
          <div className="product-card-image">
          <ProductImage product={product} />
            {product.discount > 0 && <span className="sale-tag">{Math.round(product.discount * 100)}% off</span>}
            {product.stock === 0 && <span className="sold-out-tag">Sold out</span>}
          </div>
          <div className="product-card-info">
            <p className="product-category">{product.category || 'Category not provided'}</p>
            <h3>{product.name}</h3>
            <div className="product-price">
              <strong>{product.price == null ? 'Price unavailable' : formatPrice(product.price * (1 - (product.discount || 0)))}</strong>
              {product.discount > 0 && product.price != null && <del>{formatPrice(product.price)}</del>}
            </div>
            {product.rating == null
              ? <p className="quiet-note">Rating not provided</p>
              : <p className="product-rating">★ {Number(product.rating).toFixed(1)} {product.reviews == null ? null : <span>({product.reviews} reviews)</span>}</p>}
          </div>
        </Link>
      ))}
    </div>
  );
}

export function StatusPill({ children }) {
  return <span className={`status-pill status-${String(children).toLowerCase().replace(/\s+/g, '-')}`}>{children}</span>;
}

export function Field({ label, className = '', ...props }) {
  const { as, ...inputProps } = props;
  return (
    <label className={`field ${className}`}>
      <span>{label}</span>
      {as === 'textarea'
        ? <textarea {...inputProps} />
        : <input {...inputProps} />}
    </label>
  );
}
