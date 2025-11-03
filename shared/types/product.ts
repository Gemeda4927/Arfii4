/**
 * Core Product Types
 */

export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: Rating;
}

export interface Rating {
  rate: number;
  count: number;
}

export interface ProductVariant {
  size?: string;
  color?: string;
  material?: string;
  [key: string]: string | undefined;
}

export interface CartItem {
  productId: number;
  name: string;
  price: number;
  quantity: number;
  image: string;
  variant?: ProductVariant;
  stockStatus?: 'in_stock' | 'low_stock' | 'out_of_stock';
}

export interface CartState {
  items: CartItem[];
  totalItems: number;
  totalPrice: number;
}

/**
 * Category Types
 */
export interface Category {
  id: string;
  name: string;
  slug: string;
  parentId?: string;
}

/**
 * Review Types
 */
export interface Review {
  id: string;
  productId: number;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  createdAt: string;
  updatedAt?: string;
}

export interface CreateReviewInput {
  productId: number;
  rating: number;
  comment: string;
  userName: string;
}

/**
 * API Response Types
 */
export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface SearchResponse {
  products: Product[];
  total: number;
  query: string;
}

/**
 * Filter Types
 */
export interface ProductFilters {
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  minRating?: number;
  brand?: string;
  sortBy?: 'name' | 'price' | 'rating' | 'popularity';
  sortOrder?: 'asc' | 'desc';
}

export interface FilterState {
  searchQuery: string;
  selectedCategory: string | null;
  priceRange: [number, number];
  sortOption: 'name' | 'price' | 'rating' | 'popularity';
  sortOrder: 'asc' | 'desc';
  availableFilters: {
    categories: string[];
    brands: string[];
    minRating: number;
  };
}

/**
 * Utility Types
 */
export type PartialProduct = Partial<Product> & Pick<Product, 'id'>;
export type CartItemUpdate = Partial<CartItem> & Pick<CartItem, 'productId'>;

