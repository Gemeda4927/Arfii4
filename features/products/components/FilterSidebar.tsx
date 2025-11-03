'use client';

import { useFilterStore } from '../store/filterStore';
import { useCategories } from '../hooks/useProductsQuery';

interface FilterSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function FilterSidebar({ isOpen, onClose }: FilterSidebarProps) {
  const {
    searchQuery,
    selectedCategory,
    priceRange,
    sortOption,
    sortOrder,
    setSearchQuery,
    setCategory,
    setPriceRange,
    setSortOption,
    setSortOrder,
    resetFilters,
  } = useFilterStore();

  const { data: categories = [] } = useCategories();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex">
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Sidebar */}
      <div className="fixed right-0 top-0 h-full w-full sm:w-96 bg-white shadow-2xl overflow-y-auto slide-in-right">
        <div className="bg-gradient-to-br from-purple-600 to-pink-600 p-6 text-white">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-3">
              <span className="text-3xl">🔍</span>
              <h2 className="text-2xl font-extrabold">Filters & Search</h2>
            </div>
            <button
              onClick={onClose}
              className="w-10 h-10 flex items-center justify-center bg-white/20 hover:bg-white/30 rounded-full transition-all duration-300 hover:rotate-90 text-2xl font-bold"
            >
              ×
            </button>
          </div>
          <p className="text-white/90">Customize your shopping experience</p>
        </div>

        <div className="p-6 space-y-6">
          {/* Search */}
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
              <span>🔎</span>
              <span>Search Products</span>
            </label>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Type to search..."
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all duration-300 outline-none"
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
              <span>📦</span>
              <span>Category</span>
            </label>
            <select
              value={selectedCategory || ''}
              onChange={(e) => setCategory(e.target.value || null)}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all duration-300 outline-none bg-white font-semibold"
            >
              <option value="">All Categories</option>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </option>
              ))}
            </select>
          </div>

          {/* Price Range */}
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
              <span>💰</span>
              <span>Price Range</span>
            </label>
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-4 rounded-xl border-2 border-green-200">
              <div className="text-center mb-3">
                <span className="text-2xl font-extrabold bg-gradient-to-r from-green-500 to-emerald-600 bg-clip-text text-transparent">
                  ${priceRange[0]} - ${priceRange[1]}
                </span>
              </div>
              <div className="flex gap-3">
                <div className="flex-1">
                  <label className="text-xs text-gray-600 mb-1 block">Min</label>
                  <input
                    type="number"
                    value={priceRange[0]}
                    onChange={(e) =>
                      setPriceRange(Number(e.target.value), priceRange[1])
                    }
                    className="w-full px-3 py-2 border-2 border-gray-200 rounded-lg focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all outline-none"
                    min="0"
                  />
                </div>
                <div className="flex-1">
                  <label className="text-xs text-gray-600 mb-1 block">Max</label>
                  <input
                    type="number"
                    value={priceRange[1]}
                    onChange={(e) =>
                      setPriceRange(priceRange[0], Number(e.target.value))
                    }
                    className="w-full px-3 py-2 border-2 border-gray-200 rounded-lg focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all outline-none"
                    min="0"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Sort */}
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
              <span>🔀</span>
              <span>Sort Options</span>
            </label>
            <div className="space-y-3">
              <select
                value={sortOption}
                onChange={(e) =>
                  setSortOption(
                    e.target.value as 'name' | 'price' | 'rating' | 'popularity'
                  )
                }
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all duration-300 outline-none bg-white font-semibold"
              >
                <option value="popularity">⭐ Popularity</option>
                <option value="name">🔤 Name</option>
                <option value="price">💰 Price</option>
                <option value="rating">⭐ Rating</option>
              </select>
              <select
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value as 'asc' | 'desc')}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all duration-300 outline-none bg-white font-semibold"
              >
                <option value="desc">⬇️ Descending</option>
                <option value="asc">⬆️ Ascending</option>
              </select>
            </div>
          </div>

          {/* Reset */}
          <button
            onClick={resetFilters}
            className="w-full px-6 py-4 bg-gradient-to-r from-gray-400 to-gray-500 text-white rounded-xl font-bold hover:from-gray-500 hover:to-gray-600 transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg"
          >
            🔄 Reset All Filters
          </button>
        </div>
      </div>
    </div>
  );
}

