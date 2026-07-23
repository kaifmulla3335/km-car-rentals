# 🚗 KM Car Rentals — Premium Car Rental Platform

<p align="center">
  <img alt="React" src="https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white&style=flat-square" />
  <img alt="Vite" src="https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white&style=flat-square" />
  <img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind_CSS-3-38BDF8?logo=tailwindcss&logoColor=white&style=flat-square" />
  <img alt="OpenRouter AI" src="https://img.shields.io/badge/OpenRouter-AI-FF6B35?style=flat-square" />
  <img alt="Spring Boot" src="https://img.shields.io/badge/Spring_Boot-3_(planned)-6DB33F?logo=springboot&logoColor=white&style=flat-square" />
  <img alt="Vercel" src="https://img.shields.io/badge/Deployed-Vercel-000000?logo=vercel&logoColor=white&style=flat-square" />
  <img alt="License" src="https://img.shields.io/badge/license-MIT-green?style=flat-square" />
</p>

<p align="center">
  <a href="https://km-car-rentals.vercel.app"><strong>🌐 Live Demo</strong></a> &nbsp;·&nbsp;
  <a href="https://github.com/kaifmulla3335/km-car-rentals"><strong>📁 GitHub</strong></a>
</p>

A production-ready **premium car rental platform** built for Kolhapur, Maharashtra — featuring an AI-powered car recommendation engine (**DriveIQ**), real-world admin approval booking workflow, fully responsive UI across all devices, and a clean architecture ready for Spring Boot backend integration.

> 🔧 This repository contains the **React frontend only**. The Spring Boot + PostgreSQL backend is planned for the next phase — all service files have `TODO` markers at exact integration points.

---

## ✨ Features

- 🤖 **DriveIQ — AI Car Assistant** — OpenRouter-powered floating chat widget + AI recommendation engine; strictly scoped to car rental queries; off-topic questions politely redirected
- 🔐 **Auth System** — User register/login with role-based routing (`USER` / `ADMIN`); real-time form validation with password strength indicator; JWT-ready for backend
- 📋 **Real-World Booking Lifecycle**
  - User books → `PENDING` (awaiting admin approval)
  - Admin **Approves** → `CONFIRMED` / **Rejects** (with reason) → `CANCELLED`
  - Admin can mark `COMPLETED` or force-cancel confirmed bookings
  - User can cancel pending or confirmed bookings with confirmation modal
- 🚘 **Fleet of 20 Indian Cars** — Hatchbacks, Sedans, SUVs, MPVs, Luxury & Electric; local image assets, multi-image gallery, full specs & pricing
- 🛡️ **Admin Panel** — Car CRUD with multi-image gallery upload, booking management with filter/search, user management with booking history, revenue stats dashboard
- 📱 **Fully Responsive** — Mobile-first; optimized for 320px phones to 4K desktops; mobile slide-in navigation for both user and admin layouts
- 🧠 **AI Recommendation Page** — Budget validation (min ₹1,200/day — our lowest car), trip-based filtering, AI-matched results with View Details + Book Now
- ❤️ **Wishlist** — Save and manage favourite cars
- 📄 **About Page** — Company story, scroll-triggered animated stats counter, core values grid
- ✅ **Form Validation** — Real-time validation on all inputs (email format, Indian phone, password strength bar, confirm password match)

---

## 📦 Tech Stack

| Layer | Technologies |
|---|---|
| **Frontend** | React 18, Vite 5, Tailwind CSS 3, React Router DOM v6 |
| **AI** | OpenRouter API (`anthropic/claude-3-haiku`) — browser-direct, no CORS proxy needed |
| **State** | React Context API (Auth, Booking, Wishlist, Admin) |
| **UI** | Lucide React, clsx, react-helmet-async |
| **Storage (temp)** | localStorage — will swap to Spring Boot REST API |
| **Deployment** | Vercel |
| **Backend (planned)** | Java 17, Spring Boot 3, Spring Security (JWT), PostgreSQL, Razorpay |

---

## 🚀 Live Deployment

| Service | Platform | URL |
|---|---|---|
| Frontend | Vercel | https://km-car-rentals.vercel.app |
| Backend | Render (planned) | — |
| Database | Supabase PostgreSQL (planned) | — |

---

## 📁 Project Structure

