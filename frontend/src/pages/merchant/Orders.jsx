import { EmptyState, PageHeading, StatusPill } from '../../components/common/StoreComponents';
import { useStore, formatPrice } from '../../services/storeHooks';
import { Link } from 'react-router-dom';

const orderStatuses = ['Confirmed', 'Preparing', 'Shipped', 'Delivered', 'Cancelled'];

export default function MerchantOrders() {
  const { orders, setOrders } = useStore();
  const updateStatus = (id, status) => setOrders((current) => current.map((order) => order.id === id ? { ...order, status } : order));

  return (
    <div className="merchant-page">
      <PageHeading eyebrow="THE LITTLE DETAILS, TAKEN CARE OF" title="Orders" description="Every order is a chance to make someone’s day." />
      {orders.length ? <section className="merchant-panel"><div className="table-toolbar"><span className="result-count">{orders.length} {orders.length === 1 ? 'order' : 'orders'}</span><span className="quiet-note">Stored in this browser</span></div><div className="responsive-table"><table className="merchant-table"><thead><tr><th>ORDER</th><th>CUSTOMER</th><th>DATE</th><th>TOTAL</th><th>STATUS</th><th>UPDATE</th></tr></thead><tbody>{orders.map((order) => <tr key={order.id}><td><strong>{order.id}</strong></td><td><div className="order-customer"><strong>{order.customer.name}</strong><span>{order.customer.email}</span></div></td><td>{new Date(order.createdAt).toLocaleDateString('en-IN')}</td><td><strong>{formatPrice(order.total)}</strong></td><td><StatusPill>{order.status}</StatusPill></td><td><label className="visually-hidden" htmlFor={`status-${order.id}`}>Update status for {order.id}</label><select className="status-select" id={`status-${order.id}`} value={order.status} onChange={(event) => updateStatus(order.id, event.target.value)}>{orderStatuses.map((status) => <option key={status}>{status}</option>)}</select></td></tr>)}</tbody></table></div></section> : <section className="merchant-panel"><EmptyState title="No orders just yet." action={<Link className="button button-outline" to="/">Visit the storefront</Link>}>When a customer places an order, its details and status will appear here.</EmptyState></section>}
    </div>
  );
}
