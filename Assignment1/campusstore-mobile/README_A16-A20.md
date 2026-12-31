# CampusStore Mobile

A React Native and Expo Router mobile catalogue, cart, and authentication app backed by Supabase.

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env` and add your own **development** Supabase URL and publishable/anon key:

   ```bash
   cp .env.example .env
   ```

   The required variables are `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_KEY`. These values are included in the client app; never use a service-role key.

3. Set up the catalogue database by running the SQL files under `database/` in the Supabase SQL Editor, starting with [`database/schema.sql`](database/schema.sql). This repository does not contain `supabase/schema.sql`; Supabase Auth manages its own authentication tables.
4. For classroom testing only, you may disable **Confirm email** under **Authentication → Sign In / Providers → Email** in your development project. Do not disable email confirmation on production.
5. Start the app:

   ```bash
   npx expo start
   ```

## Navigation and State Architecture

- **Public catalogue:** `/(tabs)/index` displays Home categories and `/category/[id]` displays products. Both can be browsed without signing in.
- **Cart:** `CartProvider` exposes in-memory state through `CartContext`, including derived `totalItems` and `totalAmount`. `FloatingCartBar` appears when the cart is non-empty and navigates to `/cart`.
- **Sign up and sign in:** `/signup` supports account creation with `options.data.full_name` and password sign-in.
- **Profile:** `/profile` checks for a session whenever the screen receives focus. Guests are redirected to `/signup`; signed-in users are validated with `getUser()`.
- **Session persistence:** On native platforms, Supabase Auth uses AsyncStorage with `persistSession: true` and `autoRefreshToken: true`. The app starts and stops token auto-refresh as the app enters and leaves the foreground in `src/app/_layout.tsx`.

## Authentication Flow

1. A guest taps **Account**, opening `/profile`.
2. If `getSession()` finds no active session, the profile screen redirects to `/signup`.
3. A user signs up or signs in. A returned session navigates to `/profile`.
4. If email confirmation is enabled and sign-up returns no session, the app displays a pending-confirmation message and does not grant profile access.
5. The profile screen calls `getUser()` to verify identity and displays the user's name, email, initials, and account creation date.
6. **Sign Out** calls `supabase.auth.signOut({ scope: 'local' })`. On success, the app clears profile state and the in-memory cart, then replaces the route with `/signup`.

## Assignment Milestones (A16–A20)

### A16 — Sign Up and Sign In

- Added a combined account screen with separate sign-up and sign-in modes.
- Validates required fields, email format, password length, and matching sign-up passwords.
- Saves the full name to Supabase user metadata on sign-up.
- Displays provider errors and handles sign-up responses that do not contain a session.

### A17 — Persistent Auth Sessions

- Configured Supabase Auth to persist native sessions using AsyncStorage.
- Enabled automatic token refresh and URL-based session detection on web.
- Added an app foreground/background listener to start and stop native token refresh.

### A18 — Session-Gated User Profile

- Added a profile route that rechecks the session on focus, including when returning via Back or a deep link.
- Redirects guests to the account screen.
- Uses `getUser()` for server-confirmed profile identity and shows retry/error states for unavailable profile data.

### A19 — Sign Out and Account Isolation

- Signs out the local session and clears profile state.
- Clears the in-memory cart at sign-out so another user on the same running app does not inherit the previous cart.
- Replaces the profile route with `/signup` after successful sign-out.

### A20 — Integration Verification and Limitations

- Added an end-to-end checklist for public catalogue browsing, cart updates, configuration/network errors, authentication, and session persistence.
- Cart state remains in memory and is not stored alongside the persistent auth session.
- Checkout does not create a backend order or process a payment.

## End-to-End Test Matrix

Replace **Pending manual test** with the actual result after testing on a phone or emulator. Do not include emails, keys, or tokens in screenshots or notes.

| Test case | Expected result | Observed result |
| --- | --- | --- |
| Guest catalogue browse | Categories and products load without login. | Pending manual test |
| Cart add / edit / remove | Totals update accurately across screens. | Pending manual test |
| Missing `.env` config | Shows a clear configuration error without crashing. | Pending manual test |
| Offline catalogue / auth | Shows a concise network error and retry state. | Pending manual test |
| Invalid category ID | Shows the “Category not found” state. | Pending manual test |
| Invalid credentials | Shows an error and stays on `/signup`. | Pending manual test |
| Sign-up without a session | Shows a pending-confirmation message and grants no `/profile` access. | Pending manual test |
| Session restart | Reopening the app preserves a valid session. | Pending manual test |
| Two-user logout isolation | Sign-out clears the cart and profile; User 2 sees only User 2's profile. | Pending manual test |
| TypeScript check | `npx tsc --noEmit` completes with zero errors. | Passed: zero errors |

## Final Verification Checklist

### TypeScript

Run the type check from the project directory:

```powershell
npx tsc --noEmit
```

Confirm it completes with zero errors.

### 60–90 Second Device Demo

- Browse the catalogue as a guest and add, edit, and remove cart items.
- Tap **Account** and confirm the guest is redirected to `/signup`.
- Sign up or sign in and verify `/profile` shows the correct name, email, initials, and creation date.
- Before restarting, return to the catalogue and confirm the cart remains while the app process is alive.
- Force-close and reopen Expo Go; confirm the session survives. The in-memory cart is expected to reset on restart.
- Open `/profile` and tap **Sign Out**; confirm the cart is cleared and the app redirects to `/signup`.
- Try Back navigation and confirm the old profile is not revealed.

Manual device checks have not been recorded in this document. Fill in the test matrix only after observing the results on your device or emulator.

## Known Limitations

- AsyncStorage session persistence is a classroom setup, not complete production security hardening.
- Session persistence is separate from cart persistence. The cart is in-memory only and resets on app restart or sign-out.
- No real payments, checkout database persistence, or backend order creation are included in A16–A20.
