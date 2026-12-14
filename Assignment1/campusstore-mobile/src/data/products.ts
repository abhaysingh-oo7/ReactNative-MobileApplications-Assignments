export type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};

export const PRODUCTS: Product[] = [
  // Lecture Stationery (categoryId: '2')
  {
    id: '2',
    categoryId: '2',
    name: 'Spiral Ruled Notebook A4',
    price: 65,
    quantity: '200 Pages • Single',
    image:
      'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: '3',
    categoryId: '2',
    name: 'Fine-Tip Gel Pen Pack',
    price: 55,
    quantity: 'Pack of 5 • Blue/Black',
    image:
      'https://images.unsplash.com/photo-1585336261022-680e295ce3fe?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: '4',
    categoryId: '2',
    name: 'Sticky Notes & Index Tabs',
    price: 45,
    quantity: '400 Sheets • Neon',
    image:
      'https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&w=800&q=80',
  },

  // Hostel Snacks (categoryId: '4')
  {
    id: '5',
    categoryId: '4',
    name: 'Roasted Masala Makhana',
    price: 70,
    quantity: '75 g Pouch',
    image:
      'https://images.unsplash.com/photo-1621939514649-280e2ee25f60?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: '6',
    categoryId: '4',
    name: 'Instant Cup Noodles',
    price: 50,
    quantity: '70 g Cup • Masala',
    image:
      'https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: '7',
    categoryId: '4',
    name: 'Dark Chocolate Trail Mix',
    price: 120,
    quantity: '150 g Pack',
    image:
      'https://images.unsplash.com/photo-1548907040-4baa42d10919?auto=format&fit=crop&w=800&q=80',
  },

  // Bottles & Flasks (categoryId: '5')
  {
    id: '8',
    categoryId: '5',
    name: 'Insulated Steel Flask',
    price: 349,
    quantity: '750 ml • Matte Green',
    image:
      'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: '9',
    categoryId: '5',
    name: 'Tritan Sipper Bottle',
    price: 199,
    quantity: '1 Litre • Leakproof',
    image:
      'https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: '10',
    categoryId: '5',
    name: 'Double-Wall Coffee Tumbler',
    price: 249,
    quantity: '350 ml • Lid Included',
    image:
      'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=800&q=80',
  },

  // Study & Desk Gear (categoryId: '6')
  {
    id: '11',
    categoryId: '6',
    name: 'Foldable Aluminum Laptop Stand',
    price: 499,
    quantity: '1 Unit • Ventilated',
    image:
      'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: '12',
    categoryId: '6',
    name: 'Clip-On LED Reading Lamp',
    price: 279,
    quantity: 'USB Rechargeable',
    image:
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: '13',
    categoryId: '6',
    name: 'Braided USB-C Fast Cable',
    price: 149,
    quantity: '1.5 m • 60W Nylon',
    image:
      'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=800&q=80',
  },

  // Room Essentials (categoryId: '7')
  {
    id: '14',
    categoryId: '7',
    name: '4-Socket Spike Guard Extension',
    price: 399,
    quantity: '2 m Cord • Surge Protected',
    image:
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: '15',
    categoryId: '7',
    name: 'Microfiber Quick-Dry Towel',
    price: 220,
    quantity: '70 x 140 cm • Navy',
    image:
      'https://images.unsplash.com/photo-1616627561839-074385245ff6?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: '16',
    categoryId: '7',
    name: 'Collapsible Desk Organizer Bin',
    price: 175,
    quantity: 'Medium • Fabric',
    image:
      'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=800&q=80',
  },

  // Lab & Exam Kit (categoryId: '8')
  {
    id: '17',
    categoryId: '8',
    name: 'Scientific Calculator FX-991',
    price: 899,
    quantity: '417 Functions • Exam Approved',
    image:
      'https://images.unsplash.com/photo-1587145820266-a5951ee6f620?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: '18',
    categoryId: '8',
    name: 'Clear Exam Clipboard & Pouch',
    price: 85,
    quantity: 'A4 Transparent Set',
    image:
      'https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?auto=format&fit=crop&w=800&q=80',
  },
];