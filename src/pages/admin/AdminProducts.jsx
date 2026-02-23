import { Link } from 'react-router-dom';
import DashboardLayout from '../../layouts/DashboardLayout';
import { mockProducts } from '../../data/mockData';

const sidebarItems = [
  { path: '/admin/dashboard', label: 'Overview', icon: '📊' },
  { path: '/admin/users', label: 'Manage Users', icon: '👥' },
  { path: '/admin/products', label: 'Product Listings', icon: '📦' },
  { path: '/admin/orders', label: 'Orders & Transactions', icon: '📋' },
];

export default function AdminProducts() {
  return (
    <DashboardLayout sidebarItems={sidebarItems}>
      <h1 className="text-2xl font-bold text-[var(--color-primary)] mb-8">Product Listings</h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockProducts.length === 0 && (
          <div className="col-span-full bg-white rounded-xl shadow p-12 text-center text-gray-500">No products listed yet</div>
        )}
        {mockProducts.map((p) => (
          <div key={p.id} className="bg-white rounded-xl shadow p-6">
            <h3 className="font-bold text-lg mb-2">{p.name}</h3>
            <p className="text-sm text-gray-600 mb-2">{p.description}</p>
            <p className="text-[var(--color-primary)] font-bold">₹{p.price}</p>
            <p className="text-sm">By: {p.farmerName} | Stock: {p.stock}</p>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
}
