import { Link } from 'react-router-dom';
import { EmptyState, PageHeading, ProductImage, StatusPill } from '../../components/common/StoreComponents';
import { useStore, formatPrice } from '../../services/storeHooks';

export default function MyOrders() {
  const { orders } = useStore();

  return (
    <section className="store-section orders-page">
      <PageHeading eyebrow="Your Aaranya story" title="Your orders" description="A little place to keep track of the pieces you’ve chosen." />
      {orders.length === 0
        ? <EmptyState title="Your first order is waiting to happen." action={<Link className="button button-dark" to="/products">Discover the collection</Link>} />
        : <div className="customer-order-list">{orders.map((order) => <article className="customer-order" key={order.id}>
          <div className="customer-order-header"><div><p className="eyebrow">{new Date(order.createdAt).toLocaleDateString('en-IN', { dateStyle: 'long' })}</p><h2>Order {order.id}</h2></div><StatusPill>{order.status}</StatusPill></div>
          <div className="customer-order-items">{order.items.map((item) => <div className="customer-order-item" key={item.id}><ProductImage product={item} /><div><strong>{item.name}</strong><span>{item.quantity} × {item.price == null ? 'Price unavailable' : formatPrice(item.price * (1 - (item.discount || 0)))}</span></div></div>)}</div>
          <div className="customer-order-footer"><span>Delivery to {order.customer.city}</span><strong>{formatPrice(order.total)}</strong></div>
        </article>)}</div>}
    </section>
  );
}