```
km-car-rentals/
└── src/
    ├── assets/
    │   ├── services/               → Service feature images (PNG)
    │   └── [CarName].jpg/.webp     → Local car images (20 cars)
    ├── components/
    │   ├── ai/
    │   │   └── AIChatWidget.jsx    → DriveIQ floating chat (open/close on backdrop click)
    │   ├── cards/
    │   │   ├── CarCard.jsx         → Car listing card with wishlist toggle
    │   │   └── SkeletonCard.jsx    → Loading placeholder
    │   ├── common/                 → PageLoader, EmptyState, StarRating
    │   ├── footer/
    │   │   └── Footer.jsx          → Dark footer with gradient divider
    │   ├── navbar/
    │   │   └── Navbar.jsx          → Sticky navbar; right slide-in mobile drawer
    │   └── modals/
    │       └── FeatureDetailsModal.jsx → Service detail popup with checklist
    ├── context/
    │   ├── AuthContext.jsx         → User auth + profile
    │   ├── AdminContext.jsx        → Admin auth (hardcoded — temp)
    │   ├── BookingContext.jsx      → PENDING→CONFIRMED state machine
    │   └── WishlistContext.jsx     → Wishlist CRUD
    ├── data/
    │   └── cars.js                 → 20 Indian car records with local image imports
    ├── hooks/
    │   └── useCars.js              → Car data hook (localStorage → API)
    ├── layouts/
    │   ├── MainLayout.jsx          → Navbar + Footer wrapper
    │   └── AdminLayout.jsx         → Sidebar (desktop) + right drawer (mobile)
    ├── pages/
    │   ├── Home/                   → Hero, features grid, featured cars, AI CTA
    │   ├── About/                  → Story, animated stats, values, CTA
    │   ├── Cars/                   → Fleet with filters, search, sort
    │   ├── CarDetails/             → Gallery slider, specs, Book Now
    │   ├── Booking/                → Form, pricing breakdown, pending notice
    │   ├── Dashboard/              → Bookings, Profile, Settings tabs
    │   ├── Wishlist/               → Saved cars grid
    │   ├── Login/                  → Split layout, User/Admin tab toggle
    │   ├── Register/               → Split layout, password strength bar
    │   ├── AIRecommendation/       → Trip form + AI-matched car cards
    │   ├── NotFound/               → Branded 404
    │   └── admin/
    │       ├── AdminDashboard.jsx  → Stats, recent bookings, fleet chart
    │       ├── AdminCars.jsx       → CRUD with gallery upload
    │       ├── AdminBookings.jsx   → Approve/Reject/Complete workflow
    │       └── AdminUsers.jsx      → Users + booking history modal
    ├── routes/
    │   └── AppRouter.jsx           → All routes + ProtectedRoute + AdminRoute guards
    ├── services/
    │   ├── aiService.js            → OpenRouter chat + recommendation
    │   ├── carService.js           → Car data (localStorage → TODO: api.get)
    │   ├── authService.js          → Auth calls (TODO: api.post)
    │   └── bookingService.js       → Booking calls (TODO: api.post)
    └── utils/
        ├── formatters.js           → INR formatter, date formatter
        └── validators.js           → Email, phone, password validation
```

---

## 🏃 Getting Started (Local)

### Prerequisites

- Node.js 18+, npm 9+
- Free [OpenRouter](https://openrouter.ai) account (AI features)

### 1. Clone & Install

```bash
git clone https://github.com/kaifmulla3335/km-car-rentals.git
cd km-car-rentals
npm install
```

### 2. Environment Variables

Create `.env` in root:

```env
VITE_OPENROUTER_API_KEY=sk-or-v1-your-key-here
VITE_OPENROUTER_BASE_URL=https://openrouter.ai/api/v1
VITE_AI_MODEL=anthropic/claude-3-haiku
VITE_API_BASE_URL=http://localhost:8080/api
```

### 3. Run

```bash
npm run dev        # http://localhost:5173
npm run build      # production build
```

---

## 🔄 Booking Lifecycle

```
User books car
  └── Status: PENDING  →  "⏳ Awaiting admin approval" shown in Dashboard

Admin reviews (Admin Panel → Bookings)
  ├── Approve  →  CONFIRMED  →  Booking active
  └── Reject   →  CANCELLED  →  Reason shown to user

User cancels  →  CANCELLED  (confirmation modal)
Admin completes trip  →  COMPLETED
```

---

## 🤖 DriveIQ — AI Integration

**Chat Widget** (`/` — bottom-right FAB)
- Opens on click; closes on X button, FAB re-click, or backdrop click
- Strictly scoped to car rental topics via system prompt
- Quick prompts: "Best car for a family trip?", "SUV under ₹3000/day?" etc.

**AI Picks Page** (`/ai-recommendation`)
- Budget validation — min ₹1,200/day (cheapest car), max ₹15,000/day
- Under-budget fallback: friendly error + "Browse Full Fleet" link
- Returns top 2 AI-matched cars with reason, specs, View Details + Book Now

```
Browser → OpenRouter (CORS-safe) → claude-3-haiku → Matched against local fleet
```

---

## 🛡️ Admin Panel

**URL:** `/admin` | **Demo:** `admin@kmrentals.in` / `admin123`
*(Hardcoded credentials — will be JWT-secured in backend phase)*

| Section | Features |
|---|---|
| Dashboard | Revenue, total bookings, users, fleet availability bars |
| Cars | Add/Edit/Delete, multi-image gallery (base64 upload + URL), availability toggle |
| Bookings | Filter by status (dropdown on mobile, chips on desktop), Approve/Reject/Complete, detail modal |
| Users | User list, booking count badge, booking history modal |

---

## 🔌 Backend Integration Roadmap (Spring Boot)

Service files have `TODO` comments — swap localStorage for API calls:

```js
// src/services/carService.js
// TODO: return api.get('/cars')

// src/services/authService.js
// TODO: return api.post('/auth/login', form)

// src/services/bookingService.js
// TODO: return api.post('/bookings', payload)
```

**Planned endpoints:**

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/auth/register` | Register user |
| `POST` | `/api/auth/login` | Login → JWT |
| `GET` | `/api/cars` | All cars |
| `GET` | `/api/cars/:id` | Car detail |
| `POST` | `/api/bookings` | Create booking |
| `GET` | `/api/bookings/user/:id` | User bookings |
| `PUT` | `/api/admin/bookings/:id/approve` | Admin approve |
| `PUT` | `/api/admin/bookings/:id/reject` | Admin reject |
| `PUT` | `/api/admin/bookings/:id/complete` | Mark completed |

Update `.env` and uncomment API calls — **zero UI changes needed.**

---

## 📄 License

MIT © [Mohammadkaif Mulla](https://github.com/kaifmulla3335)
