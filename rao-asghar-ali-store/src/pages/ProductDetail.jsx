import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { mockProducts } from '../data/mockProducts';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useRecentlyViewed } from '../context/RecentlyViewedContext';
import { getProductImage } from '../utils/productImages';
import LoadingSpinner from '../components/LoadingSpinner';
import ProductCard from '../components/ProductCard';

const StarRating = ({ rating }) => (
  <div className="flex items-center gap-1.5">
    <div className="flex">
      {[1,2,3,4,5].map(i => (
        <svg key={i} className={`w-4 h-4 ${i <= Math.floor(rating) ? 'text-amber-400' : 'text-gray-200'}`} fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
    <span className="text-sm text-gray-600">{rating.toFixed(1)} out of 5</span>
  </div>
);

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);
  const [isAdding, setIsAdding] = useState(false);
  const [added, setAdded] = useState(false);
  const { addToCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();
  const { addToRecentlyViewed, recentlyViewed } = useRecentlyViewed();

  const product = mockProducts.find(p => String(p.id) === String(id));
  const wishlisted = product ? isWishlisted(product.id) : false;

  // Track recently viewed
  useEffect(() => {
    if (product) addToRecentlyViewed(product);
  }, [product?.id]);

  const relatedProducts = product
    ? mockProducts.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4)
    : [];

  const recentFiltered = recentlyViewed.filter(p => p.id !== product?.id).slice(0, 4);

  const ratings = [4.2, 4.5, 4.0, 4.8, 3.9, 4.3, 4.6, 4.1, 4.7, 4.4];
  const rating = product ? ratings[Number(product.id) % ratings.length] : 4.0;

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">📦</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Product Not Found</h2>
          <Link to="/products" className="btn btn-primary">Browse Products</Link>
        </div>
      </div>
    );
  }

  const isOutOfStock = product.stock === 0;
  const isLowStock = product.stock > 0 && product.stock < 10;

  const handleAddToCart = () => {
    if (isOutOfStock) return;
    setIsAdding(true);
    addToCart(product, quantity);
    setAdded(true);
    setTimeout(() => { setIsAdding(false); navigate('/cart'); }, 1000);
  };

  // Feature #3: WhatsApp Order
  const handleWhatsAppOrder = () => {
    const msg = `Hi! I'd like to order:\n*${product.name}*\nQty: ${quantity}\nTotal: Rs. ${(product.price * quantity).toFixed(0)}\n\nPlease confirm availability.`;
    window.open(`https://wa.me/923001234567?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-6">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-gray-400 mb-6">
          <Link to="/" className="hover:text-green-600">Home</Link>
          <span>›</span>
          <Link to="/products" className="hover:text-green-600">Products</Link>
          <span>›</span>
          <Link to={`/products?category=${product.category}`} className="hover:text-green-600">{product.category}</Link>
          <span>›</span>
          <span className="text-gray-700 font-medium truncate max-w-xs">{product.name}</span>
        </nav>

        {/* Added notification */}
        {added && (
          <div className="fixed top-20 right-4 bg-green-600 text-white px-5 py-3 rounded-xl shadow-lg z-50 flex items-center gap-2 animate-bounce">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            Added to cart!
          </div>
        )}

        {/* Main product section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* Image */}
          <div className="relative">
            <div className="aspect-square rounded-2xl overflow-hidden bg-white shadow-sm border border-gray-100">
              <img
                src={getProductImage(product)}
                alt={product.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = `https://placehold.co/500x500/f0fdf4/166534?text=${encodeURIComponent(product.name.substring(0, 15))}`;
                }}
              />
            </div>
            {isOutOfStock && (
              <div className="absolute inset-0 bg-black/40 rounded-2xl flex items-center justify-center">
                <span className="bg-white text-gray-800 font-bold px-4 py-2 rounded-xl">Out of Stock</span>
              </div>
            )}
            {/* Wishlist button on image */}
            <button
              onClick={() => toggleWishlist(product)}
              className="absolute top-3 right-3 w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center hover:scale-110 transition-transform"
            >
              <svg className={`w-5 h-5 ${wishlisted ? 'text-red-500 fill-red-500' : 'text-gray-400'}`} fill={wishlisted ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </button>
          </div>

          {/* Info */}
          <div className="flex flex-col gap-4">
            <div>
              <span className="badge badge-info mb-2">{product.category}</span>
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mt-1">{product.name}</h1>
            </div>

            <StarRating rating={rating} />

            <div className="text-3xl font-extrabold text-gray-900">
              Rs. {product.price.toFixed(0)}
              <span className="text-sm font-normal text-gray-400 ml-2">per unit</span>
            </div>

            {/* Stock */}
            <div>
              {isOutOfStock ? (
                <span className="badge badge-danger px-3 py-1">❌ Out of Stock</span>
              ) : isLowStock ? (
                <span className="badge badge-warning px-3 py-1">⚠️ Only {product.stock} left in stock!</span>
              ) : (
                <span className="badge badge-success px-3 py-1">✓ In Stock ({product.stock} available)</span>
              )}
            </div>

            {product.description && (
              <p className="text-gray-600 leading-relaxed text-sm border-t border-gray-100 pt-4">{product.description}</p>
            )}

            {/* Quantity */}
            {!isOutOfStock && (
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Quantity</label>
                <div className="flex items-center gap-3">
                  <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="w-9 h-9 rounded-xl bg-gray-100 hover:bg-gray-200 flex items-center justify-center font-bold text-lg transition-colors">−</button>
                  <span className="w-10 text-center font-bold text-lg">{quantity}</span>
                  <button onClick={() => setQuantity(q => Math.min(product.stock, q + 1))} className="w-9 h-9 rounded-xl bg-gray-100 hover:bg-gray-200 flex items-center justify-center font-bold text-lg transition-colors">+</button>
                  {quantity > 1 && (
                    <span className="text-sm text-gray-500 ml-2">= <strong className="text-gray-900">Rs. {(product.price * quantity).toFixed(0)}</strong></span>
                  )}
                </div>
              </div>
            )}

            {/* Action buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                onClick={handleAddToCart}
                disabled={isOutOfStock || isAdding}
                className={`btn btn-lg flex-1 ${isOutOfStock ? 'bg-gray-200 text-gray-400 cursor-not-allowed' : 'btn-primary'}`}
              >
                {isAdding ? (
                  <><svg className="animate-spin w-5 h-5" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>Adding...</>
                ) : isOutOfStock ? 'Out of Stock' : (
                  <><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/></svg>Add to Cart</>
                )}
              </button>

              {/* Feature #3: WhatsApp Order */}
              {!isOutOfStock && (
                <button
                  onClick={handleWhatsAppOrder}
                  className="btn btn-lg flex-1 bg-[#25D366] text-white hover:bg-[#20b858] font-bold"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  Order on WhatsApp
                </button>
              )}
            </div>

            <Link to="/products" className="text-sm text-gray-500 hover:text-green-600 flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Continue Shopping
            </Link>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="mb-10">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Related Products</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {relatedProducts.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </section>
        )}

        {/* Feature #4: Recently Viewed */}
        {recentFiltered.length > 0 && (
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-4">Recently Viewed</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {recentFiltered.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;
