export type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};

export const PRODUCTS: Product[] = [
  // Lecture Stationery (cat-stationery)
  {
    id: 'prod-101',
    categoryId: 'cat-stationery',
    name: 'Spiral Ruled A4 Notebook (300 Pages)',
    price: 120,
    quantity: '1 Unit',
    image: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=400&q=80',
  },
  {
    id: 'prod-102',
    categoryId: 'cat-stationery',
    name: '0.5mm Smooth Gel Pen Value Pack',
    price: 85,
    quantity: 'Pack of 5',
    image: 'https://images.unsplash.com/photo-1585336261022-680e295ce3fe?w=400&q=80',
  },

  // Hostel Snacks (cat-snacks)
  {
    id: 'prod-201',
    categoryId: 'cat-snacks',
    name: 'Roasted Masala Makhana Crunch',
    price: 65,
    quantity: '80g Pouch',
    image: 'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=400&q=80',
  },
  {
    id: 'prod-202',
    categoryId: 'cat-snacks',
    name: 'Late-Night Instant Oats & Millet Cup',
    price: 45,
    quantity: '70g Cup',
    image: 'https://images.unsplash.com/photo-1517673132405-a56a62b18caf?w=400&q=80',
  },

  // Bottles & Flasks (cat-bottles)
  {
    id: 'prod-301',
    categoryId: 'cat-bottles',
    name: 'Insulated Stainless Steel Flask',
    price: 399,
    quantity: '750 ml',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&q=80',
  },
  {
    id: 'prod-302',
    categoryId: 'cat-bottles',
    name: 'BPA-Free Tritan Sipper Bottle',
    price: 220,
    quantity: '1 Litre',
    image: 'https://images.unsplash.com/photo-1523362628745-0c100150b504?w=400&q=80',
  },

  // Study & Desk Gear (cat-study-gear)
  {
    id: 'prod-401',
    categoryId: 'cat-study-gear',
    name: 'Rechargeable Clip-On LED Study Lamp',
    price: 349,
    quantity: '1 Lamp + USB Cable',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&q=80',
  },
  {
    id: 'prod-402',
    categoryId: 'cat-study-gear',
    name: 'Foldable Aluminum Laptop Stand',
    price: 499,
    quantity: '1 Stand',
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&q=80',
  },

  // Room Essentials (cat-room)
  {
    id: 'prod-501',
    categoryId: 'cat-room',
    name: '4-Socket Surge Protector Extension Strip',
    price: 450,
    quantity: '2m Cord',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80',
  },
  {
    id: 'prod-502',
    categoryId: 'cat-room',
    name: 'Heavy-Duty Adhesive Wall Hooks',
    price: 99,
    quantity: 'Set of 6',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=400&q=80',
  },

  // Lab & Exam Kit (cat-lab)
  {
    id: 'prod-601',
    categoryId: 'cat-lab',
    name: 'Scientific Engineering Calculator',
    price: 699,
    quantity: '1 Unit',
    image: 'https://images.unsplash.com/photo-1587145820266-a5951ee6f620?w=400&q=80',
  },
  {
    id: 'prod-602',
    categoryId: 'cat-lab',
    name: 'Transparent Exam Clipboard & Pouch Set',
    price: 140,
    quantity: '2-Piece Set',
    image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=400&q=80',
  },
];