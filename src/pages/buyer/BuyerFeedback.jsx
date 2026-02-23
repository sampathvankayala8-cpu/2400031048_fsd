import { useState } from 'react';
import DashboardLayout from '../../layouts/DashboardLayout';
import { mockProducts } from '../../data/mockData';

const sidebarItems = [
  { path: '/buyer/dashboard', label: 'Browse Products', icon: '🛒' },
  { path: '/buyer/cart', label: 'Cart', icon: '🛍️' },
  { path: '/buyer/orders', label: 'Order History', icon: '📋' },
  { path: '/buyer/feedback', label: 'Feedback', icon: '⭐' },
];

export default function BuyerFeedback() {
  const [selectedProduct, setSelectedProduct] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSelectedProduct('');
      setRating(5);
      setComment('');
      setSubmitted(false);
    }, 2000);
  };

  return (
    <DashboardLayout sidebarItems={sidebarItems}>
      <h1 className="text-2xl font-bold text-[var(--color-primary)] mb-8">Feedback & Ratings</h1>

      {submitted ? (
        <div className="bg-white rounded-xl shadow p-12 text-center">
          <span className="text-6xl block mb-4">✅</span>
          <h2 className="text-xl font-bold text-[var(--color-primary)]">Thank you for your feedback!</h2>
        </div>
      ) : (
        <div className="max-w-xl">
          <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow p-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Select Product</label>
              <select
                value={selectedProduct}
                onChange={(e) => setSelectedProduct(e.target.value)}
                className="w-full px-4 py-2 border rounded-lg"
                required
              >
                <option value="">Choose a product...</option>
                {mockProducts.length === 0 && (
                  <option value="general">General feedback</option>
                )}
                {mockProducts.map((p) => (
                  <option key={p.id} value={p.id}>{p.image} {p.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Rating</label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRating(r)}
                    className={`w-10 h-10 rounded-lg text-lg ${rating >= r ? 'bg-yellow-400' : 'bg-gray-200'}`}
                  >
                    ★
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Comment</label>
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                rows={4}
                className="w-full px-4 py-2 border rounded-lg"
                placeholder="Share your experience..."
              />
            </div>
            <button
              type="submit"
              className="w-full bg-[var(--color-primary)] text-white py-3 rounded-lg font-semibold hover:bg-[var(--color-primary-dark)]"
            >
              Submit Feedback
            </button>
          </form>
        </div>
      )}
    </DashboardLayout>
  );
}
