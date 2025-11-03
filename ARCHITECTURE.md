# Architecture Overview

## State Management Strategy

This project demonstrates a clear separation between **client state** (Zustand) and **server state** (TanStack Query).

### Client State (Zustand)

**When to use Zustand:**
- UI state that doesn't need server synchronization
- User preferences and local settings
- Shopping cart (synced with localStorage)
- Filter/search state
- Form state

**Example: Cart Store**
```typescript
// features/cart/store/cartStore.ts
- addItem()
- removeItem()
- updateItemQuantity()
- calculateTotals()
- Persists to localStorage automatically
```

**Example: Filter Store**
```typescript
// features/products/store/filterStore.ts
- searchQuery
- selectedCategory
- priceRange
- sortOption
- All managed in Zustand
```

### Server State (TanStack Query)

**When to use TanStack Query:**
- Data fetched from API
- Needs caching and refetching
- Error handling and loading states
- Optimistic updates
- Background synchronization

**Example: Product Queries**
```typescript
// features/products/hooks/useProductsQuery.ts
- useProducts() - Fetches all products
- useProduct(id) - Fetches single product
- useCategories() - Fetches categories
- Automatic caching, refetching, error handling
```

### Controller Hooks (Combining Both)

**Purpose:** Bridge client state with server state

**Example: useProducts()**
```typescript
// features/products/hooks/useProducts.ts
1. Gets filter state from Zustand (searchQuery, category, priceRange)
2. Gets product data from TanStack Query
3. Applies client-side filters to server data
4. Returns filtered products + loading states
```

**Example: useCart()**
```typescript
// features/cart/hooks/useCart.ts
1. Gets cart items from Zustand
2. Can validate with server (price checks, stock)
3. Calculates shipping from server rules
4. Returns combined cart state
```

## Data Flow

```
User Action
    ↓
Component (UI)
    ↓
Controller Hook (useProducts, useCart)
    ↓
    ├──→ Zustand Store (Client State)
    │      - Updates filter/cart state
    │
    └──→ TanStack Query (Server State)
           - Fetches/validates data
           - Caches results
    ↓
Component Re-renders with New State
```

## File Organization

### Feature-Based Structure

Each feature is self-contained:
```
features/products/
  ├── api/          # API service functions
  ├── hooks/        # React hooks (queries + controllers)
  ├── store/        # Zustand stores
  ├── components/   # UI components
  └── types/        # Feature-specific types (if any)
```

### Shared Resources

```
shared/
  ├── types/        # Global TypeScript interfaces
  ├── hooks/        # Reusable hooks (useDebounce, etc.)
  └── components/   # Shared UI components
```

## Key Patterns

### 1. Query Key Factory

Centralized query key management for type-safe cache invalidation:

```typescript
productQueryKeys.all
productQueryKeys.detail(id)
productQueryKeys.category(category)
```

### 2. Optimistic Updates

TanStack Query mutations support optimistic updates:

```typescript
useMutation({
  mutationFn: addReview,
  onSuccess: (newReview) => {
    // Update cache immediately
    queryClient.setQueryData([...], (old) => [...old, newReview]);
  }
});
```

### 3. Persistence

Zustand stores can persist to localStorage:

```typescript
persist(
  (set, get) => ({ ... }),
  { name: 'cart-storage', storage: createJSONStorage(() => localStorage) }
)
```

### 4. Debouncing

Client-side debouncing for search:

```typescript
const debouncedQuery = useDebounce(searchQuery, 300);
```

## API Integration

### Fake Store API

- Base URL: `https://fakestoreapi.com`
- Endpoints:
  - `GET /products` - All products
  - `GET /products/:id` - Single product
  - `GET /products/category/:category` - Products by category
  - `GET /products/categories` - All categories

### Error Handling

- Axios interceptors for global error handling
- TanStack Query error states in components
- User-friendly error messages

## Best Practices

1. **Separation of Concerns**
   - Client state ≠ Server state
   - Use the right tool for the right job

2. **Type Safety**
   - All API responses typed
   - Zustand stores typed
   - Components fully typed

3. **Performance**
   - Debounced search
   - Cached queries
   - Optimistic updates
   - Code splitting (Next.js automatic)

4. **User Experience**
   - Loading states
   - Error handling
   - Optimistic UI
   - Persistent cart

## Extending the Application

### Adding a New Feature

1. Create feature folder: `features/wishlist/`
2. Define types: `shared/types/wishlist.ts`
3. Create API service: `features/wishlist/api/wishlistApi.ts`
4. Create Zustand store: `features/wishlist/store/wishlistStore.ts`
5. Create TanStack Query hooks: `features/wishlist/hooks/useWishlistQuery.ts`
6. Create controller hook: `features/wishlist/hooks/useWishlist.ts`
7. Build components: `features/wishlist/components/`

### Adding Server Validation

Example: Validate cart items against server:

```typescript
// In useCart.ts
const { data: product } = useProduct(item.productId);
const isValid = product?.price === item.price;
```

### Adding URL State Sync

Use Next.js router to sync filter state with URL:

```typescript
const router = useRouter();
const searchParams = useSearchParams();

// Sync Zustand state with URL
useEffect(() => {
  const category = searchParams.get('category');
  setCategory(category);
}, [searchParams]);
```

