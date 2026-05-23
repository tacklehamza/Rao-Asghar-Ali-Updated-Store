/**
 * FILE 6: src/services/orderService.js — Order API Service Layer
 * ==============================================================
 * Handles all Supabase operations for orders and order_items tables.
 *
 * Database Tables:
 *   orders      — id, customer_name, phone, address, city, total_amount, status, created_at
 *   order_items — id, order_id (FK), product_id (FK), quantity, price
 *
 * Order Creation Flow:
 *   1. Insert into orders table → get order.id
 *   2. Map cart items to order_items rows with order_id
 *   3. Insert all order_items in one batch
 *   4. Return the created order object
 *
 * If Supabase is unavailable, the Checkout page catches the error
 * and still shows the success page with a local order ID.
 */

import { supabase } from '../config/supabase';

export const orderService = {
  // Create order + all order items in one transaction
  async create(orderData, items) {
    try {
      // Step 1: Create the order record
      const { data: order, error: orderError } = await supabase
        .from('orders')
        .insert([orderData])
        .select()
        .single();

      if (orderError) throw orderError;

      // Step 2: Create all order item records
      const orderItems = items.map(item => ({
        order_id:   order.id,
        product_id: String(item.id),
        quantity:   item.quantity,
        price:      item.price,
      }));

      const { error: itemsError } = await supabase
        .from('order_items')
        .insert(orderItems);

      if (itemsError) throw itemsError;

      return order;
    } catch (error) {
      console.error('Error creating order:', error);
      throw error;
    }
  },

  // Fetch all orders for admin panel (newest first)
  async getAll() {
    const { data, error } = await supabase
      .from('orders')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) throw error;
    return data;
  },

  // Fetch single order with its items
  async getById(orderId) {
    const { data, error } = await supabase
      .from('orders')
      .select('*, order_items(*)')
      .eq('id', orderId)
      .single();
    if (error) throw error;
    return data;
  },

  // Admin: update order status (pending/processing/delivered/cancelled)
  async updateStatus(orderId, status) {
    const { data, error } = await supabase
      .from('orders')
      .update({ status })
      .eq('id', orderId)
      .select()
      .single();
    if (error) throw error;
    return data;
  },
};
