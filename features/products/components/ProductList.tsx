'use client';

import { useProducts } from '../hooks/useProducts';
import { ProductCard } from './ProductCard';

export function ProductList() {
  const { products, isLoading, error, totalCount } = useProducts();

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px]">
        <div className="relative w-16 h-16 mb-4">
          <div className="absolute inset-0 border-4 border-purple-200 rounded-full"></div>
          <div className="absolute inset-0 border-4 border-purple-600 rounded-full border-t-transparent animate-spin"></div>
        </div>
        <p className="text-xl font-semibold gradient-text">Loading amazing products...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] p-6">
        <div className="text-6xl mb-4">😕</div>
        <div className="text-red-500 text-xl font-bold mb-2">Oops! Something went wrong</div>
        <div className="text-gray-600">{error.message}</div>
      </div>
    );
  }

  return (
    <div className="fade-in">
      <div className="mb-8 text-center">
        <h2 className="text-4xl md:text-5xl font-extrabold gradient-text mb-3">
          Discover Products
        </h2>
        <p className="text-lg text-white/90 font-semibold">
          🎉 Showing <span className="text-yellow-300">{totalCount}</span> amazing products
        </p>
      </div>

      {products.length === 0 ? (
        <div className="text-center py-16">
          <div className="text-6xl mb-4">🔍</div>
          <p className="text-white text-2xl font-bold mb-2">No products found</p>
          <p className="text-white/80">Try adjusting your filters</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
          {products.map((product, index) => (
            <div
              key={product.id}
              className="fade-in"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

