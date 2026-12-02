import { Link } from 'react-router-dom';
import { formatPrice } from '../services/storeHooks';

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

export function ProductGrid({ products }) {
  if (!products.length) {
    return <EmptyState title="Nothing here just yet" action={<Link className="button button-outline" to="/products">Browse the collection</Link>} />;
  }

  return (
    <div className="product-grid">
      {products.map((product) => (
        <Link className="product-card" to={`/product/${product.id}`} key={product.id}>
          <div className="product-card-image">
            <img src={product.images?.[0]} alt={product.name} />
            {product.discount > 0 && <span className="sale-tag">{Math.round(product.discount * 100)}% off</span>}
            {product.stock === 0 && <span className="sold-out-tag">Sold out</span>}
          </div>
          <div className="product-card-info">
            <p className="product-category">{product.category}</p>
            <h3>{product.name}</h3>
            <div className="product-price">
              <strong>{formatPrice(product.price * (1 - (product.discount || 0)))}</strong>
              {product.discount > 0 && <del>{formatPrice(product.price)}</del>}
            </div>
            <p className="product-rating">★ {Number(product.rating || 0).toFixed(1)} <span>({product.reviews || 0} reviews)</span></p>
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
