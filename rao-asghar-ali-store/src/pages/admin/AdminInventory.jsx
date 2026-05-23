import { useState } from 'react';
import { useAdminProducts } from '../../context/AdminProductsContext';
import { getProductImage } from '../../utils/productImages';

const AdminInventory = () => {
  const { products, updateProduct } = useAdminProducts();
  const [editingId, setEditingId] = useState(null);
  const [editStock, setEditStock] = useState('');
  const [toast, setToast] = useState(null);
  const [filter, setFilter] = useState('alerts');

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2500);
  };

  const saveStock = async (id) => {
    const val = parseInt(editStock);
    if (isNaN(val) || val < 0) return;
    await updateProduct(id, { stock: val });
    setEditingId(null);
    showToast('Stock updated successfully');
  };

  const outOfStock = products.filter(p => p.stock === 0);
  const lowStock   = products.filter(p => p.stock > 0 && p.stock < 10);
  const inStock    = products.filter(p => p.stock >= 10);

  const displayed = filter === 'alerts' ? [...outOfStock, ...lowStock]
    : filter === 'out' ? outOfStock
    : filter === 'low' ? lowStock
    : inStock;

  const stockColor = (s) =>
    s === 0 ? 'text-red-600 bg-red-50' : s < 10 ? 'text-amber-600 bg-amber-50' : 'text-green-600 bg-green-50';

  return (
    <div className="space-y-5">
      {toast && (
        <div className="fixed top-4 right-4 z-50 bg-green-600 text-white px-5 py-3 rounded-xl shadow-lg text-sm font-semibold">
          ✅ {toast}
        </div>
      )}

      <div>
        <h1 className="text-2xl font-bold text-gray-900">Inventory</h1>
        <p className="text-gray-500 text-sm mt-0.5">Monitor and update product stock levels</p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-3 gap-4">
        <div className="card p-4 text-center">
          <p className="text-3xl font-extrabold text-red-600">{outOfStock.length}</p>
          <p className="text-sm text-gray-600 mt-1">Out of Stock</p>
        </div>
        <div className="card p-4 text-center">
          <p className="text-3xl font-extrabold text-amber-600">{lowStock.length}</p>
          <p className="text-sm text-gray-600 mt-1">Low Stock (&lt;10)</p>
        </div>
        <div className="card p-4 text-center">
          <p className="text-3xl font-extrabold text-green-600">{inStock.length}</p>
          <p className="text-sm text-gray-600 mt-1">In Stock</p>
        </div>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2 flex-wrap">
        {[
          { key: 'alerts', label: `⚠️ Alerts (${outOfStock.length + lowStock.length})` },
          { key: 'out',    label: `❌ Out of Stock (${outOfStock.length})` },
          { key: 'low',    label: `🟡 Low Stock (${lowStock.length})` },
          { key: 'ok',     label: `✅ In Stock (${inStock.length})` },
        ].map(t => (
          <button
            key={t.key}
            onClick={() => setFilter(t.key)}
            className={`px-4 py-1.5 rounded-full text-sm font-semibold border transition-all ${
              filter === t.key ? 'bg-green-600 text-white border-green-600' : 'bg-white text-gray-600 border-gray-200 hover:border-green-400'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        {displayed.length === 0 ? (
          <div className="p-12 text-center">
            <div className="text-5xl mb-3">✅</div>
            <p className="text-gray-500 font-medium">No items in this category.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Product</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Category</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Current Stock</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Update Stock</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {displayed.map(p => (
                  <tr key={p.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <img
                          src={getProductImage(p)}
                          alt={p.name}
                          className="w-9 h-9 rounded-lg object-cover bg-gray-100"
                          onError={(e) => { e.target.onerror = null; e.target.src = `https://placehold.co/36x36/f0fdf4/166534?text=${p.name[0]}`; }}
                        />
                        <span className="font-semibold text-gray-900">{p.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-gray-500">{p.category || '—'}</td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-bold ${stockColor(p.stock)}`}>
                        {p.stock === 0 ? 'Out of Stock' : `${p.stock} units`}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      {editingId === p.id ? (
                        <div className="flex items-center gap-2">
                          <input
                            type="number"
                            min="0"
                            value={editStock}
                            onChange={(e) => setEditStock(e.target.value)}
                            className="input w-24 text-sm py-1"
                            autoFocus
                            onKeyDown={(e) => { if (e.key === 'Enter') saveStock(p.id); if (e.key === 'Escape') setEditingId(null); }}
                          />
                          <button onClick={() => saveStock(p.id)} className="btn btn-primary btn-sm py-1">Save</button>
                          <button onClick={() => setEditingId(null)} className="btn btn-secondary btn-sm py-1">Cancel</button>
                        </div>
                      ) : (
                        <button
                          onClick={() => { setEditingId(p.id); setEditStock(String(p.stock)); }}
                          className="btn btn-secondary btn-sm text-xs"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                          Update
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminInventory;
