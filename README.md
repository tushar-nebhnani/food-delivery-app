# 🍛 Premium Multi-Navigator Delivery Application

A state-of-the-art React Native / Expo (SDK 55) application implementing a rich multi-navigator visual hierarchy, full-lifecycle session authentication, dynamic dark/light themes, and cart state management.

---

## ✨ Features

- **🌐 Complete Multi-Navigator Hierarchy**:
  - **Auth Stack**: Features fluid, visually stunning Onboarding, Login, and Register screens.
  - **Drawer Navigation**: Contains direct links, dynamically generated user profile details, and a dark/light visual theme slider.
  - **Tab Navigation**: Houses core tabs (Home, Search, Orders, Profile) with harmonized micro-animations and custom iconography.
  - **Nested Navigation**: Deep link compatibility between Search and Home restaurant cards directly to detailed menu selectors.
- **🔐 Session-Based FreeAPI Auth System**:
  - Integrated with **FreeAPI** endpoints (`POST /users/register` and `POST /users/login`).
  - Native JWT persistence using `@react-native-async-storage/async-storage`.
  - Automatic silent-reauth validation checking (`POST /users/current-user`) on app launch.
  - Graceful best-effort `/users/logout` with complete cache/session purging.
- **🎨 Elite Visual Design System**:
  - **Curated HSL Palette**: Harmonic light/dark tones avoiding generic or harsh web defaults.
  - **Premium UI Cards**: Glassmorphism cards, float input bounds, custom avatar generators, dynamic completed order cards, and responsive checkout flows.
  - **Zero Placeholders**: Working animations, live order counts, dynamic totals, and complete validation error states.
- **⚡ Core Context Providers**:
  - `AuthProvider`: Global auth state, user record bindings, and session managers.
  - `ThemeProvider`: Context-aware HSL stylesheets rendering dark and light values instantly.
  - `CartProvider`: Real-time cart state, subtotal arithmetic, and historical order persistence.

---

## 🛠️ Tech Stack & Packages

- **Framework**: Expo (SDK 55.0.x) with TypeScript.
- **Navigation Engine**: React Navigation (v7 Stack, Tab, and Drawer packages).
- **Persistence Layer**: `@react-native-async-storage/async-storage`.
- **Transitions & UI**: `react-native-reanimated`, `react-native-gesture-handler`, `react-native-screens`.
- **Icon Suite**: `@expo/vector-icons` (Ionicons).

---

## 📂 Project Structure

```text
delivery-app/
├── App.tsx                    # Roots Providers & entrypoint
├── babel.config.js            # Reanimated plugin configuration
├── package.json               # Lockfiles & dependencies
├── README.md                  # Comprehensive Documentation
└── src/
    ├── context/               # Global Context Providers
    │   ├── AuthContext.tsx    # Session, JWT, and FreeAPI actions
    │   ├── CartContext.tsx    # In-memory Cart and Order History
    │   └── ThemeContext.tsx   # Premium visual tokens (Light/Dark)
    ├── data/                  # Hardcoded seed data
    │   └── resturants.ts      # Menu items and food metrics
    ├── navigations/           # Combined navigation configurations
    │   └── RootNavigation.tsx # Stack, Drawer, and Tab parameters
    ├── screens/               # Premium UI Screens
    │   ├── LoginScreen.tsx
    │   ├── RegisterScreen.tsx
    │   ├── OnBoardingScreen.tsx
    │   ├── HomeScreen.tsx
    │   ├── ResturantScreen.tsx
    │   ├── SearchScreen.tsx
    │   ├── OrderScreen.tsx
    │   ├── ProfileScreen.tsx
    │   └── SettingScreen.tsx
    └── types/
        └── types.ts           # Shared typings and params
```

---

## 🚀 Getting Started

### 1. Installation
Clone the workspace and install the required dependencies:
```bash
npm install
```

### 2. Verify Compatibility
To ensure your local environment and Expo SDK align without native dependency conflicts:
```bash
npx expo-doctor
```

### 3. Clear Packager Cache & Boot
Always clear Expo's bundler cache when starting the application for the first time with Reanimated:
```bash
npx expo start --clear
```

- Press `i` to boot on the iOS Simulator.
- Press `a` to boot on the Android Emulator.
- Scan the QR code to run on a physical device using the **Expo Go** application.

---

## 🛡️ Authentication Architecture & Verification

All network requests are directed towards the official FreeAPI base URL:
`https://api.freeapi.app/api/v1`

### Registration Details
Uses the `POST /users/register` endpoint sending a stringified JSON payload:
```json
{
  "username": "tushar_nebhnani",
  "email": "tushar@example.com",
  "password": "Password123!",
  "fullName": "Tushar Nebhnani"
}
```

### Session Handling Flow
Upon successful credential resolution:
1. The backend returns a dynamic `accessToken` inside `json.data`.
2. The `accessToken` is persisted natively into `AsyncStorage`.
3. Subsequent app launches execute `GET /users/current-user` passing an `Authorization: Bearer <token>` header to validate token freshness.
4. Call `logout()` to fire `POST /users/logout` and remove local storage items, automatically switching the navigator context back to the `AuthStack`.
