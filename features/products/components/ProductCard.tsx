'use client';

import Image from 'next/image';
import { Product } from '@/shared/types/product';
import { useCart } from '@/features/cart/hooks/useCart';
import { useState } from 'react';
import Link from 'next/link';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem, getItemQuantity } = useCart();
  const quantityInCart = getItemQuantity(product.id);
  const [isAdding, setIsAdding] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const handleAddToCart = async () => {
    setIsAdding(true);
    addItem({
      productId: product.id,
      name: product.title,
      price: product.price,
      image: product.image,
      quantity: 1,
    });
    setTimeout(() => setIsAdding(false), 300);
  };

  return (
    <div 
      className="group bg-white rounded-2xl shadow-lg overflow-hidden card-hover fade-in shine-effect"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link href={`/products/${product.id}`}>
        <div className="relative w-full h-64 bg-gradient-to-br from-gray-50 to-gray-100 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <Image
            src={product.image}
            alt={product.title}
            fill
            className={`object-contain p-4 transition-transform duration-500 ${
              isHovered ? 'scale-110' : 'scale-100'
            }`}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="absolute top-3 right-3">
            <span className="bg-gradient-to-r from-pink-500 to-rose-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
              {product.category.toUpperCase()}
            </span>
          </div>
        </div>
      </Link>

      <div className="p-5 bg-white">
        <Link href={`/products/${product.id}`}>
          <h3 className="font-bold text-lg mb-3 line-clamp-2 text-gray-800 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-purple-600 group-hover:to-pink-600 transition-all duration-300">
            {product.title}
          </h3>
        </Link>

        <div className="flex items-center gap-2 mb-4">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <span
                key={i}
                className={`text-lg ${
                  i < Math.round(product.rating.rate)
                    ? 'text-yellow-400'
                    : 'text-gray-300'
                }`}
              >
                ★
              </span>
            ))}
          </div>
          <span className="text-sm font-semibold text-gray-600">
            {product.rating.rate}
          </span>
          <span className="text-xs text-gray-400">
            ({product.rating.count} reviews)
          </span>
        </div>

        <div className="flex items-center justify-between mt-6">
          <div>
            <span className="text-3xl font-extrabold bg-gradient-to-r from-green-500 to-emerald-600 bg-clip-text text-transparent">
              ${product.price.toFixed(2)}
            </span>
          </div>

          <button
            onClick={handleAddToCart}
            disabled={isAdding}
            className={`relative px-6 py-3 rounded-xl font-bold text-sm shadow-lg transform transition-all duration-300 hover:scale-105 active:scale-95 disabled:opacity-50 overflow-hidden ${
              quantityInCart > 0
                ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white hover:from-green-600 hover:to-emerald-700'
                : 'bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-700 hover:to-pink-700'
            }`}
          >
            <span className="relative z-10 flex items-center gap-2">
              {isAdding ? (
                <>
                  <span className="animate-spin">⏳</span>
                  <span>Adding...</span>
                </>
              ) : quantityInCart > 0 ? (
                <>
                  <span>✓</span>
                  <span>In Cart ({quantityInCart})</span>
                </>
              ) : (
                <>
                  <span>🛒</span>
                  <span>Add to Cart</span>
                </>
              )}
            </span>
            <div className="absolute inset-0 bg-white opacity-0 hover:opacity-20 transition-opacity" />
          </button>
        </div>
      </div>
    </div>
  );
}

