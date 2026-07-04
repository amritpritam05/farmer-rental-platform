# Farmer Auth — Frontend (React Native / Expo)

Login & Register screens wired up to the `farmer-auth-sql-backend` API.

## Setup

```bash
npm install
npx expo start
```

Then press `a` (Android emulator), `i` (iOS simulator), or scan the QR code with **Expo Go** on your phone.

## ⚠️ Before running: point the app at your backend

Open `src/api/axiosInstance.js` and update `BASE_URL`:

- **Simulator/emulator on the same computer as the backend:** `http://localhost:5001/api` works as-is.
- **Physical phone (Expo Go):** `localhost` refers to the phone itself, not your computer. Use your computer's LAN IP instead, e.g. `http://192.168.1.42:5001/api`. Find it with `ipconfig` (Windows) or `ifconfig` / System Settings → Wi-Fi (Mac).
- Make sure the backend is actually running (`npm run dev` in `farmer-auth-sql-backend`) and reachable — phone and computer must be on the same Wi-Fi network.

## What's included

- **`App.js`** — wraps everything in `AuthProvider`, renders `AppNavigator`.
- **`src/context/AuthContext.js`** — holds `user` state, exposes `login()`, `register()`, `logout()`. On app launch it checks AsyncStorage for a saved token and calls `GET /api/auth/me` to restore the session automatically.
- **`src/navigation/AppNavigator.js`** — the root switch: shows `AuthStack` (Login/Register) when logged out, `MainStack` (Home) when logged in. Screens never manually navigate after login — they just call `login()`, and this component reacts to the state change.
- **`src/api/axiosInstance.js`** — one shared Axios client. A request interceptor auto-attaches the JWT to every call; a response interceptor clears storage on a 401 automatically.
- **`src/api/authApi.js`** — the 4 auth endpoints (`register`, `login`, `getMe`, `logout`) in one place.
- **`src/utils/storage.js`** — thin AsyncStorage wrapper. Note: AsyncStorage is **not encrypted** — fine for development, but for production consider swapping in `expo-secure-store` for the token (only this one file would need to change).
- **`src/screens/LoginScreen.js`**, **`RegisterScreen.js`** — client-side validation mirrors the backend's rules for instant feedback, with server errors surfaced too.
- **`src/screens/HomeScreen.js`** — simple authenticated landing screen showing the logged-in user's data (proves the token round-trip works) with a working Logout button.
- **`src/components/InputField.js`**, **`PrimaryButton.js`** — shared, reusable form UI.

## Every file was parse-verified

Every `.js`/JSX file in this project was run through Babel (the same parser Expo uses) to confirm it's syntactically valid before delivery.

## Next steps

- Replace `HomeScreen` with the real Home Screen (search, categories, listings) from Phase 12.
- Add a Forgot Password screen (Phase 11).
- Swap AsyncStorage → expo-secure-store for the token before shipping to production.
