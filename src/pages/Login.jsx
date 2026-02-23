import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { role } = useParams();
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const currentRole = role || 'select';

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!role) return;
    setError('');
    setLoading(true);

    setTimeout(() => {
      const result = login(role, email, password);

      if (result.success) {
        if (role === 'admin') navigate('/admin/dashboard');
        else if (role === 'farmer') navigate('/farmer/dashboard');
        else navigate('/buyer/dashboard');
      } else {
        setError(result.error || 'Invalid email or password.');
      }
      setLoading(false);
    }, 500);
  };

  if (currentRole === 'select') {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16">
        <h1 className="text-3xl font-bold text-center text-[var(--color-primary)] mb-8">
          Select Login Type
        </h1>
        <div className="grid md:grid-cols-3 gap-6">
          <Link
            to="/login/admin"
            className="block p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition text-center border-2 border-transparent hover:border-[var(--color-primary)]"
          >
            <span className="text-5xl block mb-4">⚙️</span>
            <h2 className="font-bold text-xl mb-2">Admin</h2>
            <p className="text-sm text-gray-600">Manage platform & users</p>
          </Link>
          <Link
            to="/login/farmer"
            className="block p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition text-center border-2 border-transparent hover:border-[var(--color-primary)]"
          >
            <span className="text-5xl block mb-4">👨‍🌾</span>
            <h2 className="font-bold text-xl mb-2">Farmer</h2>
            <p className="text-sm text-gray-600">Sell your products</p>
          </Link>
          <Link
            to="/login/buyer"
            className="block p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition text-center border-2 border-transparent hover:border-[var(--color-primary)]"
          >
            <span className="text-5xl block mb-4">🛒</span>
            <h2 className="font-bold text-xl mb-2">Buyer</h2>
            <p className="text-sm text-gray-600">Buy from farmers</p>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto px-4 py-16">
      <div className="bg-white rounded-xl shadow-lg p-8">
        <div className="text-center mb-8">
          <span className="text-5xl block mb-4">
            {role === 'admin' ? '⚙️' : role === 'farmer' ? '👨‍🌾' : '🛒'}
          </span>
          <h1 className="text-2xl font-bold text-[var(--color-primary)]">
            {(role || 'User').charAt(0).toUpperCase() + (role || 'User').slice(1)} Login
          </h1>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent"
              placeholder="Enter your email"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent"
              placeholder="Enter your password"
              required
            />
          </div>
          {error && <p className="text-red-600 text-sm">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[var(--color-primary)] text-white py-3 rounded-lg font-semibold hover:bg-[var(--color-primary-dark)] transition disabled:opacity-50"
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm">
          <Link to="/login" className="text-[var(--color-primary)] hover:underline">← Back to role selection</Link>
        </p>
        <p className="mt-4 text-center text-sm text-gray-600">
          Don&apos;t have an account? <Link to="/register" className="text-[var(--color-primary)] font-medium hover:underline">Register</Link>
        </p>
      </div>
    </div>
  );
}
