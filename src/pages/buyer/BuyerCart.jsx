import { Link } from 'react-router-dom';
import { useState } from 'react';
import DashboardLayout from '../../layouts/DashboardLayout';
import { useCart } from '../../context/CartContext';

const sidebarItems = [
  { path: '/buyer/dashboard', label: 'Browse Products', icon: '🛒' },
  { path: '/buyer/cart', label: 'Cart', icon: '🛍️' },
  { path: '/buyer/orders', label: 'Order History', icon: '📋' },
  { path: '/buyer/feedback', label: 'Feedback', icon: '⭐' },
];

export default function BuyerCart() {
  const { cart, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();
  const [placing, setPlacing] = useState(false);
  const [placed, setPlaced] = useState(false);

  const handlePlaceOrder = () => {
    setPlacing(true);
    setTimeout(() => {
      clearCart();
      setPlacing(false);
      setPlaced(true);
    }, 1000);
  };

  if (placed) {
    return (
      <DashboardLayout sidebarItems={sidebarItems}>
        <div className="text-center py-16">
          <span className="text-6xl block mb-4">✅</span>
          <h2 className="text-2xl font-bold text-[var(--color-primary)] mb-2">Order Placed Successfully!</h2>
          <p className="text-gray-600 mb-6">Your order has been simulated. Check Order History.</p>
          <Link to="/buyer/orders" className="text-[var(--color-primary)] font-medium hover:underline">View Order History →</Link>
        </div>
      </DashboardLayout>
    );
  }

  if (cart.length === 0) {
    return (
      <DashboardLayout sidebarItems={sidebarItems}>
        <div className="text-center py-16">
          <span className="text-6xl block mb-4">🛒</span>
          <h2 className="text-2xl font-bold text-gray-600 mb-4">Your cart is empty</h2>
          <Link to="/buyer/dashboard" className="text-[var(--color-primary)] font-medium hover:underline">Browse Products →</Link>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout sidebarItems={sidebarItems}>
      <h1 className="text-2xl font-bold text-[var(--color-primary)] mb-8">Cart</h1>

      <div className="space-y-4 mb-8">
        {cart.map((item) => (
          <div key={item.id} className="bg-white rounded-xl shadow p-6 flex flex-col md:flex-row md:items-center gap-4">
            <div className="text-5xl">{item.image}</div>
            <div className="flex-1">
              <h3 className="font-bold text-lg">{item.name}</h3>
              <p className="text-[var(--color-primary)] font-bold">₹{item.price} each</p>
            </div>
            <div className="flex items-center gap-4">
              <input
                type="number"
                min="1"
                value={item.quantity}
                onChange={(e) => updateQuantity(item.id, parseInt(e.target.value) || 1)}
                className="w-16 px-2 py-1 border rounded"
              />
              <button
                onClick={() => removeFromCart(item.id)}
                className="text-red-600 hover:underline text-sm"
              >
                Remove
              </button>
            </div>
            <div className="font-bold">₹{item.price * item.quantity}</div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow p-6 max-w-md ml-auto">
        <div className="flex justify-between text-lg mb-4">
          <span>Total:</span>
          <span className="font-bold text-[var(--color-primary)]">₹{cartTotal}</span>
        </div>
        <button
          onClick={handlePlaceOrder}
          disabled={placing}
          className="w-full bg-[var(--color-primary)] text-white py-3 rounded-lg font-semibold hover:bg-[var(--color-primary-dark)] disabled:opacity-50"
        >
          {placing ? 'Placing Order...' : 'Place Order'}
        </button>
      </div>
    </DashboardLayout>
  );
}
