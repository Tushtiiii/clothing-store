import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';

export default function CustomerLayout() {
  return (
    <div className="store-shell">
      <Header />
      <main className="store-main"><Outlet /></main>
      <Footer />
    </div>
  );
}
