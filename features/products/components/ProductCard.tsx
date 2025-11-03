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
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <Link href={`/products/${product.id}`}>
        <div className="relative w-full h-48 bg-gray-100">
          <Image
            src={product.image}
            alt={product.title}
            fill
            className="object-contain"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
      </Link>

      <div className="p-4">
        <Link href={`/products/${product.id}`}>
          <h3 className="font-semibold text-lg mb-2 line-clamp-2 hover:text-blue-600">
            {product.title}
          </h3>
        </Link>

        <div className="flex items-center gap-2 mb-2">
          <span className="text-yellow-500">★</span>
          <span className="text-sm text-gray-600">
            {product.rating.rate} ({product.rating.count})
          </span>
        </div>

        <div className="flex items-center justify-between mt-4">
          <span className="text-2xl font-bold text-green-600">
            ${product.price.toFixed(2)}
          </span>

          <button
            onClick={handleAddToCart}
            disabled={isAdding}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              quantityInCart > 0
                ? 'bg-green-600 text-white hover:bg-green-700'
                : 'bg-blue-600 text-white hover:bg-blue-700'
            } disabled:opacity-50`}
          >
            {isAdding
              ? 'Adding...'
              : quantityInCart > 0
              ? `In Cart (${quantityInCart})`
              : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  );
}

