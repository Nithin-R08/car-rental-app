# 🚗 CarRental — Luxury Car Rental Platform

A premium, dark-themed car rental web app built with **React + Vite + Tailwind CSS**.

## 🔥 Features

- **Home Page** — Hero with search bar, featured cars, testimonials, CTA
- **Car Listing** — Filter by brand, type, fuel, price range + search + sort
- **Car Detail** — Full specs, features, booking form with price calculator
- **Booking Confirmation** — Success screen after booking
- **Login / Register** — Auth UI with tab switch, show/hide password
- **About Page** — Team, stats, values
- **Contact Page** — Form with success state
- **Fully Responsive** — Works on mobile, tablet, desktop
- **Dark Premium Design** — Gold accent (#C8A84B), dark backgrounds

## 🛠 Tech Stack

| Tech | Purpose |
|------|---------|
| React 18 | UI library |
| React Router v6 | Client-side routing |
| Tailwind CSS v3 | Styling |
| Vite | Build tool |
| Lucide React | Icons |

## 🚀 Getting Started

```bash
# 1. Navigate to project folder
cd car-rental

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev

# 4. Open in browser
# http://localhost:5173
```

## 📁 Project Structure

```
car-rental/
├── src/
│   ├── App.jsx                    # Root + routing
│   ├── main.jsx                   # Entry point
│   ├── index.css                  # Global styles
│   ├── data/
│   │   └── cars.js                # All car data, brands, testimonials
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.jsx         # Sticky navbar with mobile menu
│   │   │   └── Footer.jsx         # Footer with links
│   │   └── features/
│   │       └── CarCard.jsx        # Reusable car card component
│   └── pages/
│       ├── Home.jsx               # Landing page
│       ├── Cars.jsx               # Car listing + filters
│       ├── CarDetail.jsx          # Car detail + booking form
│       ├── Login.jsx              # Login / Register
│       ├── About.jsx              # About us
│       └── Contact.jsx            # Contact form
├── index.html
├── tailwind.config.js
├── vite.config.js
└── package.json
```

## 📸 Pages

| Page | Route |
|------|-------|
| Home | `/` |
| All Cars | `/cars` |
| Car Detail | `/cars/:id` |
| Login | `/login` |
| About | `/about` |
| Contact | `/contact` |

## 🎨 Design System

- **Primary Gold**: `#C8A84B`
- **Background**: `#07080D` (darkest) → `#1E2334` (lightest dark)
- **Font**: Inter (Google Fonts)
- **Icons**: Lucide React

## 📦 Build for Production

```bash
npm run build
# Output goes to /dist folder — ready to deploy on Vercel/Netlify
```

---

Built with ❤️ for college React lab project
