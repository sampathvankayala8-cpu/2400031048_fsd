import { Link } from 'react-router-dom';

export default function Landing() {
  return (
    <div>
      <section className="bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-primary-dark)] text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Farmer Value-Added Product Marketplace
          </h1>
          <p className="text-xl opacity-95 mb-8">
            Connecting farmers with buyers. Transform agricultural crops into value-added products and promote rural entrepreneurship.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/login"
              className="bg-white text-[var(--color-primary)] px-8 py-3 rounded-lg font-semibold hover:bg-[var(--color-cream)] transition"
            >
              Get Started
            </Link>
            <Link
              to="/about"
              className="border-2 border-white px-8 py-3 rounded-lg font-semibold hover:bg-white/10 transition"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-[var(--color-primary)]">
            How It Works
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-6 shadow-lg text-center">
              <span className="text-5xl block mb-4">👨‍🌾</span>
              <h3 className="font-bold text-xl mb-2">For Farmers</h3>
              <p className="text-gray-600">
                List your value-added products, manage inventory, and connect directly with buyers.
              </p>
              <Link to="/login/farmer" className="text-[var(--color-primary)] font-medium mt-4 inline-block hover:underline">
                Farmer Login →
              </Link>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-lg text-center">
              <span className="text-5xl block mb-4">🛒</span>
              <h3 className="font-bold text-xl mb-2">For Buyers</h3>
              <p className="text-gray-600">
                Browse authentic products, place orders, and support local farmers directly.
              </p>
              <Link to="/login/buyer" className="text-[var(--color-primary)] font-medium mt-4 inline-block hover:underline">
                Buyer Login →
              </Link>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-lg text-center">
              <span className="text-5xl block mb-4">⚙️</span>
              <h3 className="font-bold text-xl mb-2">For Admins</h3>
              <p className="text-gray-600">
                Manage users, monitor transactions, and oversee the platform.
              </p>
              <Link to="/login/admin" className="text-[var(--color-primary)] font-medium mt-4 inline-block hover:underline">
                Admin Login →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[var(--color-earth)]/20 py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6 text-[var(--color-primary)]">
            Join Our Community
          </h2>
          <p className="text-lg text-gray-700 mb-8">
            Be part of the movement that empowers farmers and brings authentic value-added products to your doorstep.
          </p>
          <Link
            to="/register"
            className="inline-block bg-[var(--color-primary)] text-white px-8 py-3 rounded-lg font-semibold hover:bg-[var(--color-primary-dark)] transition"
          >
            Register Now
          </Link>
        </div>
      </section>
    </div>
  );
}
