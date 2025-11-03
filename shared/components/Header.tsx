'use client';

import { useCart } from '@/features/cart/hooks/useCart';

interface HeaderProps {
  onCartClick: () => void;
  onFilterClick: () => void;
}

export function Header({ onCartClick, onFilterClick }: HeaderProps) {
  const { totalItems } = useCart();

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-800">E-Commerce Catalog</h1>
        
        <div className="flex items-center gap-4">
          <button
            onClick={onFilterClick}
            className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
          >
            Filters
          </button>
          
          <button
            onClick={onCartClick}
            className="relative px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Cart
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}

