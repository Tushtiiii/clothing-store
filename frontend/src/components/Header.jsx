import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';
import { FaUserCircle } from 'react-icons/fa';

export default function Header({ toggleSidebar }) {
  return (
    <header className="flex items-center justify-between bg-white shadow px-4 py-2">
      <button onClick={toggleSidebar} className="md:hidden text-gray-600 focus:outline-none">
        <Bars3Icon className="h-6 w-6" />
      </button>
      <div className="flex-1 text-center md:text-left md:ml-4 font-semibold text-xl text-gray-800">
        Merchant Dashboard
      </div>
      <div className="flex items-center space-x-2">
        <span className="text-gray-600">John Doe</span>
        <FaUserCircle className="h-8 w-8 text-gray-600" />
      </div>
    </header>
  );
}
