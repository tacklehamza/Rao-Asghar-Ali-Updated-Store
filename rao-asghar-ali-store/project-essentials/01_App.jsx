/**
 * FILE 1: App.jsx — Main Application Entry Point
 * ================================================
 * Root component that sets up:
 * - React Router for client-side navigation
 * - All Context Providers (Cart, Wishlist, RecentlyViewed)
 * - Public routes (store pages)
 * - Admin routes (protected, separate layout)
 */

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import { RecentlyViewedProvider } from './context/RecentlyViewedContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import Layout from './components/Layout';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import OrderSuccess from './pages/OrderSuccess';
import Wishlist from './pages/Wishlist';
import AdminLogin from './pages/admin/AdminLogin';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminOverview from './pages/admin/AdminOverview';
import AdminProducts from './pages/admin/AdminProducts';
import AdminOrders from './pages/admin/AdminOrders';
import AdminInventory from './pages/admin/AdminInventory';
import './App.css';

function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <RecentlyViewedProvider>
          <WishlistProvider>
            <CartProvider>
              <Routes>
                {/* ── Public Store Routes ── */}
                <Route element={<Layout />}>
                  <Route path="/"                    element={<Home />} />
                  <Route path="/products"            element={<Products />} />
                  <Route path="/products/:id"        element={<ProductDetail />} />
                  <Route path="/cart"                element={<Cart />} />
                  <Route path="/checkout"            element={<Checkout />} />
                  <Route path="/order-success/:id"   element={<OrderSuccess />} />
                  <Route path="/wishlist"            element={<Wishlist />} />
                </Route>

                {/* ── Admin Routes (own layout, auth-protected) ── */}
                <Route path="/admin/login"           element={<AdminLogin />} />
                <Route path="/admin"                 element={<AdminDashboard />}>
                  <Route path="overview"             element={<AdminOverview />} />
                  <Route path="products"             element={<AdminProducts />} />
                  <Route path="orders"               element={<AdminOrders />} />
                  <Route path="inventory"            element={<AdminInventory />} />
                </Route>
              </Routes>
            </CartProvider>
          </WishlistProvider>
        </RecentlyViewedProvider>
      </BrowserRouter>
    </ErrorBoundary>
  );
}

export default App;
