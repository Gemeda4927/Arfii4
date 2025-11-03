/**
 * Controller Hook: useProductDetails
 * Combines product data (TanStack Query) with selected variant (client state)
 */

import { useState } from 'react';
import { useProduct, useProductReviews, useAddProductReview } from './useProductsQuery';
import { ProductVariant } from '@/shared/types/product';

export const useProductDetails = (productId: number) => {
  const { data: product, isLoading, error } = useProduct(productId);
  const { data: reviews = [], isLoading: isLoadingReviews } = useProductReviews(productId);
  const addReviewMutation = useAddProductReview();

  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | undefined>();

  const handleAddReview = async (rating: number, comment: string, userName: string) => {
    try {
      await addReviewMutation.mutateAsync({
        productId,
        rating,
        comment,
        userName,
      });
    } catch (error) {
      console.error('Failed to add review:', error);
      throw error;
    }
  };

  return {
    product,
    reviews,
    isLoading: isLoading || isLoadingReviews,
    error,
    selectedVariant,
    setSelectedVariant,
    addReview: handleAddReview,
    isAddingReview: addReviewMutation.isPending,
  };
};

