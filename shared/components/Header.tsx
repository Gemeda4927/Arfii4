'use client';

import { useCart } from '@/features/cart/hooks/useCart';

interface HeaderProps {
  onCartClick: () => void;
  onFilterClick: () => void;
}

export function Header({ onCartClick, onFilterClick }: HeaderProps) {
  const { totalItems } = useCart();

  return (
    <header className="glass-effect sticky top-0 z-50 shadow-xl border-b border-white/20">
      <div className="container mx-auto px-4 md:px-6 py-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center shadow-lg">
            <span className="text-white text-xl font-bold">🛍️</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-extrabold gradient-text">
            Arfii Store
          </h1>
        </div>
        
        <div className="flex items-center gap-3">
          <button
            onClick={onFilterClick}
            className="group px-5 py-2.5 bg-white/80 hover:bg-white border border-gray-200 rounded-xl font-semibold text-gray-700 hover:text-purple-600 transition-all duration-300 shadow-md hover:shadow-lg hover:scale-105 active:scale-95 flex items-center gap-2"
          >
            <span>🔍</span>
            <span className="hidden sm:inline">Filters</span>
          </button>
          
          <button
            onClick={onCartClick}
            className="relative px-6 py-2.5 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-bold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 active:scale-95 flex items-center gap-2 group"
          >
            <span className="text-xl">🛒</span>
            <span className="hidden sm:inline">Cart</span>
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-gradient-to-r from-red-500 to-rose-500 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center shadow-lg animate-pulse bounce-in">
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}

