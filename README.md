# CampusStore Mobile

CampusStore is a campus-essentials browsing app built with **React Native**, **Expo Router**, and **TypeScript**. Designed for everyday student runs—from lecture stationery and lab kits to late-night hostel snacks—it lets students browse categories and inspect items in a clean two-column mobile catalog.

This repository tracks the complete build across five progressive milestones (`assignment-1` through `assignment-5`), evolving from a static home screen into a multi-screen, data-driven storefront.

---

## Navigation Flow

The app uses an Expo Router root `Stack` wrapping a bottom tab navigator so the primary tabs stay accessible while category detail screens push cleanly onto the stack:

```text
Root Stack (src/app/_layout.tsx)
├── (tabs) — Bottom Tab Navigator
│   ├── Home (index.tsx)      -> Campus header, controlled search preview, and 2-column category grid
│   └── Explore (explore.tsx) -> Secondary tab screen
└── category/[id].tsx         -> Dynamic category detail screen pushed via router.push()
```

- Tapping any category card on **Home** navigates via `router.push({ pathname: '/category/[id]', params: { id: category.id } })`.
- The dynamic route reads `id` via `useLocalSearchParams<{ id: string }>()`, sets the header title dynamically (`category?.name ?? 'Category'`), and renders matching products in a two-column `FlatList`.

---

## Folder Tree

```text
campusstore-mobile/
├── src/
│   ├── app/
│   │   ├── _layout.tsx          # Root Stack navigator
│   │   ├── (tabs)/
│   │   │   ├── _layout.tsx      # Native bottom tabs layout
│   │   │   ├── index.tsx        # Home screen (header, controlled search, category grid)
│   │   │   └── explore.tsx      # Explore tab screen
│   │   └── category/
│   │       └── [id].tsx         # Dynamic category detail + 2-column FlatList
│   ├── components/
│   │   ├── CategoryCard.tsx     # Reusable category tile with image fallback
│   │   └── ProductCard.tsx      # Reusable product card (₹ price, quantity, ADD alert)
│   └── data/
│       ├── categories.ts        # Category type & 6 campus categories
│       └── products.ts          # Product type & 12 campus items linked by categoryId
├── package.json
└── README.md
```

---

## TypeScript Data Models

All catalog entities are strictly typed in `src/data/` and linked via `categoryId`:

```ts
export type Category = {
  id: string;
  name: string;
  image: string;
};

export type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};
```

---

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Start the Expo development server:**
   ```bash
   npx expo start
   ```
   *(If testing across separate networks or behind a VPN, run `npx expo start --tunnel ngrok`.)*
3. Scan the QR code using **Expo Go** on Android or iOS, or press `a` for Android Emulator / `w` for Web.

---

## Test Scenarios Verified

- **Controlled Search & Clear Button:** Typing in the Home search bar updates `"Searching for: ..."` in real time. The `Clear` button renders only when input is non-empty and resets state on press.
- **Dynamic Category Routing:** Tapping any of the 6 categories navigates to `/category/[id]`, updates the header title dynamically, and displays only items matching that `categoryId` in a 2-column `FlatList`.
- **Product `ADD` Action:** Pressing `ADD` on any product card triggers a product-specific `Alert` displaying the item name and `₹` price (cart persistence and checkout are out of scope).
- **Valid Empty Category State:** When a valid category has `0` matching products, `ListEmptyComponent` renders a `"No products yet"` state instead of a blank view.
- **Invalid Route Fallback:** Navigating to an unknown ID (such as `/category/999`) handles the missing lookup without crashing and displays a distinct `"Category not found"` screen with a working back button.

---

## Milestone Progression

- **`assignment-1`** — Static CampusStore home shell with safe area, Flex header, search bar, and category intro.
- **`assignment-2`** — Controlled search (`useState`), conditional `Clear` button, and reusable `CategoryCard` grid with tap feedback.
- **`assignment-3`** — Root `Stack` + `(tabs)` navigation and dynamic `src/app/category/[id].tsx` route with invalid-ID fallback.
- **`assignment-4`** — Typed `Product` dataset (`12` items across `6` categories), category filtering, and reusable `ProductCard` with `₹` pricing.
- **`assignment-5`** — Two-column `FlatList` (`ListHeaderComponent`, `ListEmptyComponent`), distinct empty vs. invalid route states, and project documentation.