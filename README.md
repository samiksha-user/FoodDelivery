# Mealzy — Food Delivery E-Commerce App

A modern food-ordering web application built with **React 19**, **Vite**, and **React Router**. Browse a menu, add dishes to a cart, place orders, track your order history, and manage your account — all with data persisted in `localStorage`.

## Screenshots

### Home

![Home page](screenshots/home.png)

### Home — Full Page (Menu, Food Display & Footer)

![Home page full view](screenshots/home-full.png)

### About

![About page](screenshots/about.png)

### Cart

![Cart page](screenshots/cart.png)

### Place Order

![Place Order page](screenshots/order.png)

### My Orders

![My Orders page](screenshots/myorders.png)

### Dashboard

![Dashboard page](screenshots/dashboard.png)

## Features

- **Menu browsing** — Explore categories and view dishes with images, prices, and ratings.
- **Search** — Filter food items by name.
- **Cart management** — Add, increment, decrement, and remove items; view totals.
- **Checkout** — Enter delivery details and place an order (includes a delivery fee).
- **Order history** — View past orders and cycle order status (Food Processing → Out for delivery → Delivered).
- **User accounts** — Simple login/logout flow.
- **Dashboard** — Profile stats: total orders, total spent, items in cart, and recent orders.
- **Persistence** — Cart, orders, and user data are saved to `localStorage`.

## Tech Stack

| Tool | Purpose |
| --- | --- |
| React 19 | UI library |
| Vite 7 | Build tool & dev server |
| React Router 7 | Client-side routing |
| Context API | Global state management |
| CSS | Styling |

## Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- npm

### Installation

```bash
npm install
```

### Run in development

```bash
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

### Build for production

```bash
npm run build
```

### Preview production build

```bash
npm run preview
```

### Lint

```bash
npm run lint
```

## Routes

| Path | Page | Description |
| --- | --- | --- |
| `/` | Home | Hero banner, features, category menu, and food display |
| `/cart` | Cart | Cart items, totals, and checkout link |
| `/order` | Place Order | Delivery form and order confirmation |
| `/myorders` | My Orders | List of placed orders with status |
| `/dashboard` | Dashboard | User profile and order/cart statistics |
| `/about` | About | About the application |

## Project Structure

```
├── public/                     # Static assets
├── src/
│   ├── assets/                 # Images and asset exports (assets.js)
│   ├── components/
│   │   ├── ExploreMenu/        # Category menu
│   │   ├── Features/           # App highlights
│   │   ├── FoodDisplay/        # Food grid with filtering
│   │   ├── foodItem/           # Individual food card
│   │   ├── Footer/             # Site footer
│   │   ├── Header/             # Home hero header
│   │   ├── Login/              # Login modal
│   │   └── navbar/             # Navigation bar + search
│   ├── Context/
│   │   ├── StoreContext.jsx    # Global state provider (cart, orders, user)
│   │   └── StoreContextObj.js  # Context object
│   ├── pages/
│   │   ├── about/              # About page
│   │   ├── cart/               # Cart page
│   │   ├── dashboard/          # Dashboard page
│   │   ├── home/               # Home page
│   │   ├── myOrders/           # Order history page
│   │   └── placeOrder/         # Checkout page
│   ├── App.jsx                 # App layout & routes
│   ├── main.jsx                # Entry point
│   └── index.css               # Global styles
├── index.html
├── vite.config.js
├── eslint.config.js
└── package.json
```

## State Management

All shared state lives in `StoreContextProvider` (`src/Context/StoreContext.jsx`):

- `food_list` — static list of food items from `src/assets/assets.js`
- `cartItems` — map of `foodId -> quantity`
- `orders` — array of placed orders
- `user` — logged-in user info
- `showLogin` — login modal visibility
- `searchQuery` — current search filter

Data is loaded from and synced to `localStorage` under the keys `cartItems`, `orders`, and `user`.

## Notes

- This project uses localStorage only; there is no backend/API integration.
- Order status can be advanced from the My Orders page for demo purposes.
