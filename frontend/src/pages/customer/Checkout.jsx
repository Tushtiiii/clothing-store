import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Field, PageHeading, ProductImage } from '../../components/common/StoreComponents';
import { useStore, formatPrice } from '../../services/storeHooks';

const blankCustomer = { name: '', email: '', mobile: '', address: '', city: '', postalCode: '' };

export default function Checkout() {
  const { products, cart, createOrder } = useStore();
  const [customer, setCustomer] = useState(blankCustomer);
  const [error, setError] = useState('');
  const [order, setOrder] = useState(null);
  const items = cart.map((entry) => ({ ...entry, product: products.find((product) => String(product.id) === String(entry.productId)) })).filter((entry) => entry.product);
  const subtotal = items.reduce((total, item) => total + item.product.price * (1 - (item.product.discount || 0)) * item.quantity, 0);
  const total = subtotal + (subtotal >= 5000 ? 0 : 250);
  const updateCustomer = (key) => (event) => setCustomer((current) => ({ ...current, [key]: event.target.value }));

  const submitOrder = (event) => {
    event.preventDefault();
    setError('');
    try {
      setOrder(createOrder(customer));
    } catch (submitError) {
      setError(submitError.message);
    }
  };

  if (order) {
    return <section className="store-section confirmation-page"><div className="confirmation-mark">✓</div><p className="eyebrow">Aaranya order {order.id}</p><h1>Your next special moment is on its way.</h1><p>Thank you, {order.customer.name}. We’ve saved your order details on this device.</p><div className="confirmation-summary"><span>Order total</span><strong>{formatPrice(order.total)}</strong></div><Link className="button button-dark" to="/my-orders">View your orders</Link></section>;
  }

  if (!items.length) {
    return <section className="store-section empty-checkout"><p className="eyebrow">The final touch</p><h1>Checkout</h1><p>Your bag is empty. Find a piece to make the moment yours.</p><Link className="button button-dark" to="/products">Explore the collection</Link></section>;
  }

  return (
    <section className="store-section checkout-page">
      <PageHeading eyebrow="Almost yours" title="Checkout" description="A few details and we’ll take it from here." />
      <div className="checkout-layout">
        <form className="checkout-form" onSubmit={submitOrder}>
          <div className="checkout-step"><span>01</span><div><h2>Where should we reach you?</h2><p>Your order updates will be sent here.</p></div></div>
          <div className="form-grid"><Field label="Full name" autoComplete="name" value={customer.name} onChange={updateCustomer('name')} required /><Field label="Email address" type="email" autoComplete="email" value={customer.email} onChange={updateCustomer('email')} required /><Field label="Mobile number" type="tel" autoComplete="tel" value={customer.mobile} onChange={updateCustomer('mobile')} required /></div>
          <div className="checkout-step"><span>02</span><div><h2>Delivery address</h2><p>We’ll prepare your pieces with care.</p></div></div>
          <div className="form-grid"><Field className="field-full" label="Street address" autoComplete="street-address" value={customer.address} onChange={updateCustomer('address')} required /><Field label="City" autoComplete="address-level2" value={customer.city} onChange={updateCustomer('city')} required /><Field label="Postal code" autoComplete="postal-code" value={customer.postalCode} onChange={updateCustomer('postalCode')} required /></div>
          {error && <p className="form-error" role="alert">{error}</p>}
          <p className="demo-checkout-note">This storefront demo saves orders in this browser. Payment is not collected.</p>
          <button className="button button-dark button-wide" type="submit">Place order · {formatPrice(total)}</button>
        </form>
        <aside className="order-summary checkout-summary"><p className="eyebrow">Your selection</p><h2>Order summary</h2>
          {items.map(({ product, quantity }) => <div className="checkout-product" key={product.id}><ProductImage product={product} /><div><strong>{product.name}</strong><span>Qty {quantity}</span></div><strong>{product.price == null ? 'Price unavailable' : formatPrice(product.price * (1 - (product.discount || 0)) * quantity)}</strong></div>)}
          <div className="summary-line"><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div><div className="summary-line"><span>Delivery</span><strong>{subtotal >= 5000 ? 'Complimentary' : formatPrice(250)}</strong></div><div className="summary-total"><span>Total</span><strong>{formatPrice(total)}</strong></div>
        </aside>
      </div>
    </section>
  );
}
