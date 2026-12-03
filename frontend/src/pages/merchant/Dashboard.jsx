import { Link } from 'react-router-dom';
import { PageHeading, ProductImage, StatusPill } from '../../components/common/StoreComponents';
import { useStore, formatPrice } from '../../services/storeHooks';

export default function MerchantDashboard() {
  const { products, orders, reviews, inquiries } = useStore();
  const lowStock = products.filter((product) => product.stock != null && product.stock < 5).length;
  const unknownStock = products.filter((product) => product.stock == null).length;
  const revenue = orders.reduce((total, order) => total + order.total, 0);
  const stats = [
    { label: 'Total sales', value: formatPrice(revenue), note: `${orders.length} orders to date`, icon: '↗' },
    { label: 'Active pieces', value: products.length, note: 'Across your collections', icon: '◇' },
    { label: 'Needs a restock', value: lowStock, note: 'Pieces with fewer than 5 left', icon: '▤' },
    { label: 'Community notes', value: reviews.length, note: `${inquiries.length} open studio questions`, icon: '☆' },
  ];

  return (
    <div className="merchant-page">
      <PageHeading eyebrow="MONDAY, YOUR STUDIO AT A GLANCE" title="Good morning." description="Here’s what’s happening with your store today." action={<Link className="button button-dark" to="/merchant/products">+ Add a piece</Link>} />
      <div className="merchant-stat-grid">{stats.map((stat) => <article className="merchant-stat-card" key={stat.label}><div className="merchant-stat-top"><span>{stat.label}</span><span className="merchant-stat-icon">{stat.icon}</span></div><strong>{stat.value}</strong><p>{stat.note}</p></article>)}</div>
      <div className="merchant-dashboard-grid">
        <section className="merchant-panel"><div className="merchant-panel-heading"><div><p className="eyebrow">CUSTOMER ACTIVITY</p><h2>Recent orders</h2></div><Link to="/merchant/orders" className="text-link">View all →</Link></div>
          {orders.length ? <div className="merchant-order-list">{orders.slice(0, 5).map((order) => <div className="merchant-order-row" key={order.id}><div className="order-id-mark">A</div><div className="merchant-order-person"><strong>{order.customer.name}</strong><span>{order.id} · {new Date(order.createdAt).toLocaleDateString('en-IN')}</span></div><strong>{formatPrice(order.total)}</strong><StatusPill>{order.status}</StatusPill></div>)}</div> : <div className="merchant-empty"><span>✦</span><h3>Your next order is just around the corner.</h3><p>When a customer places an order, it will appear here.</p></div>}
        </section>
        <section className="merchant-panel"><div className="merchant-panel-heading"><div><p className="eyebrow">A LITTLE HOUSEKEEPING</p><h2>Studio notes</h2></div></div>
          <div className="studio-note-row"><span className="note-icon note-amber">!</span><div><strong>{lowStock ? `${lowStock} pieces are running low` : unknownStock ? `${unknownStock} pieces have no stock data` : 'Stock levels look lovely'}</strong><p>{lowStock ? 'Take a look at your inventory and plan a restock.' : unknownStock ? 'Add quantities in inventory to track availability.' : 'No low-stock pieces to worry about today.'}</p></div><Link to="/merchant/inventory" aria-label="View inventory">→</Link></div>
          <div className="studio-note-row"><span className="note-icon note-sage">✉</span><div><strong>{inquiries.length ? `${inquiries.length} questions need a reply` : 'Your inbox is all caught up'}</strong><p>Give every customer the personal touch.</p></div><Link to="/merchant/inquiries" aria-label="View inquiries">→</Link></div>
          <div className="studio-shortcuts"><Link to="/merchant/products">Manage products <span>→</span></Link><Link to="/merchant/categories">Edit collections <span>→</span></Link><Link to="/merchant/profile">Studio profile <span>→</span></Link></div>
        </section>
      </div>
      <section className="merchant-panel merchant-inventory-preview"><div className="merchant-panel-heading"><div><p className="eyebrow">YOUR EDIT</p><h2>Best-loved pieces</h2></div><Link to="/merchant/inventory" className="text-link">Manage inventory →</Link></div>
        <div className="mini-product-list">{products.slice(0, 4).map((product) => <Link className="mini-product-row" to="/merchant/inventory" key={product.id}><ProductImage product={product} /><span>{product.name}</span><span>{product.stock == null ? 'Stock not provided' : `${product.stock} in stock`}</span><strong>{product.price == null ? 'Price unavailable' : formatPrice(product.price)}</strong></Link>)}</div>
      </section>
    </div>
  );
}
