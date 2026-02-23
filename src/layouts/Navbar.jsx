import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setMobileOpen(false);
  };

  const getDashboardLink = () => {
    if (user?.role === 'admin') return '/admin/dashboard';
    if (user?.role === 'farmer') return '/farmer/dashboard';
    if (user?.role === 'buyer') return '/buyer/dashboard';
    return '/';
  };

  const navLinks = (
    <>
      <Link to="/" onClick={() => setMobileOpen(false)} className="hover:underline">Home</Link>
      <Link to="/about" onClick={() => setMobileOpen(false)} className="hover:underline">About</Link>
      {user ? (
        <>
          {user.role === 'buyer' && (
            <Link to="/buyer/cart" onClick={() => setMobileOpen(false)} className="hover:underline flex items-center gap-1">
              Cart {cartCount > 0 && <span className="bg-white/30 px-2 py-0.5 rounded text-sm">({cartCount})</span>}
            </Link>
          )}
          <Link to={getDashboardLink()} onClick={() => setMobileOpen(false)} className="hover:underline">Dashboard</Link>
          <span className="text-sm opacity-90">{user.name} ({user.role})</span>
          <button
            onClick={handleLogout}
            className="bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg transition"
          >
            Logout
          </button>
        </>
      ) : (
        <>
          <Link to="/login" onClick={() => setMobileOpen(false)} className="hover:underline">Login</Link>
          <Link to="/register" onClick={() => setMobileOpen(false)} className="bg-white text-[var(--color-primary)] px-4 py-2 rounded-lg font-medium hover:bg-[var(--color-cream)] transition">
            Register
          </Link>
        </>
      )}
    </>
  );

  return (
    <nav className="bg-[var(--color-primary)] text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center gap-2 font-bold text-xl hover:opacity-90">
            <span className="text-2xl">🌾</span>
            <span className="hidden sm:inline">Farmer Marketplace</span>
            <span className="sm:hidden">Marketplace</span>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            {navLinks}
          </div>

          <div className="md:hidden flex items-center gap-4">
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-2 rounded-lg hover:bg-white/10"
              aria-label="Menu"
            >
              {mobileOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="md:hidden py-4 border-t border-white/20 flex flex-col gap-4">
            {navLinks}
          </div>
        )}
      </div>
    </nav>
  );
}
