# ShopNow – E-commerce Frontend App

A modern, responsive e-commerce frontend application built with **React, TypeScript, Redux Toolkit and Tailwind CSS**. ShopNow provides a seamless shopping experience with product browsing, search, filtering, wishlist, cart management and checkout functionality.

> A portfolio project demonstrating modern frontend development practices, reusable React components, state management, responsive design and API integration.

## Live Demo

- **Live Website:** https://shopnow-react.vercel.app/

## Features

### Product Browsing
- Dynamic product listing using API integration.
- Responsive product grid.
- Product detail pages.
- Product ratings and reviews.

### Search, Filter & Sort
- Search products by name.
- Filter products by category.
- Sort products by price.
- Sort products by rating.
- Pagination for product listings.

### Wishlist
- Add and remove products from wishlist.

### Shopping Cart
- Add products to cart.
- Increase and decrease product quantity.
- Remove products from cart.
- Automatic subtotal calculation.
- Cart item count in navbar.

### Checkout
- Checkout form.
- Form validation.
- Order summary.
- Demo order confirmation.

### Responsive Design
- Mobile-friendly navigation.
- Responsive product grid.
- Responsive layouts for desktop, tablet and mobile devices.

## Tech Stack

| Technology | Purpose |
|---|---|
| React | UI development |
| TypeScript | Type-safe development |
| Tailwind CSS | Responsive styling |
| Redux Toolkit | Global state management |
| React Redux | Redux integration with React |
| React Router | Client-side routing |
| Vite | Build tool and development server |
| Fetch API | API integration |
| Git & GitHub | Version control |

## Project Architecture

The application follows a modular component-based architecture to improve code organization, maintainability and reusability.

```text
src/
├── components/
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── ProductCard.tsx
│   └── ProductFilters.tsx
├── features/
│   ├── cart/
│   │   └── cartSlice.ts
│   └── wishlist/
│       └── wishlistSlice.ts
├── pages/
│   ├── HomePage.tsx
│   ├── ProductDetailsPage.tsx
│   ├── CartPage.tsx
│   ├── WishlistPage.tsx
│   └── CheckoutPage.tsx
├── services/
│   └── productService.ts
├── store/
│   └── store.ts
├── types/
│   └── product.ts
├── App.tsx
├── main.tsx
└── index.css
```

## Frontend Concepts Demonstrated

- Reusable React components.
- Props and TypeScript interfaces.
- React Hooks: `useState`, `useEffect`, `useMemo`.
- Global state management with Redux Toolkit.
- Redux reducers and actions.
- API integration using Fetch.
- Client-side routing.
- Search, filtering and sorting.
- Pagination.
- Responsive UI development.
- Semantic HTML and accessibility considerations.

## API Integration

Product data is fetched from the FakeStore API.

**API:** https://fakestoreapi.com/products