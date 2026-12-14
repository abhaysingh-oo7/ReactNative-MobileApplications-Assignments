-- Assignment 7: Stock-Listing & Verification Queries

-- 1a. List all categories
SELECT id, name, image, created_at
FROM public.category
ORDER BY id ASC;

-- 1b. List all products
SELECT id, category_id, name, quantity, price, stock, is_available
FROM public.products
ORDER BY id ASC;

-- 2. List products belonging to one selected category (e.g., Lecture Stationery)
SELECT p.id, p.name, p.quantity, p.price, p.stock
FROM public.products p
JOIN public.category c ON p.category_id = c.id
WHERE c.name = 'Lecture Stationery'
ORDER BY p.id ASC;

-- 3. Find products by a case-insensitive partial name (ILIKE)
SELECT id, name, quantity, price
FROM public.products
WHERE name ILIKE '%notebook%'
ORDER BY name ASC;

-- 4. List products priced below ₹100 and sort by ascending price
SELECT id, name, quantity, price
FROM public.products
WHERE price < 100
ORDER BY price ASC;

-- 5. Join products to category names
SELECT
  p.id AS product_id,
  p.name AS product_name,
  c.name AS category_name,
  p.quantity,
  p.price
FROM public.products p
JOIN public.category c ON p.category_id = c.id
ORDER BY c.name ASC, p.price ASC;

-- 6. Count products per category, including categories without products (LEFT JOIN + GROUP BY)
SELECT
  c.id,
  c.name AS category_name,
  COUNT(p.id) AS product_count
FROM public.category c
LEFT JOIN public.products p ON p.category_id = c.id
GROUP BY c.id, c.name
ORDER BY c.id ASC;

-- 7. Targeted UPDATE of one product's image URL and verification SELECT
UPDATE public.products
SET image = 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80'
WHERE name = 'Spiral Ruled Notebook A4';

SELECT id, name, image, price
FROM public.products
WHERE name = 'Spiral Ruled Notebook A4';