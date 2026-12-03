import { Link } from 'react-router-dom';
import { EmptyState, PageHeading, ProductImage } from '../../components/common/StoreComponents';
import { useStore, formatPrice } from '../../services/storeHooks';

export default function Cart() {
  const { products, cart, setCartQuantity } = useStore();
  const items = cart.map((entry) => ({ ...entry, product: products.find((product) => String(product.id) === String(entry.productId)) })).filter((entry) => entry.product);
  const subtotal = items.reduce((total, item) => total + item.product.price * (1 - (item.product.discount || 0)) * item.quantity, 0);

  if (!items.length) {
    return <section className="store-section cart-page"><PageHeading eyebrow="Your Aaranya edit" title="Your bag" /><EmptyState title="Your bag is waiting for something lovely." action={<Link className="button button-dark" to="/products">Explore the collection</Link>} /></section>;
  }

  return (
    <section className="store-section cart-page">
      <PageHeading eyebrow="Your Aaranya edit" title="Your bag" description={`${items.length} thoughtfully chosen ${items.length === 1 ? 'piece' : 'pieces'}.`} />
      <div className="cart-layout">
        <div className="cart-items">
          {items.map(({ product, quantity }) => (
            <article className="cart-item" key={product.id}>
              <Link to={`/product/${product.id}`} className="cart-item-image"><ProductImage product={product} /></Link>
              <div className="cart-item-info"><p className="eyebrow">{product.category || 'Category not provided'}</p><Link to={`/product/${product.id}`}><h2>{product.name}</h2></Link><p>{product.price == null ? 'Price unavailable' : formatPrice(product.price * (1 - (product.discount || 0)))}</p><button className="subtle-button" onClick={() => setCartQuantity(product.id, 0)}>Remove</button></div>
              <label className="quantity-control"><span>Qty</span>{product.stock == null
                ? <input type="number" min="1" value={quantity} onChange={(event) => setCartQuantity(product.id, Number(event.target.value))} />
                : <select value={quantity} onChange={(event) => setCartQuantity(product.id, Number(event.target.value))}>{Array.from({ length: Math.max(product.stock, quantity) }, (_, index) => index + 1).map((count) => <option key={count} value={count}>{count}</option>)}</select>}</label>
              <strong className="cart-line-total">{product.price == null ? 'Price unavailable' : formatPrice(product.price * (1 - (product.discount || 0)) * quantity)}</strong>
            </article>
          ))}
        </div>
        <aside className="order-summary"><p className="eyebrow">A little recap</p><h2>Order summary</h2><div className="summary-line"><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div><div className="summary-line"><span>Delivery</span><strong>{subtotal >= 5000 ? 'Complimentary' : formatPrice(250)}</strong></div><p className="summary-note">{subtotal >= 5000 ? 'Your delivery is on us.' : `Spend ${formatPrice(5000 - subtotal)} more for complimentary delivery.`}</p><div className="summary-total"><span>Total</span><strong>{formatPrice(subtotal + (subtotal >= 5000 ? 0 : 250))}</strong></div><Link className="button button-dark button-wide" to="/checkout">Continue to checkout <span>→</span></Link><p className="secure-note">Secure checkout · Personal studio care</p></aside>
      </div>
    </section>
  );
}
