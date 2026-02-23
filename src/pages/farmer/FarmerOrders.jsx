import DashboardLayout from '../../layouts/DashboardLayout';
import { useAuth } from '../../context/AuthContext';
import { mockOrders } from '../../data/mockData';

const sidebarItems = [
  { path: '/farmer/dashboard', label: 'Dashboard', icon: '📊' },
  { path: '/farmer/products', label: 'My Products', icon: '📦' },
  { path: '/farmer/orders', label: 'Received Orders', icon: '📋' },
  { path: '/farmer/buyers', label: 'Buyer Interaction', icon: '💬' },
  { path: '/farmer/profile', label: 'Profile', icon: '👤' },
];

export default function FarmerOrders() {
  const { user } = useAuth();
  const myOrders = mockOrders.filter((o) => o.farmerId === user?.id);

  return (
    <DashboardLayout sidebarItems={sidebarItems}>
      <h1 className="text-2xl font-bold text-[var(--color-primary)] mb-8">Received Orders</h1>

      <div className="bg-white rounded-xl shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[var(--color-primary)] text-white">
              <tr>
                <th className="px-6 py-4 text-left">Order ID</th>
                <th className="px-6 py-4 text-left">Buyer</th>
                <th className="px-6 py-4 text-left">Product</th>
                <th className="px-6 py-4 text-left">Qty</th>
                <th className="px-6 py-4 text-left">Total</th>
                <th className="px-6 py-4 text-left">Status</th>
                <th className="px-6 py-4 text-left">Date</th>
              </tr>
            </thead>
            <tbody>
              {myOrders.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-gray-500">No orders received yet</td>
                </tr>
              )}
              {myOrders.map((o) => (
                <tr key={o.id} className="border-b hover:bg-gray-50">
                  <td className="px-6 py-4 font-medium">{o.id}</td>
                  <td className="px-6 py-4">{o.buyerId}</td>
                  <td className="px-6 py-4">Product #{o.productId}</td>
                  <td className="px-6 py-4">{o.quantity}</td>
                  <td className="px-6 py-4">₹{o.total}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded text-sm ${
                      o.status === 'delivered' ? 'bg-green-100 text-green-800' :
                      o.status === 'shipped' ? 'bg-blue-100 text-blue-800' :
                      'bg-yellow-100 text-yellow-800'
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
