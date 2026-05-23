/**
 * AdminOrdersContext — manages orders for the admin panel.
 * Seeds with realistic demo orders so the UI is never empty.
 */
import { createContext, useContext, useState } from 'react';

const DEMO_ORDERS = [
  { id: 'ORD-001', customer_name: 'Ahmed Khan',    phone: '0300-1234567', address: 'House 12, Gulberg III, Lahore', city: 'Lahore', total_amount: 1850, status: 'delivered',  created_at: new Date(Date.now() - 86400000 * 2).toISOString() },
  { id: 'ORD-002', customer_name: 'Sara Malik',    phone: '0321-9876543', address: 'Flat 5, DHA Phase 4, Lahore',   city: 'Lahore', total_amount: 3200, status: 'processing', created_at: new Date(Date.now() - 86400000 * 1).toISOString() },
  { id: 'ORD-003', customer_name: 'Usman Ali',     phone: '0333-5551234', address: 'Street 7, Model Town, Lahore', city: 'Lahore', total_amount: 650,  status: 'pending',    created_at: new Date(Date.now() - 3600000 * 5).toISOString() },
  { id: 'ORD-004', customer_name: 'Fatima Noor',   phone: '0345-7778888', address: 'Block B, Johar Town, Lahore',  city: 'Lahore', total_amount: 2100, status: 'delivered',  created_at: new Date(Date.now() - 86400000 * 4).toISOString() },
  { id: 'ORD-005', customer_name: 'Bilal Hussain', phone: '0311-2223333', address: 'Sector G, Bahria Town, Lahore',city: 'Lahore', total_amount: 980,  status: 'cancelled',  created_at: new Date(Date.now() - 86400000 * 3).toISOString() },
  { id: 'ORD-006', customer_name: 'Ayesha Raza',   phone: '0301-4445555', address: 'House 88, Wapda Town, Lahore', city: 'Lahore', total_amount: 4500, status: 'pending',    created_at: new Date(Date.now() - 1800000).toISOString() },
];

const AdminOrdersContext = createContext();

export const useAdminOrders = () => {
  const ctx = useContext(AdminOrdersContext);
  if (!ctx) throw new Error('useAdminOrders must be used within AdminOrdersProvider');
  return ctx;
};

export const AdminOrdersProvider = ({ children }) => {
  const [orders, setOrders] = useState(DEMO_ORDERS);

  const updateStatus = (id, status) => {
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o));
  };

  const deleteOrder = (id) => {
    setOrders(prev => prev.filter(o => o.id !== id));
  };

  return (
    <AdminOrdersContext.Provider value={{ orders, updateStatus, deleteOrder }}>
      {children}
    </AdminOrdersContext.Provider>
  );
};
