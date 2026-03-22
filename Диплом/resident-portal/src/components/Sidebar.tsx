import { NavLink } from 'react-router-dom';
import {
  Home,
  FileText,
  Send,
  Wallet,
  Megaphone,
  LogOut,
  X,
} from 'lucide-react';

const menuItems = [
  { path: '/', icon: Home, label: 'Главная' },
  { path: '/documents', icon: FileText, label: 'Документы' },
  { path: '/applications', icon: Send, label: 'Заявки' },
  { path: '/finance', icon: Wallet, label: 'Финансы' },
  { path: '/announcements', icon: Megaphone, label: 'Объявления' },
];

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
  isMobile?: boolean;
}

export default function Sidebar({ isOpen = true, onClose, isMobile = false }: SidebarProps) {
  return (
    <>
      {isMobile && (
        <div
          className={`fixed inset-0 bg-black/50 z-40 lg:hidden transition-opacity ${
            isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
          onClick={onClose}
          aria-hidden="true"
        />
      )}
      <aside
        className={`bg-[var(--color-bg-secondary)] border-r border-[var(--color-stroke-primary)] w-60 min-h-screen flex flex-col shrink-0 pt-10 pb-6 px-4
          ${isMobile ? `fixed left-0 top-0 z-50 transform transition-transform duration-300 lg:relative lg:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'}` : ''}`}
      >
      <div className="flex flex-col flex-1 min-h-0">
        {/* Header */}
        <header className="flex flex-col gap-3 mb-6">
          <div className="flex gap-3 items-center px-4">
            <div className="w-9 h-9 rounded-full bg-[var(--color-bg-accent)] shrink-0 flex items-center justify-center">
              <span className="text-white font-bold text-sm">ЛК</span>
            </div>
            <div className="leading-5 text-base font-semibold text-[var(--color-content-primary)]">
              <p className="m-0">личный кабинет</p>
              <p className="m-0">проживающего</p>
            </div>
          </div>
          <div className="h-px bg-[var(--color-stroke-primary)] w-full" />
        </header>

        {/* Menu */}
        <nav className="flex flex-col gap-2 flex-1">
          {menuItems.map(({ path, icon: Icon, label }) => (
            <NavLink
              key={path}
              to={path}
              end={path === '/'}
              className={({ isActive }) =>
                `flex gap-5 items-center px-4 py-3 rounded-lg transition-colors ${
                  isActive
                    ? 'bg-[var(--color-bg-accent-subtle)] text-[var(--color-content-accent)]'
                    : 'text-[var(--color-content-primary)] hover:bg-gray-100'
                }`
              }
            >
              <Icon className="w-7 h-7 shrink-0" strokeWidth={1.5} />
              <span className="text-base font-medium">{label}</span>
            </NavLink>
          ))}
        </nav>

        {/* Footer - Logout */}
        <div className="flex flex-col gap-3 mt-auto pt-4">
          <div className="h-px bg-[var(--color-stroke-primary)] w-full" />
          <button
            type="button"
            className="flex gap-5 items-center px-4 py-2 rounded-xl w-full text-left text-[var(--color-content-primary)] hover:bg-gray-100 transition-colors"
          >
            <LogOut className="w-7 h-7 shrink-0" strokeWidth={1.5} />
            <span className="text-base">Выйти</span>
          </button>
        </div>
      </div>
      {isMobile && isOpen && (
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-lg hover:bg-gray-200 lg:hidden"
          aria-label="Закрыть меню"
        >
          <X className="w-6 h-6" />
        </button>
      )}
    </aside>
    </>
  );
}
