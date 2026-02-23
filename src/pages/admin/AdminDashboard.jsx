import { Link } from 'react-router-dom';
import DashboardLayout from '../../layouts/DashboardLayout';
import { mockUsers, mockProducts, mockOrders } from '../../data/mockData';

const sidebarItems = [
  { path: '/admin/dashboard', label: 'Overview', icon: '📊' },
  { path: '/admin/users', label: 'Manage Users', icon: '👥' },
  { path: '/admin/products', label: 'Product Listings', icon: '📦' },
  { path: '/admin/orders', label: 'Orders & Transactions', icon: '📋' },
];

export default function AdminDashboard() {
  const farmers = mockUsers.filter((u) => u.role === 'farmer');
  const buyers = mockUsers.filter((u) => u.role === 'buyer');

  return (
    <DashboardLayout sidebarItems={sidebarItems}>
      <h1 className="text-2xl font-bold text-[var(--color-primary)] mb-8">Admin Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <div className="bg-white rounded-xl p-6 shadow">
          <p className="text-sm text-gray-600">Total Farmers</p>
          <p className="text-3xl font-bold text-[var(--color-primary)]">{farmers.length}</p>
        </div>
        <div className="bg-white rounded-xl p-6 shadow">
          <p className="text-sm text-gray-600">Total Buyers</p>
          <p className="text-3xl font-bold text-[var(--color-primary)]">{buyers.length}</p>
        </div>
        <div className="bg-white rounded-xl p-6 shadow">
          <p className="text-sm text-gray-600">Products Listed</p>
          <p className="text-3xl font-bold text-[var(--color-primary)]">{mockProducts.length}</p>
        </div>
        <div className="bg-white rounded-xl p-6 shadow">
          <p className="text-sm text-gray-600">Total Orders</p>
          <p className="text-3xl font-bold text-[var(--color-primary)]">{mockOrders.length}</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="font-bold text-lg mb-4">Recent Orders</h2>
          <div className="space-y-3">
            {mockOrders.slice(0, 5).map((o) => (
              <div key={o.id} className="flex justify-between items-center py-2 border-b last:border-0">
                <span className="font-medium">Order #{o.id}</span>
                <span className="text-[var(--color-primary)]">₹{o.total}</span>
                <span className={`text-sm px-2 py-1 rounded ${o.status === 'delivered' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                  {o.status}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="font-bold text-lg mb-4">Platform Overview</h2>
          <p className="text-gray-600 mb-4">
            The marketplace is running smoothly. Use the sidebar to manage users, view products, and monitor orders.
          </p>
          <div className="flex gap-4">
            <Link to="/admin/users" className="text-[var(--color-primary)] font-medium hover:underline">Manage Users →</Link>
            <Link to="/admin/products" className="text-[var(--color-primary)] font-medium hover:underline">View Products →</Link>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
