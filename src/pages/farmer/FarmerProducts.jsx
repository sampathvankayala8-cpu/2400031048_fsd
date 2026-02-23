import { useState } from 'react';
import DashboardLayout from '../../layouts/DashboardLayout';
import { mockProducts } from '../../data/mockData';

const sidebarItems = [
  { path: '/farmer/dashboard', label: 'Dashboard', icon: '📊' },
  { path: '/farmer/products', label: 'My Products', icon: '📦' },
  { path: '/farmer/orders', label: 'Received Orders', icon: '📋' },
  { path: '/farmer/buyers', label: 'Buyer Interaction', icon: '💬' },
  { path: '/farmer/profile', label: 'Profile', icon: '👤' },
];

export default function FarmerProducts() {
  const [products, setProducts] = useState(mockProducts.slice(0, 4));
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({
    name: '',
    description: '',
    price: '',
    stock: '',
    category: 'Processed Food',
  });

  const handleAdd = () => {
    setForm({ name: '', description: '', price: '', stock: '', category: 'Processed Food' });
    setEditingId(null);
    setShowForm(true);
  };

  const handleEdit = (p) => {
    setForm({
      name: p.name,
      description: p.description,
      price: p.price,
      stock: p.stock,
      category: p.category,
    });
    setEditingId(p.id);
    setShowForm(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (editingId) {
      setProducts((prev) =>
        prev.map((p) =>
          p.id === editingId
            ? { ...p, ...form, price: Number(form.price), stock: Number(form.stock) }
            : p
        )
      );
    } else {
      setProducts((prev) => [
        ...prev,
        {
          id: `p-${Date.now()}`,
          ...form,
          price: Number(form.price),
          stock: Number(form.stock),
          image: '🌾',
          farmerName: 'Green Valley Farms',
        },
      ]);
    }
    setShowForm(false);
    setEditingId(null);
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete this product?')) {
      setProducts((prev) => prev.filter((p) => p.id !== id));
    }
  };

  return (
    <DashboardLayout sidebarItems={sidebarItems}>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold text-[var(--color-primary)]">My Products</h1>
        <button
          onClick={handleAdd}
          className="bg-[var(--color-primary)] text-white px-4 py-2 rounded-lg font-medium hover:bg-[var(--color-primary-dark)]"
        >
          + Add Product
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-xl shadow p-6 mb-8">
          <h2 className="font-bold mb-4">{editingId ? 'Edit Product' : 'Add New Product'}</h2>
          <form onSubmit={handleSave} className="grid md:grid-cols-2 gap-4">
            <input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Product name"
              className="px-4 py-2 border rounded-lg"
              required
            />
            <input
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Description"
              className="px-4 py-2 border rounded-lg"
            />
            <input
              type="number"
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
              placeholder="Price (₹)"
              className="px-4 py-2 border rounded-lg"
              required
            />
            <input
              type="number"
              value={form.stock}
              onChange={(e) => setForm({ ...form, stock: e.target.value })}
              placeholder="Stock"
              className="px-4 py-2 border rounded-lg"
              required
            />
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="px-4 py-2 border rounded-lg"
            >
              <option>Processed Food</option>
              <option>Handmade Goods</option>
            </select>
            <div className="flex gap-2">
              <button type="submit" className="bg-[var(--color-primary)] text-white px-4 py-2 rounded-lg">Save</button>
              <button type="button" onClick={() => setShowForm(false)} className="bg-gray-200 px-4 py-2 rounded-lg">Cancel</button>
            </div>
          </form>
        </div>
      )}

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((p) => (
          <div key={p.id} className="bg-white rounded-xl shadow p-6">
            <h3 className="font-bold text-lg mb-2">{p.name}</h3>
            <p className="text-sm text-gray-600 mb-2">{p.description}</p>
            <p className="text-[var(--color-primary)] font-bold mb-4">₹{p.price} | Stock: {p.stock}</p>
            <div className="flex gap-2">
              <button
                onClick={() => handleEdit(p)}
                className="flex-1 bg-[var(--color-primary)] text-white py-2 rounded-lg text-sm hover:bg-[var(--color-primary-dark)]"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(p.id)}
                className="flex-1 bg-red-100 text-red-700 py-2 rounded-lg text-sm hover:bg-red-200"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
}
