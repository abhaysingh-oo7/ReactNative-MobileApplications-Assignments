# CampusStore Mobile

A React Native and Expo Router mobile app for browsing campus essentials. The catalogue is stored in PostgreSQL on Supabase and read by the app through the Supabase JavaScript client.

---

## Tech Stack

- **Mobile:** React Native, Expo SDK, Expo Router, TypeScript
- **Backend and database:** Supabase, PostgreSQL, PostgREST, Row-Level Security (RLS)
- **Client SDK:** `@supabase/supabase-js`

---

## Project Structure

```text
campusstore-mobile/
├── database/
│   ├── schema.sql                 # Relational schema and constraints (A6)
│   ├── seed.sql                   # Category and product seed data (A7)
│   ├── queries.sql                # Catalogue and verification queries (A7)
│   └── permissions.sql            # Read grants and RLS policies (A8)
├── screenshots/
│   └── a_8/                       # Assignment 8 Supabase REST API evidence
├── src/
│   ├── app/
│   │   ├── (tabs)/
│   │   │   ├── index.tsx          # Live Home screen categories (A9)
│   │   │   └── two.tsx            # Live CampusStore Info tab (A10)
│   │   └── category/
│   │       └── [id].tsx           # Live category and product catalogue (A10)
│   ├── components/
│   │   ├── CategoryCard.tsx       # Category card with image fallback
│   │   └── ProductCard.tsx        # Product card with Add callback
│   └── types/
│       ├── category.ts            # Shared Category type
│       └── product.ts             # Shared Product type
├── utils/
│   └── supabase.ts                # Supabase client and config validation (A9)
├── .env.example                   # Supabase environment variable template
└── README_A6-A10.md
```

---

## Environment Setup & Running Locally

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Configure Supabase:**

   Copy `.env.example` to `.env` and set your Supabase project URL and **publishable/anon key**:

   ```dotenv
   EXPO_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
   EXPO_PUBLIC_SUPABASE_KEY=your-supabase-publishable-key
   ```

   Do not put a Supabase service-role key in the mobile app. The `EXPO_PUBLIC_` values are included in the client bundle; access is controlled by the database grants and RLS policies.

3. **Start Expo:**

   ```bash
   npx expo start -c
   ```

   If your Wi-Fi blocks connections between your computer and Android device, use a mobile hotspot or start Expo with `npx expo start --tunnel -c`.

---

## Milestone Progression (Assignments 6–10)

### Assignment 6 — Relational Database Schema (`database/schema.sql`)

- Created `public.category` and `public.products` tables with identity primary keys and required fields.
- Added a non-negative price constraint, non-negative stock constraint, and the `is_available` flag.
- Linked products to categories with a foreign key using `ON DELETE RESTRICT` to prevent deleting categories that still have products.
- Enabled RLS on both catalogue tables.

### Assignment 7 — Seed Data & Catalogue Queries (`database/seed.sql`, `database/queries.sql`)

- Added six campus categories: Lecture Stationery, Hostel Snacks, Bottles & Flasks, Study & Desk Gear, Room Essentials, and Lab & Exam Kit.
- Seeded 17 products with category relationships, images, quantities, prices, stock, and availability.
- Added SQL examples for listing and joining catalogue rows, searching by product name, filtering and ordering by price, and counting products per category.

### Assignment 8 — Read-Only Access & Row-Level Security (`database/permissions.sql`)

- Granted schema usage and `SELECT` access to the `anon` and `authenticated` roles; explicitly revoked `INSERT`, `UPDATE`, `DELETE`, and `TRUNCATE` privileges on the catalogue tables.
- Enabled RLS and added a category read policy plus a product read policy limited to rows where `is_available = true`.
- Captured REST API checks showing successful `GET` requests for categories and products, including a category filter and a price/order filter.
- Captured a `PATCH` attempt rejected with `401 Unauthorized` and PostgreSQL permission error code `42501`.

#### Assignment 8 screenshots

**Category GET — `200 OK`:**

![Supabase REST API category GET response](screenshots/a_8/a8_category.png)

**Product GET — `200 OK`:**

![Supabase REST API products GET response](screenshots/a_8/a8_products.png)

**Products filtered by category ID — `200 OK`:**

![Supabase REST API category ID filter response](screenshots/a_8/a8_categoryid2.png)

**Products filtered by price and ordered ascending — `200 OK`:**

![Supabase REST API price and order filter response](screenshots/a_8/a8_price-orderfilter.png)

**Write request blocked — `401 Unauthorized`, code `42501`:**

![Supabase REST API PATCH request denied by database permissions](screenshots/a_8/patchRequest.png)

### Assignment 9 — Supabase SDK Integration & Live Home Categories

- Initialized the Supabase client in `utils/supabase.ts` using `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_KEY`. Missing configuration is exposed as an error state rather than causing the app to crash.
- Defined the shared `Category` type in `src/types/category.ts`.
- Updated the Home screen to fetch categories from Supabase, convert database IDs to strings for routing, and display loading, error, and empty states.

### Assignment 10 — Live Product Catalogue & Final Architecture

- Defined the shared `Product` type in `src/types/product.ts`.
- Updated `src/app/category/[id].tsx` to validate the route ID and fetch the category and its available products concurrently. Products are filtered by `category_id` and `is_available = true`, then ordered by ID.
- Updated the CampusStore Info tab to show live category and available-product counts.
- Kept a responsive two-column product grid with a spacer for odd product counts, image-failure initials, and cart-preview feedback when **Add** is tapped.
- The catalogue is read from Supabase; the Add action provides preview feedback and does not persist a cart or submit a database write.

---

## End-to-End Application Flow

1. **Home:** Fetches categories from `public.category` and displays them as selectable cards.
2. **Category navigation:** Selecting a category passes its string ID to the Expo Router route `/category/[id]`.
3. **Category catalogue:** Validates the route parameter, then concurrently fetches the category and its available products from Supabase.
4. **Resilient rendering:** Shows loading, error, empty, and not-found states. Category and product cards fall back to initials when remote images fail to load.