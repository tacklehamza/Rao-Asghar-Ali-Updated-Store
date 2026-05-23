/**
 * FILE 3: src/context/CartContext.jsx — Shopping Cart State Management
 * =====================================================================
 * Global cart state using React Context API.
 *
 * Features:
 *   - Add products to cart (handles duplicates by incrementing quantity)
 *   - Remove items from cart
 *   - Update item quantity (removes if quantity reaches 0)
 *   - Clear entire cart (called after successful order)
 *   - Persistent cart using localStorage (survives page refresh)
 *   - Real-time total price calculation
 *   - Item count for navbar badge
 *
 * Usage:
 *   const { cart, addToCart, removeFromCart, updateQuantity, total } = useCart();
 */

import { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within CartProvider');
  return context;
};

export const CartProvider = ({ children }) => {
  // Initialize from localStorage for persistence
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('cart') || '[]');
    } catch { return []; }
  });

  // Sync to localStorage on every cart change
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  // Add product — increments quantity if already in cart
  const addToCart = (product, quantity = 1) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { ...product, quantity }];
    });
  };

  const removeFromCart = (productId) =>
    setCart(prev => prev.filter(item => item.id !== productId));

  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) { removeFromCart(productId); return; }
    setCart(prev =>
      prev.map(item => item.id === productId ? { ...item, quantity } : item)
    );
  };

  const clearCart = () => setCart([]);

  // Derived values
  const total     = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart, total, itemCount }}>
      {children}
    </CartContext.Provider>
  );
};
