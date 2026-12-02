import { Link } from 'react-router-dom';
import { useStore } from '../services/storeHooks';

export default function Sidebar() {
  const { cart } = useStore();
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <aside className="customer-sidebar">
      <Link to="/" className="brand-lockup"><span className="brand-mark">A</span><span>Aaranya<span className="brand-subtitle">THE OCCASION EDIT</span></span></Link>
      <nav><Link to="/products">Shop the collection</Link><Link to="/categories">Collections</Link><Link to="/my-orders">My orders</Link><Link to="/cart">Your bag <span>{cartCount}</span></Link></nav>
    </aside>
  );
}
