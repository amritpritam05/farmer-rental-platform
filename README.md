# Farmer Auth — Full Stack (Login & Register)

A complete, tested login/register system: **Node.js + Express + MySQL (raw SQL) backend** and a **React Native (Expo) frontend**.

```
farmer-auth-fullstack/
├── backend/     ← Node.js + Express + MySQL API (register, login, JWT, protected routes)
└── frontend/    ← React Native (Expo) app (Login, Register, Home screens)
```

## Run order

### 1. Backend first

```bash
cd backend
mysql -u root -p < sql/schema.sql
npm install
cp .env.example .env      # fill in your MySQL password + a JWT secret
npm run dev                # runs on http://localhost:5000 by default
```

Confirm it's up: `curl http://localhost:5000/health`

### 2. Frontend

```bash
cd frontend
npm install
```

Open `frontend/src/api/axiosInstance.js` and set `BASE_URL` to match your backend's port (`http://localhost:5001/api` in the example `.env`, or `5000` if you used the default). If testing on a physical phone, use your computer's LAN IP instead of `localhost` — see `frontend/README.md` for details.

```bash
npx expo start
```

## What was actually verified (not just written)

- Every backend endpoint was tested against a **real running MySQL instance**: register, duplicate rejection, validation errors, login (right/wrong password), protected routes (missing/invalid/valid token), and logout.
- Every frontend `.js`/JSX file was **parsed with Babel** (the same parser Expo uses) to confirm it's syntactically valid.

## How the pieces connect

1. `RegisterScreen` / `LoginScreen` call `useAuth()` → `AuthContext.register()`/`login()`.
2. `AuthContext` calls `authApi` → `axiosInstance` → your backend's `/api/auth/register` or `/api/auth/login`.
3. On success, the JWT and user object are saved to AsyncStorage and put into React state.
4. `AppNavigator` watches that state and automatically swaps from the Login/Register stack to the Home stack — no manual navigation calls needed.
5. Every subsequent request automatically carries the JWT (via the Axios request interceptor), and a 401 anywhere automatically logs the user out (via the response interceptor).

See `backend/README.md` and `frontend/README.md` for details on each half individually.
