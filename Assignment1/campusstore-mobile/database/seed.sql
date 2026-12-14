INSERT INTO public.category (name, image)
VALUES
  ('Lecture Stationery', 'https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=800&q=80'),
  ('Hostel Snacks', 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?auto=format&fit=crop&w=800&q=80'),
  ('Bottles & Flasks', 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=800&q=80'),
  ('Study & Desk Gear', 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=800&q=80'),
  ('Room Essentials', 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=800&q=80'),
  ('Lab & Exam Kit', 'https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?auto=format&fit=crop&w=800&q=80')
ON CONFLICT (name) DO NOTHING;

INSERT INTO public.products (category_id, name, image, quantity, price, stock, is_available)
VALUES
  -- Lecture Stationery (3 items - odd count)
  ((SELECT id FROM public.category WHERE name = 'Lecture Stationery'), 'Spiral Ruled Notebook A4', 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&w=800&q=80', '200 Pages • Single', 65.00, 25, true),
  ((SELECT id FROM public.category WHERE name = 'Lecture Stationery'), 'Fine-Tip Gel Pen Pack', 'https://images.unsplash.com/photo-1585336261022-680e295ce3fe?auto=format&fit=crop&w=800&q=80', 'Pack of 5 • Blue/Black', 55.00, 40, true),
  ((SELECT id FROM public.category WHERE name = 'Lecture Stationery'), 'Sticky Notes & Index Tabs', 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&w=800&q=80', '400 Sheets • Neon', 45.00, 30, true),

  -- Hostel Snacks (3 items - odd count)
  ((SELECT id FROM public.category WHERE name = 'Hostel Snacks'), 'Roasted Masala Makhana', 'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?auto=format&fit=crop&w=800&q=80', '75 g Pouch', 70.00, 20, true),
  ((SELECT id FROM public.category WHERE name = 'Hostel Snacks'), 'Instant Cup Noodles', 'https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?auto=format&fit=crop&w=800&q=80', '70 g Cup • Masala', 50.00, 35, true),
  ((SELECT id FROM public.category WHERE name = 'Hostel Snacks'), 'Dark Chocolate Trail Mix', 'https://images.unsplash.com/photo-1548907040-4baa42d10919?auto=format&fit=crop&w=800&q=80', '150 g Pack', 120.00, 15, true),

  -- Bottles & Flasks (3 items - odd count)
  ((SELECT id FROM public.category WHERE name = 'Bottles & Flasks'), 'Insulated Steel Flask', 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=800&q=80', '750 ml • Matte Green', 349.00, 12, true),
  ((SELECT id FROM public.category WHERE name = 'Bottles & Flasks'), 'Tritan Sipper Bottle', 'https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&w=800&q=80', '1 Litre • Leakproof', 199.00, 18, true),
  ((SELECT id FROM public.category WHERE name = 'Bottles & Flasks'), 'Double-Wall Coffee Tumbler', 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=800&q=80', '350 ml • Lid Included', 249.00, 14, true),

  -- Study & Desk Gear (3 items - odd count)
  ((SELECT id FROM public.category WHERE name = 'Study & Desk Gear'), 'Foldable Aluminum Laptop Stand', 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=800&q=80', '1 Unit • Ventilated', 499.00, 10, true),
  ((SELECT id FROM public.category WHERE name = 'Study & Desk Gear'), 'Clip-On LED Reading Lamp', 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80', 'USB Rechargeable', 279.00, 16, true),
  ((SELECT id FROM public.category WHERE name = 'Study & Desk Gear'), 'Braided USB-C Fast Cable', 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=800&q=80', '1.5 m • 60W Nylon', 149.00, 22, true),

  -- Room Essentials (3 items - odd count)
  ((SELECT id FROM public.category WHERE name = 'Room Essentials'), '4-Socket Spike Guard Extension', 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=80', '2 m Cord • Surge Protected', 399.00, 11, true),
  ((SELECT id FROM public.category WHERE name = 'Room Essentials'), 'Microfiber Quick-Dry Towel', 'https://images.unsplash.com/photo-1616627561839-074385245ff6?auto=format&fit=crop&w=800&q=80', '70 x 140 cm • Navy', 220.00, 20, true),
  ((SELECT id FROM public.category WHERE name = 'Room Essentials'), 'Collapsible Desk Organizer Bin', 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=800&q=80', 'Medium • Fabric', 175.00, 15, true),

  -- Lab & Exam Kit (2 items)
  ((SELECT id FROM public.category WHERE name = 'Lab & Exam Kit'), 'Scientific Calculator FX-991', 'https://images.unsplash.com/photo-1587145820266-a5951ee6f620?auto=format&fit=crop&w=800&q=80', '417 Functions • Exam Approved', 899.00, 8, true),
  ((SELECT id FROM public.category WHERE name = 'Lab & Exam Kit'), 'Clear Exam Clipboard & Pouch', 'https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?auto=format&fit=crop&w=800&q=80', 'A4 Transparent Set', 85.00, 28, true);