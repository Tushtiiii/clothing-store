import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="store-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <Link to="/" className="brand-lockup"><span className="brand-mark">A</span><span>Aaranya<span className="brand-subtitle">THE OCCASION EDIT</span></span></Link>
          <p>Thoughtful Indian occasionwear, made to be part of your story.</p>
        </div>
        <div><h3>Discover</h3><Link to="/products">Shop all</Link><Link to="/categories">Collections</Link><Link to="/my-orders">Your orders</Link></div>
        <div><h3>Need a hand?</h3><p>Our studio team is here for styling, sizing and order questions.</p><Link to="/products">Ask about a piece</Link></div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} Aaranya Studio</span><Link to="/merchant/login">Studio portal</Link></div>
    </footer>
  );
}
