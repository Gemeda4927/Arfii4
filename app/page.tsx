'use client';

import { ProductList } from '@/features/products/components/ProductList';
import { CartSidebar } from '@/features/cart/components/CartSidebar';
import { Header } from '@/shared/components/Header';
import { FilterSidebar } from '@/features/products/components/FilterSidebar';
import { useState } from 'react';

export default function Home() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  return (
    <main className="min-h-screen">
      <Header 
        onCartClick={() => setIsCartOpen(true)}
        onFilterClick={() => setIsFilterOpen(true)}
      />
      
      <div className="flex">
        <FilterSidebar 
          isOpen={isFilterOpen} 
          onClose={() => setIsFilterOpen(false)} 
        />
        
        <div className="flex-1 p-4 md:p-8">
          <ProductList />
        </div>
      </div>

      <CartSidebar 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
      />
    </main>
  );
}

