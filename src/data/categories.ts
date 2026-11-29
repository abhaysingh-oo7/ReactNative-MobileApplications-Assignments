export type Category = {
  id: string;
  name: string;
  image: string;
};

export const CATEGORIES: Category[] = [
  {
    id: 'cat-stationery',
    name: 'Lecture Stationery',
    image: 'https://images.unsplash.com/photo-1517842645767-c639042777db?w=400&q=80',
  },
  {
    id: 'cat-snacks',
    name: 'Hostel Snacks',
    image: 'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=400&q=80',
  },
  {
    id: 'cat-bottles',
    name: 'Bottles & Flasks',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&q=80',
  },
  {
    id: 'cat-study-gear',
    name: 'Study & Desk Gear',
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&q=80',
  },
  {
    id: 'cat-room',
    name: 'Room Essentials',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=400&q=80',
  },
  {
    id: 'cat-lab',
    name: 'Lab & Exam Kit',
    image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=400&q=80',
  },
];