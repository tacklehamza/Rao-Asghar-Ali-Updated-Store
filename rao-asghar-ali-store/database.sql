-- ============================================
-- ECOMMERCE DATABASE SCHEMA
-- Rao Asghar Ali General Store
-- ============================================

-- ============================================
-- TABLE: products
-- Description: Stores all product information
-- ============================================
CREATE TABLE products (
  -- Primary Key
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  
  -- Product Information
  name VARCHAR(255) NOT NULL,
  description TEXT,
  price DECIMAL(10, 2) NOT NULL CHECK (price >= 0),
  stock INTEGER DEFAULT 0 CHECK (stock >= 0),
  category VARCHAR(100),
  image_url TEXT,
  
  -- Product Status
  is_active BOOLEAN DEFAULT true,
  
  -- Metadata
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Index for faster product queries
CREATE INDEX idx_products_category ON products(category);
CREATE INDEX idx_products_active ON products(is_active);

-- ============================================
-- TABLE: orders
-- Description: Stores customer orders
-- ============================================
CREATE TABLE orders (
  -- Primary Key
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  
  -- Foreign Keys
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  
  -- Customer Information
  customer_name VARCHAR(255) NOT NULL,
  customer_email VARCHAR(255) NOT NULL,
  customer_phone VARCHAR(50) NOT NULL,
  shipping_address TEXT NOT NULL,
  
  -- Order Details
  total_amount DECIMAL(10, 2) NOT NULL CHECK (total_amount >= 0),
  status VARCHAR(50) DEFAULT 'pending' CHECK (status IN ('pending', 'processing', 'shipped', 'delivered', 'cancelled')),
  payment_method VARCHAR(50) DEFAULT 'cash_on_delivery',
  payment_status VARCHAR(50) DEFAULT 'unpaid' CHECK (payment_status IN ('unpaid', 'paid', 'refunded')),
  
  -- Additional Information
  notes TEXT,
  tracking_number VARCHAR(100),
  
  -- Metadata
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes for faster order queries
CREATE INDEX idx_orders_user_id ON orders(user_id);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_orders_created_at ON orders(created_at DESC);

-- ============================================
-- TABLE: order_items
-- Description: Stores individual items in each order
-- ============================================
CREATE TABLE order_items (
  -- Primary Key
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  
  -- Foreign Keys
  order_id UUID NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id) ON DELETE SET NULL,
  
  -- Item Details
  product_name VARCHAR(255) NOT NULL, -- Store name in case product is deleted
  quantity INTEGER NOT NULL CHECK (quantity > 0),
  price DECIMAL(10, 2) NOT NULL CHECK (price >= 0),
  subtotal DECIMAL(10, 2) GENERATED ALWAYS AS (quantity * price) STORED,
  
  -- Metadata
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes for faster order item queries
CREATE INDEX idx_order_items_order_id ON order_items(order_id);
CREATE INDEX idx_order_items_product_id ON order_items(product_id);

-- ============================================
-- TABLE: admin_users
-- Description: Stores admin user roles and permissions
-- ============================================
CREATE TABLE admin_users (
  -- Primary Key
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  
  -- Foreign Key to Supabase Auth
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE UNIQUE,
  
  -- Admin Information
  role VARCHAR(50) DEFAULT 'admin' CHECK (role IN ('super_admin', 'admin', 'moderator')),
  permissions JSONB DEFAULT '{"manage_products": true, "manage_orders": true, "manage_users": false}'::jsonb,
  
  -- Status
  is_active BOOLEAN DEFAULT true,
  
  -- Metadata
  created_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Index for faster admin lookups
CREATE INDEX idx_admin_users_user_id ON admin_users(user_id);
CREATE INDEX idx_admin_users_role ON admin_users(role);


-- ============================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ============================================

-- Enable RLS on all tables
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;

-- ============================================
-- PRODUCTS POLICIES
-- ============================================

-- Public can view active products
CREATE POLICY "Public can view active products" ON products
  FOR SELECT USING (is_active = true);

-- Admins can view all products
CREATE POLICY "Admins can view all products" ON products
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM admin_users 
      WHERE user_id = auth.uid() AND is_active = true
    )
  );

-- Admins can insert products
CREATE POLICY "Admins can insert products" ON products
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM admin_users 
      WHERE user_id = auth.uid() 
      AND is_active = true
      AND (permissions->>'manage_products')::boolean = true
    )
  );

-- Admins can update products
CREATE POLICY "Admins can update products" ON products
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM admin_users 
      WHERE user_id = auth.uid() 
      AND is_active = true
      AND (permissions->>'manage_products')::boolean = true
    )
  );

