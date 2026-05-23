import { NavLink, Outlet, Link, useLocation, Navigate, useNavigate } from 'react-router-dom';
import { AdminProductsProvider, useAdminProducts } from '../../context/AdminProductsContext';
import { AdminOrdersProvider, useAdminOrders } from '../../context/AdminOrdersContext';

/* ── Sidebar nav item ── */
const NavItem = ({ to, icon, label, badge }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      `flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
        isActive
          ? 'bg-green-600 text-white shadow-sm'
          : 'text-gray-400 hover:bg-gray-800 hover:text-white'
      }`
    }
  >
    <span className="text-lg">{icon}</span>
    <span className="flex-1">{label}</span>
    {badge != null && badge > 0 && (
      <span className="bg-red-500 text-white text-xs font-bold rounded-full px-1.5 py-0.5 min-w-[20px] text-center">
        {badge}
      </span>
    )}
  </NavLink>
);

/* ── Inner layout that can read contexts ── */
const AdminLayout = () => {
  const { products } = useAdminProducts();
  const { orders } = useAdminOrders();
  const location = useLocation();
  const navigate = useNavigate();

  // Auth guard — redirect to login if not authenticated
  const isAuth = sessionStorage.getItem('adminAuth') === 'true';
  if (!isAuth) return <Navigate to="/admin/login" replace />;

  const handleLogout = () => {
    sessionStorage.removeItem('adminAuth');
    navigate('/admin/login');
  };

  const lowStock = products.filter(p => p.stock > 0 && p.stock < 10).length;
  const outOfStock = products.filter(p => p.stock === 0).length;
  const pendingOrders = orders.filter(o => o.status === 'pending').length;

  // Redirect /admin → /admin/overview
  if (location.pathname === '/admin') {
    return <Navigate to="/admin/overview" replace />;
  }

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* ── Sidebar ── */}
      <aside className="w-60 bg-gray-900 flex flex-col flex-shrink-0">
        {/* Logo */}
        <div className="p-5 border-b border-gray-800">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">R</span>
            </div>
            <div>
              <p className="text-white font-bold text-sm leading-tight">Admin Panel</p>
              <p className="text-gray-500 text-xs">Rao Asghar Ali Store</p>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-3 space-y-1">
          <p className="text-gray-600 text-xs font-semibold uppercase px-4 py-2">Main</p>
          <NavItem to="/admin/overview"  icon="📊" label="Overview" />
          <NavItem to="/admin/products"  icon="📦" label="Products" badge={outOfStock} />
          <NavItem to="/admin/orders"    icon="🛒" label="Orders"   badge={pendingOrders} />
          <NavItem to="/admin/inventory" icon="📋" label="Inventory" badge={lowStock} />

          <p className="text-gray-600 text-xs font-semibold uppercase px-4 py-2 mt-4">Store</p>
          <Link
            to="/"
            className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-gray-400 hover:bg-gray-800 hover:text-white transition-all"
          >
            <span className="text-lg">🏠</span>
            <span>View Store</span>
          </Link>
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-gray-800 space-y-2">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-2 rounded-xl text-sm font-medium text-red-400 hover:bg-red-900/30 hover:text-red-300 transition-all"
          >
            <span className="text-lg">🚪</span>
            <span>Logout</span>
          </button>
          <div className="flex items-center gap-2 px-2 pt-1">
            <div className="w-7 h-7 bg-green-700 rounded-full flex items-center justify-center">
              <span className="text-white text-xs font-bold">A</span>
            </div>
            <div>
              <p className="text-white text-xs font-medium">Admin</p>
              <p className="text-gray-500 text-xs">Store Manager</p>
            </div>
          </div>
        </div>
      </aside>

      {/* ── Main ── */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-400">Welcome back,</p>
            <p className="text-sm font-semibold text-gray-900">Store Administrator</p>
          </div>
          <div className="flex items-center gap-3">
            {pendingOrders > 0 && (
              <Link to="/admin/orders" className="flex items-center gap-1.5 bg-amber-50 text-amber-700 text-xs font-semibold px-3 py-1.5 rounded-lg border border-amber-200 hover:bg-amber-100">
                🔔 {pendingOrders} pending order{pendingOrders > 1 ? 's' : ''}
              </Link>
            )}
            {(lowStock + outOfStock) > 0 && (
              <Link to="/admin/inventory" className="flex items-center gap-1.5 bg-red-50 text-red-700 text-xs font-semibold px-3 py-1.5 rounded-lg border border-red-200 hover:bg-red-100">
                ⚠️ {lowStock + outOfStock} stock alert{(lowStock + outOfStock) > 1 ? 's' : ''}
              </Link>
            )}
          </div>
        </header>

        <main className="flex-1 p-6 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

/* ── Wrapper that provides contexts ── */
const AdminDashboard = () => (
  <AdminProductsProvider>
    <AdminOrdersProvider>
      <AdminLayout />
    </AdminOrdersProvider>
  </AdminProductsProvider>
);

export default AdminDashboard;
