/**
 * TanStack Query Key Factory
 * Centralized query key management for type-safe cache invalidation
 */

export const productQueryKeys = {
  all: ['products'] as const,
  lists: () => [...productQueryKeys.all, 'list'] as const,
  list: (filters?: Record<string, unknown>) => 
    [...productQueryKeys.lists(), { filters }] as const,
  details: () => [...productQueryKeys.all, 'detail'] as const,
  detail: (id: number) => [...productQueryKeys.details(), id] as const,
  categories: () => [...productQueryKeys.all, 'categories'] as const,
  category: (category: string) => 
    [...productQueryKeys.all, 'category', category] as const,
  reviews: (productId: number) => 
    [...productQueryKeys.all, 'reviews', productId] as const,
};

