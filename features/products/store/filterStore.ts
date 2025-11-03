/**
 * Zustand Filter Store
 * Client state management for product search and filtering
 */

import { create } from 'zustand';
import { FilterState } from '@/shared/types/product';

interface FilterStore extends FilterState {
  // Actions
  setSearchQuery: (query: string) => void;
  setCategory: (category: string | null) => void;
  setPriceRange: (min: number, max: number) => void;
  setSortOption: (option: FilterState['sortOption']) => void;
  setSortOrder: (order: 'asc' | 'desc') => void;
  setAvailableFilters: (filters: FilterState['availableFilters']) => void;
  resetFilters: () => void;
}

const initialState: FilterState = {
  searchQuery: '',
  selectedCategory: null,
  priceRange: [0, 1000],
  sortOption: 'popularity',
  sortOrder: 'desc',
  availableFilters: {
    categories: [],
    brands: [],
    minRating: 0,
  },
};

export const useFilterStore = create<FilterStore>((set) => ({
  ...initialState,

  setSearchQuery: (query) => set({ searchQuery: query }),
  
  setCategory: (category) => set({ selectedCategory: category }),
  
  setPriceRange: (min, max) => set({ priceRange: [min, max] }),
  
  setSortOption: (option) => set({ sortOption: option }),
  
  setSortOrder: (order) => set({ sortOrder: order }),
  
  setAvailableFilters: (filters) => set({ availableFilters: filters }),
  
  resetFilters: () => set(initialState),
}));

