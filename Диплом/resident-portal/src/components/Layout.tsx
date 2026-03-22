import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Menu } from 'lucide-react';
import Sidebar from './Sidebar';

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-white">
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        isMobile
      />
      <div className="flex-1 flex flex-col min-w-0">
        <button
          type="button"
          onClick={() => setSidebarOpen(true)}
          className="lg:hidden fixed top-4 left-4 z-30 p-2 rounded-lg bg-[var(--color-bg-secondary)] border border-[var(--color-stroke-primary)]"
          aria-label="Открыть меню"
        >
          <Menu className="w-6 h-6" />
        </button>
        <main className="flex-1 overflow-auto pt-14 lg:pt-0">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
