/**
 * FILE 5: src/services/productService.js — Product API Service Layer
 * ==================================================================
 * All Supabase database operations for the products table.
 * This service layer separates data fetching logic from UI components.
 *
 * Database Table: products
 * Columns: id (UUID), name, description, price, stock, category,
 *          image_url, is_active, created_at, updated_at
 *
 * Methods:
 *   getAll()           — Fetch all active products, ordered by name
 *   getById(id)        — Fetch single product by UUID
 *   getCategories()    — Get unique category list for filter pills
 *   getByCategory(cat) — Filter products by category
 *   search(term)       — Full-text search on product name
 *   create(data)       — Admin: insert new product
 *   update(id, data)   — Admin: update existing product
 *   delete(id)         — Admin: remove product
 */

import { supabase } from '../config/supabase';

export const productService = {
  async getAll() {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('name', { ascending: true });
    if (error) throw error;
    return data;
  },

  async getById(id) {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('id', id)
      .single();
    if (error) throw error;
    return data;
  },

  async getCategories() {
    const { data, error } = await supabase
      .from('products')
      .select('category')
      .not('category', 'is', null);
    if (error) throw error;
    return [...new Set(data.map(p => p.category).filter(Boolean))].sort();
  },

  async getByCategory(category) {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('category', category)
      .order('name');
    if (error) throw error;
    return data;
  },

  async search(term) {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .ilike('name', `%${term}%`);
    if (error) throw error;
    return data;
  },

  async create(product) {
    const { data, error } = await supabase
      .from('products')
      .insert([product])
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async update(id, product) {
    const { data, error } = await supabase
      .from('products')
      .update(product)
      .eq('id', id)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async delete(id) {
    const { error } = await supabase
      .from('products')
      .delete()
      .eq('id', id);
    if (error) throw error;
  },
};