-- Admins can delete products
CREATE POLICY "Admins can delete products" ON products
  FOR DELETE USING (
    EXISTS (
      SELECT 1 FROM admin_users 
      WHERE user_id = auth.uid() 
      AND is_active = true
      AND (permissions->>'manage_products')::boolean = true
    )
  );

-- ============================================
-- ORDERS POLICIES
-- ============================================

-- Users can view their own orders
CREATE POLICY "Users can view their own orders" ON orders
  FOR SELECT USING (
    auth.uid() = user_id 
    OR EXISTS (
      SELECT 1 FROM admin_users 
      WHERE user_id = auth.uid() AND is_active = true
    )
  );

-- Anyone can create orders (for guest checkout)
CREATE POLICY "Anyone can create orders" ON orders
  FOR INSERT WITH CHECK (true);

-- Admins can update orders
CREATE POLICY "Admins can update orders" ON orders
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM admin_users 
      WHERE user_id = auth.uid() 
      AND is_active = true
      AND (permissions->>'manage_orders')::boolean = true
    )
  );

-- Admins can delete orders
CREATE POLICY "Admins can delete orders" ON orders
  FOR DELETE USING (
    EXISTS (
      SELECT 1 FROM admin_users 
      WHERE user_id = auth.uid() 
      AND is_active = true
      AND role = 'super_admin'
    )
  );

-- ============================================
-- ORDER ITEMS POLICIES
-- ============================================

-- Users can view items from their orders
CREATE POLICY "Users can view their order items" ON order_items
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM orders 
      WHERE orders.id = order_items.order_id 
      AND (orders.user_id = auth.uid() OR auth.uid() IS NULL)
    )
    OR EXISTS (
      SELECT 1 FROM admin_users 
      WHERE user_id = auth.uid() AND is_active = true
    )
  );

-- Anyone can create order items (during checkout)
CREATE POLICY "Anyone can create order items" ON order_items
  FOR INSERT WITH CHECK (true);

-- Admins can update order items
CREATE POLICY "Admins can update order items" ON order_items
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM admin_users 
      WHERE user_id = auth.uid() 
      AND is_active = true
      AND (permissions->>'manage_orders')::boolean = true
    )
  );

-- ============================================
-- ADMIN USERS POLICIES
-- ============================================

-- Admins can view all admin users
CREATE POLICY "Admins can view admin users" ON admin_users
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM admin_users au
      WHERE au.user_id = auth.uid() AND au.is_active = true
    )
  );

-- Only super admins can create admin users
CREATE POLICY "Super admins can create admin users" ON admin_users
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM admin_users 
      WHERE user_id = auth.uid() 
      AND is_active = true
      AND role = 'super_admin'
    )
  );

-- Super admins can update admin users
CREATE POLICY "Super admins can update admin users" ON admin_users
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM admin_users 
      WHERE user_id = auth.uid() 
      AND is_active = true
      AND role = 'super_admin'
    )
  );

-- Super admins can delete admin users
CREATE POLICY "Super admins can delete admin users" ON admin_users
  FOR DELETE USING (
    EXISTS (
      SELECT 1 FROM admin_users 
      WHERE user_id = auth.uid() 
      AND is_active = true
      AND role = 'super_admin'
    )
  );

-- ============================================
-- FUNCTIONS AND TRIGGERS
-- ============================================

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger for products table
CREATE TRIGGER update_products_updated_at
  BEFORE UPDATE ON products
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Trigger for orders table
CREATE TRIGGER update_orders_updated_at
  BEFORE UPDATE ON orders
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Trigger for admin_users table
CREATE TRIGGER update_admin_users_updated_at
  BEFORE UPDATE ON admin_users
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Function to check stock before order
CREATE OR REPLACE FUNCTION check_product_stock()
RETURNS TRIGGER AS $$
BEGIN
  IF (SELECT stock FROM products WHERE id = NEW.product_id) < NEW.quantity THEN
    RAISE EXCEPTION 'Insufficient stock for product';
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger to check stock before inserting order item
CREATE TRIGGER check_stock_before_order
  BEFORE INSERT ON order_items
  FOR EACH ROW
  EXECUTE FUNCTION check_product_stock();

-- Function to update product stock after order
CREATE OR REPLACE FUNCTION update_product_stock()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE products 
  SET stock = stock - NEW.quantity 
  WHERE id = NEW.product_id;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger to update stock after order item is created
CREATE TRIGGER update_stock_after_order
  AFTER INSERT ON order_items
  FOR EACH ROW
  EXECUTE FUNCTION update_product_stock();

-- ============================================
-- VIEWS
-- ============================================

