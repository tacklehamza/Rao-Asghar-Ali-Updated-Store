/**
 * FILE 4: src/context/WishlistContext.jsx — Wishlist Feature (New Feature #1)
 * ============================================================================
 * Global wishlist state using React Context API.
 *
 * Features:
 *   - Toggle product in/out of wishlist with a single function
 *   - Check if a product is wishlisted (for heart icon state)
 *   - Persistent wishlist using localStorage
 *   - Item count for navbar badge
 *
 * Usage:
 *   const { wishlist, toggleWishlist, isWishlisted } = useWishlist();
 *
 * This is Feature #1 of the 5 new features added to the project.
 */

import { createContext, useContext, useState, useEffect } from 'react';

const WishlistContext = createContext();

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (!context) throw new Error('useWishlist must be used within WishlistProvider');
  return context;
};

export const WishlistProvider = ({ children }) => {
  const [wishlist, setWishlist] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('wishlist') || '[]');
    } catch { return []; }
  });

  useEffect(() => {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  // Toggle: add if not present, remove if already present
  const toggleWishlist = (product) => {
    setWishlist(prev =>
      prev.find(p => p.id === product.id)
        ? prev.filter(p => p.id !== product.id)
        : [...prev, product]
    );
  };

  const isWishlisted = (productId) => wishlist.some(p => p.id === productId);

  return (
    <WishlistContext.Provider value={{ wishlist, toggleWishlist, isWishlisted }}>
      {children}
    </WishlistContext.Provider>
  );
};
