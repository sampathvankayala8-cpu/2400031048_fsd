import DashboardLayout from '../../layouts/DashboardLayout';
import { mockUsers } from '../../data/mockData';

const sidebarItems = [
  { path: '/farmer/dashboard', label: 'Dashboard', icon: '📊' },
  { path: '/farmer/products', label: 'My Products', icon: '📦' },
  { path: '/farmer/orders', label: 'Received Orders', icon: '📋' },
  { path: '/farmer/buyers', label: 'Buyer Interaction', icon: '💬' },
  { path: '/farmer/profile', label: 'Profile', icon: '👤' },
];

export default function FarmerBuyers() {
  const buyers = mockUsers.filter((u) => u.role === 'buyer' && u.enabled);

  return (
    <DashboardLayout sidebarItems={sidebarItems}>
      <h1 className="text-2xl font-bold text-[var(--color-primary)] mb-8">Buyer Interaction</h1>

      <p className="text-gray-600 mb-6">
        View and interact with buyers who have purchased your products. (UI simulation - no backend)
      </p>

      <div className="grid md:grid-cols-2 gap-6">
        {buyers.length === 0 && (
          <div className="col-span-full bg-white rounded-xl shadow p-12 text-center text-gray-500">No buyers yet</div>
        )}
        {buyers.map((b) => (
          <div key={b.id} className="bg-white rounded-xl shadow p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[var(--color-primary)]/20 flex items-center justify-center text-xl">
                🛒
              </div>
              <div>
                <h3 className="font-bold">{b.name}</h3>
                <p className="text-sm text-gray-600">{b.email}</p>
              </div>
            </div>
            <div className="mt-4 flex gap-2">
              <button className="flex-1 bg-[var(--color-primary)] text-white py-2 rounded-lg text-sm hover:bg-[var(--color-primary-dark)]">
                Message
              </button>
              <button className="flex-1 bg-gray-100 py-2 rounded-lg text-sm hover:bg-gray-200">
                View Orders
              </button>
            </div>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
}
