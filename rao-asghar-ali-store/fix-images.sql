-- Fix product images with reliable URLs
-- Run this in Supabase SQL Editor

UPDATE products SET image_url = 'https://placehold.co/400x400/f3f4f6/374151?text=Basmati+Rice' WHERE name LIKE '%Basmati Rice%';
UPDATE products SET image_url = 'https://placehold.co/400x400/fef3c7/92400e?text=Cooking+Oil' WHERE name LIKE '%Cooking Oil%';
UPDATE products SET image_url = 'https://placehold.co/400x400/f0fdf4/166534?text=Sugar' WHERE name LIKE '%Sugar%';
UPDATE products SET image_url = 'https://placehold.co/400x400/fef9c3/713f12?text=Flour' WHERE name LIKE '%Flour%';
UPDATE products SET image_url = 'https://placehold.co/400x400/f8fafc/475569?text=Salt' WHERE name LIKE '%Salt%';
UPDATE products SET image_url = 'https://placehold.co/400x400/fef2f2/991b1b?text=Red+Lentils' WHERE name LIKE '%Lentils%';
UPDATE products SET image_url = 'https://placehold.co/400x400/fef3c7/78350f?text=Chickpeas' WHERE name LIKE '%Chickpeas%';
UPDATE products SET image_url = 'https://placehold.co/400x400/fff7ed/9a3412?text=Pasta' WHERE name LIKE '%Pasta%';
UPDATE products SET image_url = 'https://placehold.co/400x400/fef2f2/b91c1c?text=Ketchup' WHERE name LIKE '%Ketchup%';
UPDATE products SET image_url = 'https://placehold.co/400x400/fef9c3/a16207?text=Honey' WHERE name LIKE '%Honey%';
UPDATE products SET image_url = 'https://placehold.co/400x400/eff6ff/1e40af?text=Milk' WHERE name LIKE '%Milk%';
UPDATE products SET image_url = 'https://placehold.co/400x400/fefce8/854d0e?text=Eggs' WHERE name LIKE '%Eggs%';
UPDATE products SET image_url = 'https://placehold.co/400x400/fef9c3/a16207?text=Butter' WHERE name LIKE '%Butter%';
UPDATE products SET image_url = 'https://placehold.co/400x400/fef9c3/92400e?text=Cheese' WHERE name LIKE '%Cheese%';
UPDATE products SET image_url = 'https://placehold.co/400x400/f0fdf4/166534?text=Yogurt' WHERE name LIKE '%Yogurt%';
UPDATE products SET image_url = 'https://placehold.co/400x400/eff6ff/1e40af?text=Water' WHERE name LIKE '%Water%';
UPDATE products SET image_url = 'https://placehold.co/400x400/fef2f2/b91c1c?text=Juice' WHERE name LIKE '%Juice%';
UPDATE products SET image_url = 'https://placehold.co/400x400/1c1917/fafaf9?text=Tea' WHERE name LIKE '%Tea%';
UPDATE products SET image_url = 'https://placehold.co/400x400/1c1917/fafaf9?text=Coffee' WHERE name LIKE '%Coffee%';
UPDATE products SET image_url = 'https://placehold.co/400x400/fef2f2/b91c1c?text=Soft+Drink' WHERE name LIKE '%Cola%' OR name LIKE '%Drink%';
UPDATE products SET image_url = 'https://placehold.co/400x400/fef9c3/a16207?text=Bread' WHERE name LIKE '%Bread%';
UPDATE products SET image_url = 'https://placehold.co/400x400/fef3c7/92400e?text=Biscuits' WHERE name LIKE '%Biscuit%' OR name LIKE '%Cookie%';
UPDATE products SET image_url = 'https://placehold.co/400x400/fef9c3/a16207?text=Cake' WHERE name LIKE '%Cake%';
UPDATE products SET image_url = 'https://placehold.co/400x400/fef3c7/92400e?text=Chips' WHERE name LIKE '%Chips%' OR name LIKE '%Crisps%';
UPDATE products SET image_url = 'https://placehold.co/400x400/fef9c3/a16207?text=Chocolate' WHERE name LIKE '%Chocolate%';
UPDATE products SET image_url = 'https://placehold.co/400x400/f0fdf4/166534?text=Shampoo' WHERE name LIKE '%Shampoo%';
UPDATE products SET image_url = 'https://placehold.co/400x400/eff6ff/1e40af?text=Soap' WHERE name LIKE '%Soap%';
UPDATE products SET image_url = 'https://placehold.co/400x400/f0fdf4/166534?text=Toothpaste' WHERE name LIKE '%Toothpaste%' OR name LIKE '%Tooth%';
UPDATE products SET image_url = 'https://placehold.co/400x400/eff6ff/1e40af?text=Detergent' WHERE name LIKE '%Detergent%' OR name LIKE '%Washing%';
UPDATE products SET image_url = 'https://placehold.co/400x400/f0fdf4/166534?text=Frozen+Food' WHERE name LIKE '%Frozen%';
