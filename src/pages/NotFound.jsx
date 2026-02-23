import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="text-center">
        <span className="text-8xl block mb-4">🌾</span>
        <h1 className="text-6xl font-bold text-[var(--color-primary)] mb-2">404</h1>
        <p className="text-xl text-gray-600 mb-8">Page not found. The field you're looking for doesn't exist.</p>
        <Link
          to="/"
          className="inline-block bg-[var(--color-primary)] text-white px-8 py-3 rounded-lg font-semibold hover:bg-[var(--color-primary-dark)] transition"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
