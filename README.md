# E-Commerce Product Catalog

A modern e-commerce product catalog built with **Next.js 14**, **TypeScript**, **Zustand**, and **TanStack Query v5**.

## 🚀 Features

- **Product Listing** with search and filtering
- **Shopping Cart** with persistent storage (localStorage)
- **Product Details** page with reviews
- **Category Management**
- **Real-time Search** with debouncing
- **Price Range Filtering**
- **Sorting Options** (name, price, rating, popularity)

## 🏗️ Architecture

### Feature-Based Structure

```
app/
  ├── layout.tsx              # Root layout with QueryProvider
  ├── page.tsx                # Home page
  ├── products/[id]/page.tsx   # Product detail page
  └── providers/
      └── QueryProvider.tsx   # TanStack Query setup

features/
  ├── products/
  │   ├── api/               # API service layer
  │   │   ├── productApi.ts
  │   │   └── queryKeys.ts
  │   ├── hooks/             # Controller hooks
  │   │   ├── useProducts.ts
  │   │   ├── useProductDetails.ts
  │   │   └── useProductsQuery.ts
  │   ├── store/             # Zustand stores
  │   │   └── filterStore.ts
  │   └── components/        # Feature components
  │       ├── ProductList.tsx
  │       ├── ProductCard.tsx
  │       └── FilterSidebar.tsx
  │
  └── cart/
      ├── store/
      │   └── cartStore.ts   # Zustand cart store with persistence
      ├── hooks/
      │   └── useCart.ts     # Controller hook
      └── components/
          └── CartSidebar.tsx

shared/
  ├── types/
  │   └── product.ts        # TypeScript interfaces
  ├── hooks/
  │   └── useDebounce.ts
  └── components/
      └── Header.tsx

lib/
  └── api/
      └── client.ts         # Axios client configuration
```

## 📦 Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Zustand** - Client state management (cart, filters)
- **TanStack Query v5** - Server state management (API data)
- **Axios** - HTTP client
- **Tailwind CSS** - Styling
- **Fake Store API** - Product data source

## 🎯 State Management Strategy

### Zustand (Client State)
- **Shopping Cart** - Persistent with localStorage
- **Filter State** - Search query, category, price range, sort options

### TanStack Query (Server State)
- **Product Data** - Caching, refetching, error handling
- **Categories** - Server-side data
- **Reviews** - Optimistic updates

### Controller Hooks
Hooks that combine both:
- `useProducts()` - Combines filter state (Zustand) with product data (TanStack Query)
- `useCart()` - Combines cart state (Zustand) with server validation
- `useProductDetails()` - Combines product data with selected variant

## 🚦 Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for Production

```bash
npm run build
npm start
```

## 📝 Key Implementation Details

### Cart Store (Zustand)
- Persistent storage using `zustand/middleware`
- Automatic total calculation
- Add/remove/update items
- Quantity management

### Product Filtering
- Debounced search (300ms)
- Client-side filtering combined with server data
- URL state synchronization ready (can be extended)

### Query Key Factory
Centralized query key management for type-safe cache invalidation:
```typescript
productQueryKeys.all
productQueryKeys.detail(id)
productQueryKeys.category(category)
```

### API Integration
Uses [Fake Store API](https://fakestoreapi.com):
- GET `/products` - All products
- GET `/products/:id` - Single product
- GET `/products/category/:category` - Products by category
- GET `/products/categories` - All categories

## 🔧 Customization

### Adding New Features

1. **New Feature**: Create folder in `features/`
2. **API Layer**: Add service functions in `features/[feature]/api/`
3. **State**: Add Zustand store if needed (client state)
4. **Queries**: Add TanStack Query hooks for server state
5. **Controller**: Create controller hook combining both
6. **Components**: Build UI components

### Extending the Cart

To add server-side validation:
```typescript
// In useCart.ts
const { data: product } = useProduct(item.productId);
// Validate price, stock, etc.
```

## 📚 Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Zustand Documentation](https://zustand-demo.pmnd.rs/)
- [TanStack Query Documentation](https://tanstack.com/query/latest)
- [Fake Store API](https://fakestoreapi.com/)

## 🎨 UI Features

- Responsive design (mobile-first)
- Loading states
- Error handling
- Optimistic UI updates
- Smooth animations
- Accessible components

---

Built with ❤️ using Next.js, Zustand, and TanStack Query

