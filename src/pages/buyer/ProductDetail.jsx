import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import DashboardLayout from '../../layouts/DashboardLayout';
import { useCart } from '../../context/CartContext';
import { mockProducts } from '../../data/mockData';

const sidebarItems = [
  { path: '/buyer/dashboard', label: 'Browse Products', icon: '🛒' },
  { path: '/buyer/cart', label: 'Cart', icon: '🛍️' },
  { path: '/buyer/orders', label: 'Order History', icon: '📋' },
  { path: '/buyer/feedback', label: 'Feedback', icon: '⭐' },
];

export default function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const product = mockProducts.find((p) => p.id === id);

  if (!product) {
    return (
      <DashboardLayout sidebarItems={sidebarItems}>
        <div className="text-center py-12">
          <p className="text-gray-600">Product not found.</p>
          <Link to="/buyer/dashboard" className="text-[var(--color-primary)] mt-4 inline-block">Back to products</Link>
        </div>
      </DashboardLayout>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <DashboardLayout sidebarItems={sidebarItems}>
      <Link to="/buyer/dashboard" className="text-[var(--color-primary)] mb-6 inline-block hover:underline">← Back to products</Link>

      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="grid md:grid-cols-2 gap-8 p-8">
          <div>
            <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
            <p className="text-gray-600 mb-4">{product.description}</p>
            <p className="text-[var(--color-primary)] font-bold text-2xl mb-4">₹{product.price}</p>
            <p className="text-sm text-gray-500 mb-4">By {product.farmerName} | Stock: {product.stock} | ★ {product.rating}</p>

            <div className="flex items-center gap-4 mb-6">
              <label className="font-medium">Quantity:</label>
              <input
                type="number"
                min="1"
                max={product.stock}
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                className="w-20 px-3 py-2 border rounded-lg"
              />
            </div>

            <button
              onClick={handleAddToCart}
              className="w-full bg-[var(--color-primary)] text-white py-3 rounded-lg font-semibold hover:bg-[var(--color-primary-dark)] transition"
            >
              {added ? '✓ Added to Cart!' : 'Add to Cart'}
            </button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
