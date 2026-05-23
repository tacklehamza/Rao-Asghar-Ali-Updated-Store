/**
 * AdminProductsContext — manages the live product list for the admin panel.
 * Starts from mockProducts and supports add / update / delete in-memory.
 * In a real deployment this would sync with Supabase; the service calls are
 * still attempted and fall back silently so the UI always works.
 */
import { createContext, useContext, useState } from 'react';
import { mockProducts } from '../data/mockProducts';
import { productService } from '../services/productService';

const AdminProductsContext = createContext();

export const useAdminProducts = () => {
  const ctx = useContext(AdminProductsContext);
  if (!ctx) throw new Error('useAdminProducts must be used within AdminProductsProvider');
  return ctx;
};

export const AdminProductsProvider = ({ children }) => {
  const [products, setProducts] = useState([...mockProducts]);

  const addProduct = async (data) => {
    const newProduct = { ...data, id: Date.now(), is_active: data.is_active ?? true };
    setProducts(prev => [newProduct, ...prev]);
    try { await productService.create(data); } catch (_) {}
    return newProduct;
  };

  const updateProduct = async (id, data) => {
    setProducts(prev => prev.map(p => p.id === id ? { ...p, ...data } : p));
    try { await productService.update(id, data); } catch (_) {}
  };

  const deleteProduct = async (id) => {
    setProducts(prev => prev.filter(p => p.id !== id));
    try { await productService.delete(id); } catch (_) {}
  };

  const toggleActive = (id) => {
    setProducts(prev => prev.map(p => p.id === id ? { ...p, is_active: !p.is_active } : p));
  };

  return (
    <AdminProductsContext.Provider value={{ products, addProduct, updateProduct, deleteProduct, toggleActive }}>
      {children}
    </AdminProductsContext.Provider>
  );
};
