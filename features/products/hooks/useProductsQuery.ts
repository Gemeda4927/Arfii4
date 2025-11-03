/**
 * TanStack Query Hooks for Products
 * Server state management
 */

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  getProducts,
  getProductById,
  getProductsByCategory,
  getCategories,
  addProductReview,
  getProductReviews,
} from '../api/productApi';
import { productQueryKeys } from '../api/queryKeys';
import { Product, Review, CreateReviewInput } from '@/shared/types/product';

/**
 * Get all products
 */
export const useProducts = () => {
  return useQuery({
    queryKey: productQueryKeys.list(),
    queryFn: getProducts,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

/**
 * Get product by ID
 */
export const useProduct = (id: number) => {
  return useQuery({
    queryKey: productQueryKeys.detail(id),
    queryFn: () => getProductById(id),
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
  });
};

/**
 * Get products by category
 */
export const useProductsByCategory = (category: string) => {
  return useQuery({
    queryKey: productQueryKeys.category(category),
    queryFn: () => getProductsByCategory(category),
    enabled: !!category,
    staleTime: 5 * 60 * 1000,
  });
};

/**
 * Get all categories
 */
export const useCategories = () => {
  return useQuery({
    queryKey: productQueryKeys.categories(),
    queryFn: getCategories,
    staleTime: 10 * 60 * 1000, // 10 minutes - categories change less frequently
  });
};

/**
 * Get product reviews
 */
export const useProductReviews = (productId: number) => {
  return useQuery({
    queryKey: productQueryKeys.reviews(productId),
    queryFn: () => getProductReviews(productId),
    enabled: !!productId,
    staleTime: 2 * 60 * 1000, // 2 minutes
  });
};

/**
 * Add product review mutation
 */
export const useAddProductReview = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: CreateReviewInput) => addProductReview(input),
    onSuccess: (newReview, variables) => {
      // Optimistically update the reviews cache
      queryClient.setQueryData<Review[]>(
        productQueryKeys.reviews(variables.productId),
        (oldReviews = []) => [...oldReviews, newReview]
      );

      // Invalidate to refetch
      queryClient.invalidateQueries({
        queryKey: productQueryKeys.reviews(variables.productId),
      });
    },
  });
};

