import DashboardLayout from '../../layouts/DashboardLayout';
import { mockOrders } from '../../data/mockData';

const sidebarItems = [
  { path: '/admin/dashboard', label: 'Overview', icon: '📊' },
  { path: '/admin/users', label: 'Manage Users', icon: '👥' },
  { path: '/admin/products', label: 'Product Listings', icon: '📦' },
  { path: '/admin/orders', label: 'Orders & Transactions', icon: '📋' },
];

export default function AdminOrders() {
  return (
    <DashboardLayout sidebarItems={sidebarItems}>
      <h1 className="text-2xl font-bold text-[var(--color-primary)] mb-8">Orders & Transactions</h1>

      <div className="bg-white rounded-xl shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[var(--color-primary)] text-white">
              <tr>
                <th className="px-6 py-4 text-left">Order ID</th>
                <th className="px-6 py-4 text-left">Buyer</th>
                <th className="px-6 py-4 text-left">Farmer</th>
                <th className="px-6 py-4 text-left">Total</th>
                <th className="px-6 py-4 text-left">Status</th>
                <th className="px-6 py-4 text-left">Date</th>
              </tr>
            </thead>
            <tbody>
              {mockOrders.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-gray-500">No orders yet</td>
                </tr>
              )}
              {mockOrders.map((o) => (
                <tr key={o.id} className="border-b hover:bg-gray-50">
                  <td className="px-6 py-4 font-medium">{o.id}</td>
                  <td className="px-6 py-4">{o.buyerId}</td>
                  <td className="px-6 py-4">{o.farmerId}</td>
                  <td className="px-6 py-4">₹{o.total}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded text-sm ${
                      o.status === 'delivered' ? 'bg-green-100 text-green-800' :
                      o.status === 'shipped' ? 'bg-blue-100 text-blue-800' :
                      o.status === 'processing' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {o.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">{o.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
}
