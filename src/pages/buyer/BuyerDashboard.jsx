import { Link } from 'react-router-dom';
import DashboardLayout from '../../layouts/DashboardLayout';
import { mockProducts } from '../../data/mockData';

const sidebarItems = [
  { path: '/buyer/dashboard', label: 'Browse Products', icon: '🛒' },
  { path: '/buyer/cart', label: 'Cart', icon: '🛍️' },
  { path: '/buyer/orders', label: 'Order History', icon: '📋' },
  { path: '/buyer/feedback', label: 'Feedback', icon: '⭐' },
];

export default function BuyerDashboard() {
  return (
    <DashboardLayout sidebarItems={sidebarItems}>
      <h1 className="text-2xl font-bold text-[var(--color-primary)] mb-8">Browse Products</h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockProducts.length === 0 && (
          <div className="col-span-full bg-white rounded-xl shadow p-12 text-center text-gray-500">No products available yet</div>
        )}
        {mockProducts.map((p) => (
          <Link
            key={p.id}
            to={`/buyer/product/${p.id}`}
            className="bg-white rounded-xl shadow p-6 hover:shadow-xl transition block"
          >
            <h3 className="font-bold text-lg mb-2">{p.name}</h3>
            <p className="text-sm text-gray-600 mb-2 line-clamp-2">{p.description}</p>
            <div className="flex justify-between items-center">
              <span className="text-[var(--color-primary)] font-bold">₹{p.price}</span>
              <span className="text-sm text-gray-500">★ {p.rating}</span>
            </div>
          </Link>
        ))}
      </div>
    </DashboardLayout>
  );
}
