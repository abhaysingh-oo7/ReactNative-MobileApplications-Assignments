# CampusStore Mobile

A React Native and Expo Router mobile app for browsing campus essentials. Assignments 11–15 add a shared cart, product quantity controls, a floating cart summary, a full cart screen, and an order-confirmed flow.

---

## Tech Stack

- **Mobile:** React Native, Expo SDK, Expo Router, TypeScript
- **State management:** React Context API and `useState`
- **Backend and database:** Supabase, PostgreSQL, PostgREST
- **Client SDK:** `@supabase/supabase-js`

---

## Project Structure

```text
campusstore-mobile/
├── screenshots/
│   └── a11_a15/
│       ├── a11_readme.jpeg          # Reduced-resolution README image
│       ├── a12_readme.jpeg          # Reduced-resolution README image
│       ├── a13_readme.jpeg          # Reduced-resolution README image
│       ├── a14_readme.jpeg          # Reduced-resolution README image
│       └── a15_readme.jpeg          # Reduced-resolution README image
├── src/
│   ├── app/
│   │   ├── _layout.tsx              # Wraps the app in CartProvider
│   │   ├── cart.tsx                 # Cart and checkout screen
│   │   ├── order-confirmed.tsx      # Order-confirmation receipt
│   │   └── category/[id].tsx        # Catalogue with cart actions
│   ├── components/
│   │   ├── ProductCard.tsx          # ADD and quantity stepper controls
│   │   ├── FloatingCartBar.tsx      # Fixed cart summary and route
│   │   └── CartItemRow.tsx          # Individual cart item row
│   ├── context/
│   │   └── CartContext.tsx          # Shared cart state and operations
│   └── types/
│       ├── cart.ts                  # CartItem type
│       └── product.ts               # Product type
└── README_A11-A15.md
```

---

## Milestone Progression (Assignments 11–15)

### Assignment 11 — Cart Context and Shared State

- Added `CartProvider` at the root of the application in `src/app/_layout.tsx`.
- Added `CartContext` and the `useCart` hook in `src/context/CartContext.tsx`.
- Defined a typed `CartItem` containing a `Product` and a quantity `count`.
- Exposed cart operations for adding, decrementing, removing, and clearing items.
- Derived `totalItems` and `totalAmount` directly from cart rows instead of storing duplicate state.

**Screenshot — first item added:**

The catalogue shows an item with a quantity stepper and an updated cart-test summary after **ADD** is pressed.

<img src="screenshots/a11_a15/a11.jpeg" alt="A11" width="300">

---

### Assignment 12 — Product Quantity Controls

- Updated `ProductCard` to read the current quantity from shared cart context.
- Rendered **ADD** for a product whose count is zero.
- Replaced **ADD** with a minus/count/plus stepper for products already in the cart.
- Added the `getProductCount` selector so every product card reflects the latest shared quantity.
- Kept all product cards synchronized across the category screen.

**Screenshot — quantities updated:**

The spiral notebook and gel pen now show different quantities through synchronized minus/count/plus controls.

<img src="screenshots/a11_a15/a12.jpeg" alt="A12 product quantity controls" width="300">

---

### Assignment 13 — Floating Cart Summary

- Added `FloatingCartBar` for screens that contain cart actions.
- Displayed the total unit count and calculated rupee amount.
- Used an absolute bottom-positioned cart bar so it remains visible over catalogue content.
- Routed **View Cart** to `/cart` using Expo Router.
- Added bottom padding to catalogue screens so cart content is not hidden behind the summary bar.

**Screenshot — floating cart bar:**

The category screen shows two units, a ₹120.00 total, and a **View Cart** action.

<img src="screenshots/a11_a15/a13.jpeg" alt="A13" width="300">

---

### Assignment 14 — Full Cart Screen

- Added `src/app/cart.tsx` as a stack route with the title **Cart**.
- Rendered each product with its image, quantity, unit price, line total, remove action, and stepper.
- Added an image fallback that uses the product name initials.
- Added a **Clear Cart** confirmation with cancel and destructive actions.
- Added an empty-cart state with a **Start Shopping** action.
- Calculated the footer unit count and grand total from `CartContext`.
- Added a checkout confirmation before clearing the cart.

**Screenshot — populated cart:**

The cart lists every unique product row and shows the final ₹165.00 total for three units.

<img src="screenshots/a11_a15/a14.jpeg" alt="A14" width="300">

---

### Assignment 15 — Checkout and Order Confirmation

- Added `src/app/order-confirmed.tsx` as a stack route.
- Generated a random six-character-style campus order ID such as `CS-6499`.
- Passed the order ID, item count, and total through Expo Router search parameters.
- Cleared the shared cart after the user confirmed the order.
- Replaced the cart route with the confirmation screen so pressing back does not return to stale cart data.
- Displayed a success icon, order details, total paid, and a **Back to Home** action.

**Screenshot — order confirmed:**

The confirmation receipt displays the order ID, item count, and amount paid after checkout.

<img src="screenshots/a11_a15/a15.jpeg" alt="A15" width="300">

---

## Data and State Flow

1. A product catalogue card calls `addToCart(product)` or `decrementQuantity(product.id)`.
2. `CartContext` stores one `CartItem` per product and updates its quantity count.
3. `totalItems` sums all item counts; `totalAmount` multiplies each product price by its count and sums the rows.
4. Product cards, the floating bar, and the cart screen all consume the same context.
5. The cart screen validates quantity changes and removal actions.
6. Checkout creates an order ID and receipt parameters, clears the cart, and navigates to the confirmation screen.

---

## Test Scenarios Verified

- **Add an item:** Pressing **ADD** creates the first cart row and renders a quantity stepper.
- **Increase quantity:** Pressing **+** increments the row count and recalculates total items and amount.
- **Decrease quantity:** Pressing **−** reduces quantity and removes the row when the count reaches zero.
- **Remove a product:** **Remove** deletes the product row from the cart.
- **Clear the cart:** **Clear Cart** asks for confirmation before removing every row.
- **Empty cart:** Removing all items shows the empty-cart state and **Start Shopping** link.
- **Checkout:** Confirming an order clears the cart and opens a receipt with order ID, item count, and total.
- **Home navigation:** **Back to Home** from the confirmation screen returns to the root catalogue.

---

## Running the App

1. Install dependencies:

   ```bash
   npm install
   ```

2. Configure Supabase in `.env`:

   ```dotenv
   EXPO_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
   EXPO_PUBLIC_SUPABASE_KEY=your-supabase-publishable-key
   ```

3. Start Expo:

   ```bash
   npx expo start -c
   ```
