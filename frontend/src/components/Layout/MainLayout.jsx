import { useState } from 'react';
import Sidebar from '../Sidebar';
import Header from '../Header';

export default function MainLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} toggle={toggleSidebar} />

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-auto">
        {/* Top navigation */}
        <Header toggleSidebar={toggleSidebar} />
        <main className="flex-1 bg-gray-100 p-4 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
