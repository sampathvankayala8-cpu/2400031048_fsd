import DashboardLayout from '../../layouts/DashboardLayout';
import { useAuth } from '../../context/AuthContext';
import { mockOrders, mockProducts } from '../../data/mockData';

const sidebarItems = [
  { path: '/buyer/dashboard', label: 'Browse Products', icon: '🛒' },
  { path: '/buyer/cart', label: 'Cart', icon: '🛍️' },
  { path: '/buyer/orders', label: 'Order History', icon: '📋' },
  { path: '/buyer/feedback', label: 'Feedback', icon: '⭐' },
];

export default function BuyerOrders() {
  const { user } = useAuth();
  const myOrders = mockOrders.filter((o) => o.buyerId === user?.id);

  const getProductName = (id) => mockProducts.find((p) => p.id === id)?.name || `Product #${id}`;

  return (
    <DashboardLayout sidebarItems={sidebarItems}>
      <h1 className="text-2xl font-bold text-[var(--color-primary)] mb-8">Order History</h1>

      <div className="space-y-4">
        {myOrders.length === 0 && (
          <div className="bg-white rounded-xl shadow p-12 text-center text-gray-500">No orders yet</div>
        )}
        {myOrders.map((o) => (
          <div key={o.id} className="bg-white rounded-xl shadow p-6">
            <div className="flex flex-wrap justify-between items-start gap-4">
              <div>
                <h3 className="font-bold text-lg">Order #{o.id}</h3>
                <p className="text-gray-600">{getProductName(o.productId)} × {o.quantity}</p>
                <p className="text-sm text-gray-500 mt-2">Date: {o.date}</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-[var(--color-primary)]">₹{o.total}</p>
                <span className={`inline-block mt-2 px-3 py-1 rounded text-sm ${
                  o.status === 'delivered' ? 'bg-green-100 text-green-800' :
                  o.status === 'shipped' ? 'bg-blue-100 text-blue-800' :
                  o.status === 'processing' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-gray-100 text-gray-800'
                }`}>
                  {o.status}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
}
