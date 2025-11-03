/**
 * Controller Hook: useProducts
 * Combines filter state (Zustand) with product data (TanStack Query)
 */

import { useMemo } from 'react';
import { useProducts as useProductsQuery, useProductsByCategory } from './useProductsQuery';
import { useFilterStore } from '../store/filterStore';
import { Product } from '@/shared/types/product';
import { useDebounce } from '@/shared/hooks/useDebounce';

export const useProducts = () => {
  const { data: allProducts, isLoading, error } = useProductsQuery();
  const { data: categoryProducts, isLoading: isLoadingCategory } = useProductsByCategory(
    useFilterStore((state) => state.selectedCategory || '')
  );

  const filters = useFilterStore((state) => ({
    searchQuery: state.searchQuery,
    selectedCategory: state.selectedCategory,
    priceRange: state.priceRange,
    sortOption: state.sortOption,
    sortOrder: state.sortOrder,
  }));

  // Debounce search query
  const debouncedSearchQuery = useDebounce(filters.searchQuery, 300);

  // Determine which products to use
  const baseProducts = filters.selectedCategory && categoryProducts 
    ? categoryProducts 
    : allProducts || [];

  // Apply filters
  const filteredProducts = useMemo(() => {
    let filtered = [...baseProducts];

    // Search filter
    if (debouncedSearchQuery) {
      const query = debouncedSearchQuery.toLowerCase();
      filtered = filtered.filter(
        (product) =>
          product.title.toLowerCase().includes(query) ||
          product.description.toLowerCase().includes(query) ||
          product.category.toLowerCase().includes(query)
      );
    }

    // Price range filter
    filtered = filtered.filter(
      (product) =>
        product.price >= filters.priceRange[0] &&
        product.price <= filters.priceRange[1]
    );

    // Sort
    filtered.sort((a, b) => {
      let comparison = 0;

      switch (filters.sortOption) {
        case 'name':
          comparison = a.title.localeCompare(b.title);
          break;
        case 'price':
          comparison = a.price - b.price;
          break;
        case 'rating':
          comparison = a.rating.rate - b.rating.rate;
          break;
        case 'popularity':
          comparison = a.rating.count - b.rating.count;
          break;
      }

      return filters.sortOrder === 'asc' ? comparison : -comparison;
    });

    return filtered;
  }, [baseProducts, debouncedSearchQuery, filters]);

  return {
    products: filteredProducts,
    isLoading: isLoading || isLoadingCategory,
    error,
    totalCount: filteredProducts.length,
  };
};

