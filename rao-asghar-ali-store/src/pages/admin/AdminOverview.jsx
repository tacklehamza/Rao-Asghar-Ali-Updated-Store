import { Link } from 'react-router-dom';
import { useAdminProducts } from '../../context/AdminProductsContext';
import { useAdminOrders } from '../../context/AdminOrdersContext';

const StatCard = ({ icon, label, value, sub, color, to }) => (
  <Link to={to} className="card p-5 flex items-start gap-4 hover:shadow-md transition-shadow">
    <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0 ${color}`}>
      {icon}
    </div>
    <div>
      <p className="text-2xl font-extrabold text-gray-900">{value}</p>
      <p className="text-sm font-medium text-gray-700">{label}</p>
      {sub && <p className="text-xs text-gray-400 mt-0.5">{sub}</p>}
    </div>
  </Link>
);

const STATUS_COLORS = {
  pending:    'bg-amber-100 text-amber-700',
  processing: 'bg-blue-100 text-blue-700',
  delivered:  'bg-green-100 text-green-700',
  cancelled:  'bg-red-100 text-red-700',
};

const AdminOverview = () => {
  const { products } = useAdminProducts();
  const { orders, updateStatus } = useAdminOrders();

  const totalRevenue = orders
    .filter(o => o.status === 'delivered')
    .reduce((s, o) => s + Number(o.total_amount), 0);

  const pendingOrders   = orders.filter(o => o.status === 'pending').length;
  const lowStockCount   = products.filter(p => p.stock > 0 && p.stock < 10).length;
  const outOfStockCount = products.filter(p => p.stock === 0).length;

  const recentOrders = [...orders]
    .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
    .slice(0, 5);

  const categoryBreakdown = products.reduce((acc, p) => {
    acc[p.category] = (acc[p.category] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard Overview</h1>
        <p className="text-gray-500 text-sm mt-1">Welcome to your store management panel</p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon="📦" label="Total Products"  value={products.length}  sub={`${outOfStockCount} out of stock`}  color="bg-blue-50"   to="/admin/products" />
        <StatCard icon="🛒" label="Total Orders"    value={orders.length}    sub={`${pendingOrders} pending`}         color="bg-amber-50"  to="/admin/orders" />
        <StatCard icon="💰" label="Revenue (PKR)"   value={`Rs. ${(totalRevenue/1000).toFixed(1)}k`} sub="from delivered orders" color="bg-green-50" to="/admin/orders" />
        <StatCard icon="⚠️" label="Stock Alerts"    value={lowStockCount + outOfStockCount} sub={`${lowStockCount} low, ${outOfStockCount} out`} color="bg-red-50" to="/admin/inventory" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent orders */}
        <div className="lg:col-span-2 card overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
            <h2 className="font-bold text-gray-900">Recent Orders</h2>
            <Link to="/admin/orders" className="text-xs text-green-600 font-semibold hover:underline">View all</Link>
          </div>
          <div className="divide-y divide-gray-50">
            {recentOrders.map(order => (
              <div key={order.id} className="px-5 py-3 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-gray-900 truncate">{order.customer_name}</p>
                  <p className="text-xs text-gray-400">{order.id} · {new Date(order.created_at).toLocaleDateString('en-PK')}</p>
                </div>
                <div className="flex items-center gap-3 flex-shrink-0">
                  <span className="text-sm font-bold text-gray-900">Rs. {Number(order.total_amount).toLocaleString()}</span>
                  <select
                    value={order.status}
                    onChange={(e) => updateStatus(order.id, e.target.value)}
                    className={`text-xs font-semibold px-2 py-1 rounded-lg border-0 cursor-pointer ${STATUS_COLORS[order.status] || 'bg-gray-100 text-gray-700'}`}
                  >
                    {['pending','processing','delivered','cancelled'].map(s => (
                      <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
                    ))}
                  </select>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Category breakdown */}
        <div className="card overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100">
            <h2 className="font-bold text-gray-900">Products by Category</h2>
          </div>
          <div className="p-5 space-y-3">
            {Object.entries(categoryBreakdown)
              .sort((a, b) => b[1] - a[1])
              .map(([cat, count]) => (
                <div key={cat}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-700 font-medium">{cat}</span>
                    <span className="text-gray-500">{count}</span>
                  </div>
                  <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-green-500 rounded-full"
                      style={{ width: `${(count / products.length) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>

      {/* Quick actions */}
      <div className="card p-5">
        <h2 className="font-bold text-gray-900 mb-4">Quick Actions</h2>
        <div className="flex flex-wrap gap-3">
          <Link to="/admin/products" className="btn btn-primary btn-sm">
            + Add New Product
          </Link>
          <Link to="/admin/orders" className="btn btn-secondary btn-sm">
            📋 View All Orders
          </Link>
          <Link to="/admin/inventory" className="btn btn-secondary btn-sm">
            📦 Check Inventory
          </Link>
          <Link to="/products" target="_blank" className="btn btn-secondary btn-sm">
            🏪 View Store
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AdminOverview;
