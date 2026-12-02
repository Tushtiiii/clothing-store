import { useContext, useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/authState';

const navigation = [
  { to: '/merchant/dashboard', label: 'Overview', icon: '⌂' },
  { to: '/merchant/products', label: 'Products', icon: '◇' },
  { to: '/merchant/categories', label: 'Collections', icon: '▦' },
  { to: '/merchant/inventory', label: 'Inventory', icon: '▤' },
  { to: '/merchant/orders', label: 'Orders', icon: '↗' },
  { to: '/merchant/reviews', label: 'Reviews', icon: '☆' },
  { to: '/merchant/inquiries', label: 'Inquiries', icon: '✉' },
];

export default function MerchantLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const signOut = () => {
    logout();
    navigate('/merchant/login');
  };

  return (
    <div className="merchant-shell">
      {menuOpen && <button className="merchant-overlay" aria-label="Close navigation" onClick={() => setMenuOpen(false)} />}
      <aside className={`merchant-sidebar ${menuOpen ? 'is-open' : ''}`}>
        <NavLink to="/merchant/dashboard" className="merchant-brand" onClick={() => setMenuOpen(false)}><span className="brand-mark">A</span><span>Aaranya<span className="brand-subtitle">STUDIO PORTAL</span></span></NavLink>
        <p className="merchant-nav-caption">WORKSPACE</p>
        <nav className="merchant-nav">{navigation.map((item) => <NavLink key={item.to} to={item.to} className={({ isActive }) => `merchant-nav-link ${isActive ? 'active' : ''}`} onClick={() => setMenuOpen(false)}><span>{item.icon}</span>{item.label}</NavLink>)}</nav>
        <div className="merchant-sidebar-bottom"><Link to="/" className="merchant-store-link">↗ View storefront</Link><button className="merchant-signout" onClick={signOut}>Sign out <span>→</span></button></div>
      </aside>
      <div className="merchant-main">
        <header className="merchant-topbar"><button className="merchant-menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">☰</button><div className="merchant-breadcrumb">AARANYA <span>/</span> STUDIO</div><div className="merchant-user"><div className="merchant-avatar">{(user?.name || 'A').slice(0, 1).toUpperCase()}</div><span>{user?.name || 'Studio team'}</span></div></header>
        <main className="merchant-content"><Outlet /></main>
      </div>
    </div>
  );
}
