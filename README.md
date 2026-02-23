# Farmer Value-Added Product Marketplace

A frontend-only React web application that supports farmers in converting agricultural crops into value-added products. The platform connects farmers with buyers and promotes rural entrepreneurship through technology.

## Tech Stack

- **React** (JavaScript, .jsx)
- **Vite** - Build tool
- **React Router DOM** - Client-side routing
- **Tailwind CSS** - Styling
- **Context API** - State management (Auth, Cart)

## Project Structure

```
src/
├── components/       # Reusable UI components
├── pages/            # Page components
│   ├── admin/        # Admin dashboard pages
│   ├── farmer/       # Farmer dashboard pages
│   └── buyer/        # Buyer dashboard pages
├── layouts/          # Navbar, Footer, MainLayout, DashboardLayout
├── routes/           # AppRoutes, ProtectedRoute
├── context/          # AuthContext, CartContext
├── data/             # mockData.js
├── assets/
└── styles/
```

## Demo Login Credentials

| Role   | Email                    | Password   |
|--------|--------------------------|------------|
| Admin  | admin@marketplace.com    | admin123   |
| Farmer | farmer@marketplace.com   | farmer123  |
| Buyer  | buyer@marketplace.com    | buyer123   |

## Getting Started

```bash
# Install dependencies (if not already done)
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Features

### Admin
- Dashboard with platform overview
- Manage users (Farmers & Buyers)
- Enable/disable users
- View product listings
- Monitor orders and transactions

### Farmer
- Dashboard with sales overview
- Add/Edit/Delete products
- Inventory management
- View received orders
- Buyer interaction section
- Profile management

### Buyer
- Browse products grid
- Product detail page
- Add to cart
- Place order (simulation)
- Order history
- Feedback/Ratings UI

## Note

This is a **frontend-only** application. No backend, database, or APIs. All data is mock/dummy data for demonstration purposes.
