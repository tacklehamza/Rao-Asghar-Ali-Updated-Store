-- Run this in Supabase SQL Editor
-- This completely fixes product access

-- Step 1: Disable RLS on products table completely
ALTER TABLE products DISABLE ROW LEVEL SECURITY;

-- Step 2: Disable RLS on orders table
ALTER TABLE orders DISABLE ROW LEVEL SECURITY;

-- Step 3: Disable RLS on order_items table  
ALTER TABLE order_items DISABLE ROW LEVEL SECURITY;

-- Step 4: Verify products exist
SELECT id, name, category, price FROM products LIMIT 5;
