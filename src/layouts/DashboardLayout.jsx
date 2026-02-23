import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function DashboardLayout({ sidebarItems, children }) {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex">
      <aside className="w-64 bg-[var(--color-primary)] text-white fixed h-full hidden lg:block z-40">
        <div className="p-6 border-b border-white/20">
          <h2 className="font-bold text-lg">🌾 Dashboard</h2>
          <p className="text-sm opacity-90 mt-1">{user?.name}</p>
          <p className="text-xs opacity-75 capitalize">{user?.role}</p>
        </div>
        <nav className="p-4 space-y-1">
          {sidebarItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`block px-4 py-3 rounded-lg transition ${
                location.pathname === item.path
                  ? 'bg-white/20 font-medium'
                  : 'hover:bg-white/10'
              }`}
            >
              <span className="mr-2">{item.icon}</span>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="absolute bottom-4 left-4 right-4">
          <Link
            to="/"
            onClick={logout}
            className="block px-4 py-3 rounded-lg hover:bg-white/10 transition text-sm"
          >
            🚪 Logout
          </Link>
        </div>
      </aside>

      <div className="flex-1 lg:ml-64">
        <div className="lg:hidden mb-4">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="bg-[var(--color-primary)] text-white px-4 py-2 rounded-lg flex items-center gap-2"
          >
            {mobileMenuOpen ? '✕' : '☰'} Menu
          </button>
        </div>
        {mobileMenuOpen && (
          <div className="lg:hidden mb-6 p-4 bg-white rounded-xl shadow space-y-2">
            {sidebarItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-4 py-3 rounded-lg ${location.pathname === item.path ? 'bg-[var(--color-primary)] text-white' : 'bg-gray-100'}`}
              >
                {item.icon} {item.label}
              </Link>
            ))}
            <Link to="/" onClick={logout} className="block px-4 py-3 rounded-lg bg-gray-100">
              🚪 Logout
            </Link>
          </div>
        )}
        <div className="p-4 lg:p-8">
          {children}
        </div>
      </div>
    </div>
  );
}
