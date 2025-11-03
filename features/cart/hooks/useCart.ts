/**
 * Controller Hook: useCart
 * Combines cart state (Zustand) with server validation (TanStack Query)
 */

import { useMemo } from 'react';
import { useCartStore } from '../store/cartStore';
import { useProduct } from '@/features/products/hooks/useProductsQuery';
import { Product } from '@/shared/types/product';

export const useCart = () => {
  const cart = useCartStore();
  
  // Get product details for each cart item (for validation)
  const cartItemsWithDetails = useMemo(() => {
    return cart.items.map((item) => {
      // In a real app, you'd validate prices and stock here
      // For now, we'll just return the cart item
      return {
        ...item,
        // You could add validation here:
        // isValid: item.price === product?.price,
        // isInStock: product?.stock > item.quantity,
      };
    });
  }, [cart.items]);

  // Calculate shipping (mock - in real app, this would be a server call)
  const shippingCost = useMemo(() => {
    if (cart.totalPrice === 0) return 0;
    if (cart.totalPrice > 100) return 0; // Free shipping over $100
    return 10; // $10 flat rate
  }, [cart.totalPrice]);

  const totalWithShipping = cart.totalPrice + shippingCost;

  return {
    items: cartItemsWithDetails,
    totalItems: cart.totalItems,
    totalPrice: cart.totalPrice,
    shippingCost,
    totalWithShipping,
    addItem: cart.addItem,
    removeItem: cart.removeItem,
    updateQuantity: cart.updateItemQuantity,
    clearCart: cart.clearCart,
    getItemQuantity: cart.getItemQuantity,
    isEmpty: cart.items.length === 0,
  };
};

