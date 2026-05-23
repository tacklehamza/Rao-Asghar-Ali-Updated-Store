-- ============================================
-- SAMPLE PRODUCTS DATA
-- 30 General Store Products
-- ============================================

-- Clear existing sample data (optional)
-- DELETE FROM products WHERE category IN ('Groceries', 'Dairy', 'Beverages', 'Bakery', 'Snacks', 'Personal Care', 'Household', 'Frozen Foods');

-- Insert 30 sample products
INSERT INTO products (name, description, price, stock, category, image_url, is_active) VALUES

-- GROCERIES (10 products)
('Basmati Rice 5kg', 'Premium quality long-grain basmati rice, perfect for biryani and daily meals. Aged for superior aroma and taste.', 850.00, 100, 'Groceries', 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=800', true),

('Cooking Oil 1L', 'Pure vegetable cooking oil, refined and healthy. Ideal for frying, sautéing, and all cooking needs.', 450.00, 80, 'Groceries', 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=800', true),

('White Sugar 1kg', 'Pure white refined sugar, perfect for tea, coffee, and baking. Fine granulated texture.', 120.00, 150, 'Groceries', 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=800', true),

('All-Purpose Flour 5kg', 'Premium wheat flour for baking bread, cakes, and rotis. Finely milled for best results.', 650.00, 90, 'Groceries', 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=800', true),

('Iodized Salt 1kg', 'Pure iodized table salt, essential for daily cooking. Fortified with iodine for health.', 50.00, 300, 'Groceries', 'https://images.unsplash.com/photo-1607672632458-9eb56696346b?w=800', true),

('Red Lentils 1kg', 'Premium quality red lentils (masoor dal), rich in protein. Perfect for dal and soups.', 280.00, 120, 'Groceries', 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=800', true),

('Chickpeas 1kg', 'Whole chickpeas (chana), excellent source of protein. Great for curries and salads.', 220.00, 100, 'Groceries', 'https://images.unsplash.com/photo-1610440042657-612c34d95e9f?w=800', true),

('Pasta 500g', 'Italian-style pasta, perfect for quick meals. Cooks in 10 minutes.', 180.00, 150, 'Groceries', 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=800', true),

('Tomato Ketchup 500g', 'Rich and tangy tomato ketchup, perfect condiment for snacks and meals.', 150.00, 200, 'Groceries', 'https://images.unsplash.com/photo-1628191010210-a59de3e072f6?w=800', true),

('Honey 500g', 'Pure natural honey, rich in antioxidants. Perfect for tea, toast, and desserts.', 580.00, 60, 'Groceries', 'https://images.unsplash.com/photo-1587049352846-4a222e784210?w=800', true),

-- DAIRY (5 products)
('Fresh Milk 1L', 'Farm fresh full cream milk, pasteurized and homogenized. Rich in calcium and protein.', 180.00, 50, 'Dairy', 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=800', true),

('Farm Eggs (Dozen)', 'Fresh farm eggs, rich in protein and nutrients. Perfect for breakfast and baking.', 220.00, 120, 'Dairy', 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=800', true),

('Pure Butter 500g', 'Creamy dairy butter made from fresh cream. Perfect for cooking and baking.', 520.00, 45, 'Dairy', 'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=800', true),

('Cheddar Cheese 200g', 'Premium cheddar cheese, aged for rich flavor. Perfect for sandwiches and pizzas.', 380.00, 70, 'Dairy', 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=800', true),

('Plain Yogurt 500g', 'Fresh plain yogurt, probiotic-rich and healthy. Great for smoothies and cooking.', 150.00, 80, 'Dairy', 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=800', true),

-- BEVERAGES (5 products)
('Black Tea 500g', 'Premium black tea leaves, rich aroma and strong flavor. Perfect for morning tea.', 380.00, 60, 'Beverages', 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=800', true),

('Instant Coffee 200g', 'Premium instant coffee, rich and aromatic. Quick and easy to prepare.', 450.00, 90, 'Beverages', 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=800', true),

('Orange Juice 1L', 'Fresh orange juice, 100% natural with no added sugar. Rich in Vitamin C.', 280.00, 100, 'Beverages', 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=800', true),

('Mineral Water 1.5L', 'Pure mineral water, naturally filtered. Perfect for daily hydration.', 80.00, 300, 'Beverages', 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=800', true),

('Green Tea 100 Bags', 'Premium green tea bags, antioxidant-rich. Perfect for health-conscious consumers.', 320.00, 75, 'Beverages', 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=800', true),

-- BAKERY (4 products)
('White Bread', 'Fresh white bread, soft and fluffy. Perfect for sandwiches and toast.', 80.00, 200, 'Bakery', 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=800', true),

('Whole Wheat Bread', 'Healthy whole wheat bread, high in fiber. Great for a nutritious breakfast.', 95.00, 150, 'Bakery', 'https://images.unsplash.com/photo-1586444248902-2f64eddc13df?w=800', true),

('Dinner Rolls (6 pack)', 'Soft dinner rolls, perfect for burgers and sandwiches. Freshly baked daily.', 120.00, 100, 'Bakery', 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=800', true),

('Chocolate Cake', 'Delicious chocolate cake, moist and rich. Perfect for celebrations and desserts.', 850.00, 30, 'Bakery', 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800', true),

-- SNACKS (3 products)
('Potato Chips 200g', 'Crispy potato chips, lightly salted. Perfect snack for any time of day.', 150.00, 180, 'Snacks', 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=800', true),

('Chocolate Bar 100g', 'Premium milk chocolate bar, smooth and creamy. Perfect treat for chocolate lovers.', 180.00, 200, 'Snacks', 'https://images.unsplash.com/photo-1511381939415-e44015466834?w=800', true),

('Mixed Nuts 250g', 'Premium mixed nuts including almonds, cashews, and walnuts. Healthy and nutritious snack.', 480.00, 90, 'Snacks', 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=800', true),

-- PERSONAL CARE (2 products)
('Hand Soap 500ml', 'Antibacterial hand soap with moisturizers. Keeps hands clean and soft.', 220.00, 150, 'Personal Care', 'https://images.unsplash.com/photo-1585909695284-32d2985ac9c0?w=800', true),

('Shampoo 400ml', 'Nourishing shampoo for all hair types. Leaves hair soft, shiny, and healthy.', 380.00, 120, 'Personal Care', 'https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?w=800', true),

-- HOUSEHOLD (1 product)
('Dish Soap 500ml', 'Powerful dish soap that cuts through grease. Gentle on hands, tough on stains.', 180.00, 200, 'Household', 'https://images.unsplash.com/photo-1563453392212-326f5e854473?w=800', true);

-- ============================================
-- VERIFICATION QUERY
-- ============================================

-- Check inserted products
SELECT 
  category,
  COUNT(*) as product_count,
  SUM(stock) as total_stock
FROM products
GROUP BY category
ORDER BY category;

-- View all products
SELECT 
  name,
  category,
  price,
  stock,
  is_active
FROM products
ORDER BY category, name;
