import { Link } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../context/authState';

export default function Header({ toggleSidebar }) {
  const { user } = useContext(AuthContext);
  return (
    <header className="merchant-topbar">
      <button onClick={toggleSidebar} className="merchant-menu-toggle" aria-label="Toggle navigation">
        <span aria-hidden="true">☰</span>
      </button>
      <div className="merchant-breadcrumb">AARANYA <span>/</span> STUDIO</div>
      <div className="merchant-user"><div className="merchant-avatar">{(user?.name || 'A').slice(0, 1).toUpperCase()}</div><span>{user?.name || 'Studio team'}</span><Link to="/merchant/profile">Profile</Link>
      </div>
    </header>
  );
}
