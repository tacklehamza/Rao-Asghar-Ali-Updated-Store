import { useLocation, useParams, Link, Navigate } from 'react-router-dom';

const OrderSuccess = () => {
  const location = useLocation();
  const { id } = useParams();
  const orderData = location.state?.orderData;
  const orderId = location.state?.orderId || id;

  if (!orderData) {
    return <Navigate to="/" replace />;
  }

  const displayId = String(orderId).replace('local-', 'ORD-').substring(0, 12).toUpperCase();

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-2xl mx-auto px-4">

        {/* Success Header */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Order Placed Successfully!</h1>
          <p className="text-gray-600">Thank you! We've received your order and will process it shortly.</p>
        </div>

        {/* Order Details Card */}
        <div className="card p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Order Details</h2>
          <div className="space-y-3">
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-600">Order ID</span>
              <span className="font-semibold text-blue-600">{displayId}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-600">Customer Name</span>
              <span className="font-medium">{orderData.customer_name}</span>
            </div>
            {orderData.customer_email && (
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-gray-600">Email</span>
                <span className="font-medium">{orderData.customer_email}</span>
              </div>
            )}
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-600">Phone</span>
              <span className="font-medium">{orderData.customer_phone}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-600">Delivery Address</span>
              <span className="font-medium text-right max-w-xs">{orderData.shipping_address}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-600">Payment</span>
              <span className="font-medium text-green-600">Cash on Delivery</span>
            </div>
            <div className="flex justify-between py-2 text-lg font-bold">
              <span>Total Amount</span>
              <span className="text-blue-600">Rs. {Number(orderData.total).toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Ordered Items */}
        {orderData.items && orderData.items.length > 0 && (
          <div className="card p-6 mb-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Ordered Items</h3>
            <div className="space-y-3">
              {orderData.items.map(item => (
                <div key={item.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img
                      src={item.image_url}
                      alt={item.name}
                      className="w-12 h-12 object-cover rounded-lg"
                      onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/48x48/e2e8f0/64748b?text=P'; }}
                    />
                    <div>
                      <p className="font-medium text-gray-900">{item.name}</p>
                      <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                    </div>
                  </div>
                  <span className="font-medium">Rs. {(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* What's Next */}
        <div className="card p-6 mb-8 bg-blue-50 border border-blue-100">
          <h3 className="font-bold text-gray-900 mb-3">What's Next?</h3>
          <ul className="space-y-2 text-sm text-gray-700">
            <li className="flex items-center gap-2">
              <span className="text-blue-600">📦</span> We'll prepare your order for delivery
            </li>
            <li className="flex items-center gap-2">
              <span className="text-blue-600">🚚</span> Our delivery team will contact you
            </li>
            <li className="flex items-center gap-2">
              <span className="text-blue-600">💵</span> Pay cash when you receive your order
            </li>
          </ul>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4">
          <Link to="/products" className="btn btn-primary flex-1 justify-center py-3">
            Continue Shopping
          </Link>
          <Link to="/" className="btn btn-secondary flex-1 justify-center py-3">
            Go to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccess;
