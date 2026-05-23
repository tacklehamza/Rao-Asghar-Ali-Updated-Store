import { Link } from 'react-router-dom';
import { useState } from 'react';
import { mockProducts } from '../data/mockProducts';
import ProductCard from '../components/ProductCard';

const CATEGORIES = [
  { name: 'Groceries',     emoji: '🌾', color: 'bg-amber-50 border-amber-200 text-amber-700' },
  { name: 'Dairy',         emoji: '🥛', color: 'bg-blue-50 border-blue-200 text-blue-700' },
  { name: 'Beverages',     emoji: '🧃', color: 'bg-orange-50 border-orange-200 text-orange-700' },
  { name: 'Bakery',        emoji: '🍞', color: 'bg-yellow-50 border-yellow-200 text-yellow-700' },
  { name: 'Snacks',        emoji: '🍿', color: 'bg-red-50 border-red-200 text-red-700' },
  { name: 'Personal Care', emoji: '🧴', color: 'bg-purple-50 border-purple-200 text-purple-700' },
  { name: 'Household',     emoji: '🧹', color: 'bg-teal-50 border-teal-200 text-teal-700' },
  { name: 'Frozen Foods',  emoji: '🧊', color: 'bg-cyan-50 border-cyan-200 text-cyan-700' },
];

const featuredProducts = mockProducts.slice(0, 8);
const newArrivals = mockProducts.slice(20, 28);

