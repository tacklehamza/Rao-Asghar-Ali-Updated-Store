import { useState, useMemo } from 'react';
import { useAdminOrders } from '../../context/AdminOrdersContext';

const STATUS_STYLES = {
  pending:    { bg: 'bg-amber-100 text-amber-700',  dot: 'bg-amber-500',  label: 'Pending' },
  processing: { bg: 'bg-blue-100 text-blue-700',    dot: 'bg-blue-500',   label: 'Processing' },
  delivered:  { bg: 'bg-green-100 text-green-700',  dot: 'bg-green-500',  label: 'Delivered' },
  cancelled:  { bg: 'bg-red-100 text-red-700',      dot: 'bg-red-500',    label: 'Cancelled' },
};

const AdminOrders = () => {
  const { orders, updateStatus, deleteOrder } = useAdminOrders();
  const [search, setSearch]         = useState('');
  const [filterStatus, setFilter]   = useState('all');
  const [selected, setSelected]     = useState(null);
  const [toast, setToast]           = useState(null);

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const filtered = useMemo(() => {
    let list = [...orders].sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
    if (filterStatus !== 'all') list = list.filter(o => o.status === filterStatus);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(o =>
        o.customer_name.toLowerCase().includes(q) ||
        o.id.toLowerCase().includes(q) ||
        (o.phone || '').includes(q)
      );
    }
    return list;
  }, [orders, filterStatus, search]);

  const totals = useMemo(() => ({
    all:        orders.length,
    pending:    orders.filter(o => o.status === 'pending').length,
    processing: orders.filter(o => o.status === 'processing').length,
    delivered:  orders.filter(o => o.status === 'delivered').length,
    cancelled:  orders.filter(o => o.status === 'cancelled').length,
  }), [orders]);

  const handleStatusChange = (id, status) => {
    updateStatus(id, status);
    if (selected?.id === id) setSelected(s => ({ ...s, status }));
    showToast(`Order status updated to ${status}`);
  };

  const handleDelete = (id) => {
    deleteOrder(id);
    setSelected(null);
    showToast('Order removed', 'error');
  };

  const StatusBadge = ({ status }) => {
    const s = STATUS_STYLES[status] || STATUS_STYLES.pending;
    return (
      <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold ${s.bg}`}>
        <span className={`w-1.5 h-1.5 rounded-full ${s.dot}`} />
        {s.label}
      </span>
    );
  };

  return (
    <div className="space-y-5">
      {/* Toast */}
      {toast && (
        <div className={`fixed top-4 right-4 z-50 px-5 py-3 rounded-xl shadow-lg text-white text-sm font-semibold ${toast.type === 'error' ? 'bg-red-600' : 'bg-green-600'}`}>
          {toast.msg}
        </div>
      )}

      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Orders</h1>
        <p className="text-gray-500 text-sm mt-0.5">Manage and track customer orders</p>
      </div>

      {/* Status tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          { key: 'all',        label: 'All' },
          { key: 'pending',    label: 'Pending' },
          { key: 'processing', label: 'Processing' },
          { key: 'delivered',  label: 'Delivered' },
          { key: 'cancelled',  label: 'Cancelled' },
        ].map(tab => (
          <button
            key={tab.key}
            onClick={() => setFilter(tab.key)}
            className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-all border ${
              filterStatus === tab.key
                ? 'bg-green-600 text-white border-green-600'
                : 'bg-white text-gray-600 border-gray-200 hover:border-green-400'
            }`}
          >
            {tab.label}
            <span className={`ml-1.5 text-xs px-1.5 py-0.5 rounded-full ${filterStatus === tab.key ? 'bg-white/20' : 'bg-gray-100'}`}>
              {totals[tab.key]}
            </span>
          </button>
        ))}
      </div>

      {/* Search */}
      <div className="relative max-w-sm">
        <input
          type="text"
          placeholder="Search by name, ID, phone..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="input pl-9 text-sm"
        />
        <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </div>

      {/* Table + Detail panel */}
      <div className="flex gap-5">
        {/* Table */}
        <div className={`card overflow-hidden flex-1 min-w-0 ${selected ? 'hidden lg:block' : ''}`}>
          {filtered.length === 0 ? (
            <div className="p-12 text-center">
              <div className="text-5xl mb-3">📋</div>
              <p className="text-gray-500">No orders found.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Order</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Customer</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Total</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Status</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Date</th>
                    <th className="px-4 py-3 text-right text-xs font-semibold text-gray-500 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {filtered.map(order => (
                    <tr
                      key={order.id}
                      onClick={() => setSelected(order)}
                      className={`hover:bg-gray-50 cursor-pointer transition-colors ${selected?.id === order.id ? 'bg-green-50' : ''}`}
                    >
                      <td className="px-4 py-3 font-mono text-xs text-green-700 font-semibold">{order.id}</td>
                      <td className="px-4 py-3">
                        <p className="font-semibold text-gray-900">{order.customer_name}</p>
                        <p className="text-xs text-gray-400">{order.phone}</p>
                      </td>
                      <td className="px-4 py-3 font-bold text-gray-900">Rs. {Number(order.total_amount).toLocaleString()}</td>
                      <td className="px-4 py-3"><StatusBadge status={order.status} /></td>
                      <td className="px-4 py-3 text-gray-500 text-xs">{new Date(order.created_at).toLocaleDateString('en-PK')}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-end gap-1" onClick={(e) => e.stopPropagation()}>
                          <select
                            value={order.status}
                            onChange={(e) => handleStatusChange(order.id, e.target.value)}
                            className="text-xs border border-gray-200 rounded-lg px-2 py-1 cursor-pointer focus:outline-none focus:ring-1 focus:ring-green-500"
                          >
                            {Object.keys(STATUS_STYLES).map(s => (
                              <option key={s} value={s}>{STATUS_STYLES[s].label}</option>
                            ))}
                          </select>
                          <button
                            onClick={() => handleDelete(order.id)}
                            className="p-1 text-red-400 hover:bg-red-50 rounded-lg"
                            title="Remove order"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Detail panel */}
        {selected && (
          <div className="w-full lg:w-80 flex-shrink-0 card p-5 h-fit">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-gray-900">Order Details</h3>
              <button onClick={() => setSelected(null)} className="text-gray-400 hover:text-gray-600">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Order ID</span>
                <span className="font-mono font-semibold text-green-700">{selected.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Customer</span>
                <span className="font-semibold text-gray-900">{selected.customer_name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Phone</span>
                <a href={`tel:${selected.phone}`} className="text-blue-600 hover:underline">{selected.phone}</a>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">City</span>
                <span className="text-gray-900">{selected.city || '—'}</span>
              </div>
              <div>
                <span className="text-gray-500 block mb-1">Address</span>
                <span className="text-gray-900 text-xs">{selected.address}</span>
              </div>
              <div className="border-t border-gray-100 pt-3 flex justify-between font-bold">
                <span>Total</span>
                <span className="text-green-700">Rs. {Number(selected.total_amount).toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-500">Status</span>
                <StatusBadge status={selected.status} />
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Date</span>
                <span className="text-gray-900">{new Date(selected.created_at).toLocaleString('en-PK')}</span>
              </div>
            </div>

            {/* Update status */}
            <div className="mt-4 pt-4 border-t border-gray-100">
              <p className="text-xs font-semibold text-gray-500 mb-2">UPDATE STATUS</p>
              <div className="grid grid-cols-2 gap-2">
                {Object.entries(STATUS_STYLES).map(([key, val]) => (
                  <button
                    key={key}
                    onClick={() => handleStatusChange(selected.id, key)}
                    className={`text-xs font-semibold py-1.5 rounded-lg transition-all ${
                      selected.status === key
                        ? `${val.bg} ring-2 ring-offset-1 ring-current`
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {val.label}
                  </button>
                ))}
              </div>
            </div>

            {/* WhatsApp */}
            <a
              href={`https://wa.me/${(selected.phone || '').replace(/\D/g, '')}?text=${encodeURIComponent(`Hi ${selected.customer_name}, your order ${selected.id} is now ${selected.status}. Thank you for shopping with Rao Asghar Ali Store!`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 btn w-full justify-center bg-[#25D366] text-white hover:bg-[#20b858] text-sm"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Notify Customer
            </a>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminOrders;
