import { NavLink } from 'react-router-dom';

const navItems = [
  { name: 'Dashboard', to: '/' },
  { name: 'Categories', to: '/categories' },
  { name: 'Products', to: '/products' },
  { name: 'Inventory', to: '/inventory' },
  { name: 'Orders', to: '/orders' },
  { name: 'Reviews', to: '/reviews' },
];

export default function Sidebar({ isOpen, toggle }) {
  return (
    <aside
      className={`bg-gray-800 text-white w-64 space-y-6 py-7 px-2 absolute inset-y-0 left-0 transform ${isOpen ? 'translate-x-0' : '-translate-x-full'} transition duration-200 ease-in-out md:relative md:translate-x-0`}
    >
      <nav>
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.to}
            className={({ isActive }) =>
              `block py-2.5 px-4 rounded transition duration-200 hover:bg-gray-700 ${isActive ? 'bg-gray-700' : ''}`
            }
            onClick={toggle}
          >
            {item.name}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
