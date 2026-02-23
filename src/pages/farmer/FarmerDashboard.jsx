import { Link } from 'react-router-dom';
import DashboardLayout from '../../layouts/DashboardLayout';
import { useAuth } from '../../context/AuthContext';
import { mockProducts, mockOrders } from '../../data/mockData';

const sidebarItems = [
  { path: '/farmer/dashboard', label: 'Dashboard', icon: '📊' },
  { path: '/farmer/products', label: 'My Products', icon: '📦' },
  { path: '/farmer/orders', label: 'Received Orders', icon: '📋' },
  { path: '/farmer/buyers', label: 'Buyer Interaction', icon: '💬' },
  { path: '/farmer/profile', label: 'Profile', icon: '👤' },
];

export default function FarmerDashboard() {
  const { user } = useAuth();
  const myProducts = mockProducts.slice(0, 4);
  const myOrders = mockOrders.filter((o) => o.farmerId === user?.id);

  return (
    <DashboardLayout sidebarItems={sidebarItems}>
      <h1 className="text-2xl font-bold text-[var(--color-primary)] mb-8">Farmer Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-white rounded-xl p-6 shadow">
          <p className="text-sm text-gray-600">My Products</p>
          <p className="text-3xl font-bold text-[var(--color-primary)]">{myProducts.length}</p>
        </div>
        <div className="bg-white rounded-xl p-6 shadow">
          <p className="text-sm text-gray-600">Orders Received</p>
          <p className="text-3xl font-bold text-[var(--color-primary)]">{myOrders.length}</p>
        </div>
        <div className="bg-white rounded-xl p-6 shadow">
          <p className="text-sm text-gray-600">Total Sales</p>
          <p className="text-3xl font-bold text-[var(--color-primary)]">₹{myOrders.reduce((s, o) => s + o.total, 0)}</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-xl shadow p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-bold text-lg">My Products</h2>
            <Link to="/farmer/products" className="text-[var(--color-primary)] text-sm font-medium hover:underline">View All</Link>
          </div>
          <div className="space-y-3">
            {myProducts.map((p) => (
              <div key={p.id} className="flex justify-between items-center py-2 border-b gap-3">
                <img src={p.image} alt={p.name} className="w-12 h-12 rounded object-cover" />
                <span className="flex-1">{p.name}</span>
                <span>Stock: {p.quantity}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-white rounded-xl shadow p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-bold text-lg">Recent Orders</h2>
            <Link to="/farmer/orders" className="text-[var(--color-primary)] text-sm font-medium hover:underline">View All</Link>
          </div>
          <div className="space-y-3">
            {myOrders.map((o) => (
              <div key={o.id} className="flex justify-between items-center py-2 border-b">
                <span>Order #{o.id}</span>
                <span>₹{o.total}</span>
                <span className="text-sm text-gray-600">{o.status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