const Home = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <div className="min-h-screen">

      {/* ── Hero ── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-green-700 via-green-600 to-emerald-500 text-white">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-40 h-40 rounded-full bg-white"></div>
          <div className="absolute bottom-10 right-20 w-64 h-64 rounded-full bg-white"></div>
          <div className="absolute top-1/2 left-1/3 w-20 h-20 rounded-full bg-white"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="max-w-2xl">
            <span className="inline-block bg-white/20 backdrop-blur-sm text-white text-sm font-semibold px-4 py-1.5 rounded-full mb-5">
              🛒 Pakistan's Trusted General Store
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-5 leading-tight">
              Fresh Products,<br />
              <span className="text-green-200">Great Prices</span>
            </h1>
            <p className="text-lg md:text-xl text-green-100 mb-8 leading-relaxed">
              Shop groceries, dairy, beverages, snacks and more — all delivered to your doorstep.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/products" className="btn btn-lg bg-white text-green-700 hover:bg-green-50 font-bold shadow-lg">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                Shop Now
              </Link>
              <Link to="/products" className="btn btn-lg bg-white/15 text-white hover:bg-white/25 border border-white/30 backdrop-blur-sm">
                View All Products
              </Link>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-4 mt-8">
              {['Free Delivery', 'Cash on Delivery', '100% Fresh', 'Easy Returns'].map(b => (
                <span key={b} className="flex items-center gap-1.5 text-sm text-green-100">
                  <svg className="w-4 h-4 text-green-300" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  {b}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path d="M0 80L60 70C120 60 240 40 360 30C480 20 600 20 720 25C840 30 960 40 1080 45C1200 50 1320 50 1380 50L1440 50V80H0Z" fill="rgb(249,250,251)" />
          </svg>
        </div>
      </section>

      {/* ── Stats Bar ── */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            {[
              { value: '75+', label: 'Products' },
              { value: '1000+', label: 'Happy Customers' },
              { value: '8', label: 'Categories' },
              { value: '24/7', label: 'Support' },
            ].map(s => (
              <div key={s.label}>
                <div className="text-2xl font-extrabold text-green-600">{s.value}</div>
                <div className="text-sm text-gray-500 mt-0.5">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Categories ── */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="section-title">Shop by Category</h2>
              <p className="section-subtitle text-sm">Find exactly what you need</p>
            </div>
            <Link to="/products" className="text-sm font-semibold text-green-600 hover:text-green-700 flex items-center gap-1">
              View All
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
            {CATEGORIES.map(cat => (
              <Link
                key={cat.name}
                to={`/products?category=${encodeURIComponent(cat.name)}`}
                className={`flex flex-col items-center gap-2 p-3 rounded-2xl border-2 ${cat.color} hover:scale-105 transition-transform cursor-pointer`}
              >
                <span className="text-2xl">{cat.emoji}</span>
                <span className="text-xs font-semibold text-center leading-tight">{cat.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured Products ── */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="section-title">Featured Products</h2>
              <p className="section-subtitle text-sm">Our most popular items</p>
            </div>
            <Link to="/products" className="text-sm font-semibold text-green-600 hover:text-green-700 flex items-center gap-1">
              See All
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {featuredProducts.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      {/* ── Promo Banner ── */}
      <section className="py-8 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-gradient-to-r from-green-600 to-emerald-500 rounded-2xl p-6 text-white flex items-center justify-between">
              <div>
                <p className="text-green-100 text-sm font-medium mb-1">Special Offer</p>
                <h3 className="text-xl font-bold mb-2">Free Delivery</h3>
                <p className="text-green-100 text-sm">On all orders above Rs. 500</p>
                <Link to="/products" className="mt-3 inline-block bg-white text-green-700 text-sm font-bold px-4 py-1.5 rounded-lg hover:bg-green-50">
                  Shop Now
                </Link>
              </div>
              <span className="text-5xl">🚚</span>
            </div>
            <div className="bg-gradient-to-r from-amber-500 to-orange-400 rounded-2xl p-6 text-white flex items-center justify-between">
              <div>
                <p className="text-amber-100 text-sm font-medium mb-1">Daily Fresh</p>
                <h3 className="text-xl font-bold mb-2">Dairy Products</h3>
                <p className="text-amber-100 text-sm">Farm fresh every morning</p>
                <Link to="/products?category=Dairy" className="mt-3 inline-block bg-white text-amber-700 text-sm font-bold px-4 py-1.5 rounded-lg hover:bg-amber-50">
                  Explore
                </Link>
              </div>
              <span className="text-5xl">🥛</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── New Arrivals ── */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="section-title">New Arrivals</h2>
              <p className="section-subtitle text-sm">Just added to our store</p>
            </div>
            <Link to="/products" className="text-sm font-semibold text-green-600 hover:text-green-700 flex items-center gap-1">
              See All
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {newArrivals.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      {/* ── Why Choose Us ── */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="section-title">Why Shop With Us?</h2>
            <p className="section-subtitle">We make grocery shopping easy and reliable</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: '🌿', title: 'Fresh Quality', desc: 'All products are carefully selected for freshness and quality' },
              { icon: '🚚', title: 'Fast Delivery', desc: 'Same-day delivery available in Lahore and nearby areas' },
              { icon: '💰', title: 'Best Prices', desc: 'Competitive prices with regular deals and discounts' },
              { icon: '🔒', title: 'Secure Orders', desc: 'Your orders are safe with cash on delivery option' },
            ].map(f => (
              <div key={f.title} className="card p-6 text-center hover:shadow-md">
                <div className="text-4xl mb-3">{f.icon}</div>
                <h3 className="font-bold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Newsletter (Feature #5) ── */}
      <section className="py-12 bg-green-700">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <span className="text-3xl mb-3 block">📧</span>
          <h2 className="text-2xl font-bold text-white mb-2">Stay Updated</h2>
          <p className="text-green-200 mb-6">Subscribe to get the latest deals and new product alerts</p>
          {subscribed ? (
            <div className="bg-white/20 text-white rounded-xl px-6 py-3 font-semibold">
              ✅ Thank you for subscribing!
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="flex gap-2 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="flex-1 px-4 py-2.5 rounded-xl text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-white"
              />
              <button type="submit" className="btn bg-white text-green-700 font-bold hover:bg-green-50 px-5">
                Subscribe
              </button>
            </form>
          )}
        </div>
      </section>

    </div>
  );
};

export default Home;