-- View for order summary with items
CREATE OR REPLACE VIEW order_summary AS
SELECT 
  o.id AS order_id,
  o.customer_name,
  o.customer_email,
  o.customer_phone,
  o.total_amount,
  o.status,
  o.payment_status,
  o.created_at,
  COUNT(oi.id) AS total_items,
  SUM(oi.quantity) AS total_quantity
FROM orders o
LEFT JOIN order_items oi ON o.id = oi.order_id
GROUP BY o.id;

-- View for product inventory status
CREATE OR REPLACE VIEW product_inventory AS
SELECT 
  id,
  name,
  category,
  price,
  stock,
  CASE 
    WHEN stock = 0 THEN 'Out of Stock'
    WHEN stock < 10 THEN 'Low Stock'
    ELSE 'In Stock'
  END AS stock_status,
  is_active
FROM products;

-- ============================================
-- SAMPLE DATA
-- ============================================

-- Insert sample products
INSERT INTO products (name, description, price, stock, category, image_url, is_active) VALUES
('Rice 5kg', 'Premium quality basmati rice - perfect for daily meals', 850.00, 100, 'Groceries', 'https://images.unsplash.com/photo-1586201375761-83865001e31c', true),
('Cooking Oil 1L', 'Pure vegetable cooking oil - healthy and refined', 450.00, 80, 'Groceries', 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5', true),
('Sugar 1kg', 'White refined sugar - pure and sweet', 120.00, 150, 'Groceries', 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e', true),
('Tea 500g', 'Premium black tea leaves - rich aroma and flavor', 380.00, 60, 'Beverages', 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9', true),
('Flour 5kg', 'All-purpose wheat flour - ideal for baking and cooking', 650.00, 90, 'Groceries', 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b', true),
('Milk 1L', 'Fresh full cream milk - nutritious and delicious', 180.00, 50, 'Dairy', 'https://images.unsplash.com/photo-1550583724-b2692b85b150', true),
('Eggs (Dozen)', 'Farm fresh eggs - protein rich', 220.00, 120, 'Dairy', 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f', true),
('Bread', 'Fresh white bread - soft and fluffy', 80.00, 200, 'Bakery', 'https://images.unsplash.com/photo-1509440159596-0249088772ff', true),
('Butter 500g', 'Pure dairy butter - creamy and rich', 520.00, 45, 'Dairy', 'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d', true),
('Salt 1kg', 'Iodized table salt - essential mineral', 50.00, 300, 'Groceries', 'https://images.unsplash.com/photo-1607672632458-9eb56696346b', true);

-- ============================================
-- HELPER FUNCTIONS FOR ADMIN
-- ============================================

-- Function to create admin user
CREATE OR REPLACE FUNCTION create_admin_user(
  p_user_id UUID,
  p_role VARCHAR DEFAULT 'admin'
)
RETURNS UUID AS $$
DECLARE
  v_admin_id UUID;
BEGIN
  INSERT INTO admin_users (user_id, role)
  VALUES (p_user_id, p_role)
  RETURNING id INTO v_admin_id;
  
  RETURN v_admin_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function to check if user is admin
CREATE OR REPLACE FUNCTION is_admin(p_user_id UUID)
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM admin_users 
    WHERE user_id = p_user_id AND is_active = true
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ============================================
-- COMMENTS FOR DOCUMENTATION
-- ============================================

COMMENT ON TABLE products IS 'Stores all product information for the ecommerce store';
COMMENT ON TABLE orders IS 'Stores customer orders with shipping and payment details';
COMMENT ON TABLE order_items IS 'Stores individual line items for each order';
COMMENT ON TABLE admin_users IS 'Stores admin user roles and permissions';

COMMENT ON COLUMN products.is_active IS 'Soft delete flag - inactive products are hidden from public';
COMMENT ON COLUMN orders.status IS 'Order status: pending, processing, shipped, delivered, cancelled';
COMMENT ON COLUMN orders.payment_status IS 'Payment status: unpaid, paid, refunded';
COMMENT ON COLUMN admin_users.permissions IS 'JSON object containing permission flags';

-- ============================================
-- COMPLETION MESSAGE
-- ============================================

DO $$
BEGIN
  RAISE NOTICE '✅ Database schema created successfully!';
  RAISE NOTICE '✅ Tables: products, orders, order_items, admin_users';
  RAISE NOTICE '✅ RLS policies enabled';
  RAISE NOTICE '✅ Triggers and functions created';
  RAISE NOTICE '✅ Sample data inserted';
  RAISE NOTICE '';
  RAISE NOTICE '📝 Next steps:';
  RAISE NOTICE '1. Create an admin user in Supabase Auth';
  RAISE NOTICE '2. Run: SELECT create_admin_user(''user-uuid-here'', ''super_admin'');';
  RAISE NOTICE '3. Test your application';
END $$;
