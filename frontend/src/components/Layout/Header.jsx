import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useStore } from '../../services/storeHooks';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [search, setSearch] = useState('');
  const { cart } = useStore();
  const navigate = useNavigate();
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  const submitSearch = (event) => {
    event.preventDefault();
    navigate(`/products${search.trim() ? `?q=${encodeURIComponent(search.trim())}` : ''}`);
    setMobileMenuOpen(false);
  };

  return (
    <header className="store-header">
      <div className="announcement-bar">Complimentary delivery on orders over ₹5,000</div>
      <div className="header-inner">
        <button className="mobile-menu-toggle" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label="Toggle navigation">
          {mobileMenuOpen ? '×' : '☰'}
        </button>
        <Link to="/" className="brand-lockup" aria-label="Aaranya home">
          <span className="brand-mark">A</span>
          <span>Aaranya<span className="brand-subtitle">THE OCCASION EDIT</span></span>
        </Link>

        <nav className={`store-nav ${mobileMenuOpen ? 'is-open' : ''}`}>
          <NavLink to="/" end onClick={() => setMobileMenuOpen(false)}>Home</NavLink>
          <NavLink to="/products" onClick={() => setMobileMenuOpen(false)}>Shop</NavLink>
          <NavLink to="/categories" onClick={() => setMobileMenuOpen(false)}>Collections</NavLink>
          <NavLink to="/my-orders" onClick={() => setMobileMenuOpen(false)}>Orders</NavLink>
        </nav>

        <form className="header-search" onSubmit={submitSearch}>
          <input
            aria-label="Search the collection"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Find something beautiful"
          />
          <button type="submit" aria-label="Search">⌕</button>
        </form>

        <div className="header-actions">
          <Link to="/login" className="account-link">Account</Link>
          <Link to="/cart" className="bag-link">Bag <span>{cartCount}</span></Link>
        </div>
      </div>
    </header>
  );
}
