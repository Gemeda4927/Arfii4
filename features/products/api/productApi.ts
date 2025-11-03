/**
 * Product API Service
 * Handles all product-related API calls
 */

import apiClient from '@/lib/api/client';
import { Product, Category, Review, CreateReviewInput, PaginatedResponse } from '@/shared/types/product';

/**
 * Get all products with optional filters
 */
export const getProducts = async (): Promise<Product[]> => {
  const response = await apiClient.get<Product[]>('/products');
  return response.data;
};

/**
 * Get products by category
 */
export const getProductsByCategory = async (category: string): Promise<Product[]> => {
  const response = await apiClient.get<Product[]>(`/products/category/${category}`);
  return response.data;
};

/**
 * Get single product by ID
 */
export const getProductById = async (id: number): Promise<Product> => {
  const response = await apiClient.get<Product>(`/products/${id}`);
  return response.data;
};

/**
 * Get all categories
 */
export const getCategories = async (): Promise<string[]> => {
  const response = await apiClient.get<string[]>('/products/categories');
  return response.data;
};

/**
 * Get limited products (for pagination demo)
 */
export const getLimitedProducts = async (limit: number = 20): Promise<Product[]> => {
  const response = await apiClient.get<Product[]>(`/products?limit=${limit}`);
  return response.data;
};

/**
 * Add product review
 * Note: Fake Store API doesn't support reviews, so this is a mock implementation
 */
export const addProductReview = async (input: CreateReviewInput): Promise<Review> => {
  // Mock implementation - in real app, this would POST to your backend
  const review: Review = {
    id: Date.now().toString(),
    productId: input.productId,
    userId: 'user-1',
    userName: input.userName,
    rating: input.rating,
    comment: input.comment,
    createdAt: new Date().toISOString(),
  };
  
  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 500));
  
  return review;
};

/**
 * Get product reviews (mock)
 */
export const getProductReviews = async (productId: number): Promise<Review[]> => {
  // Mock implementation - in real app, this would fetch from your backend
  await new Promise(resolve => setTimeout(resolve, 300));
  
  // Return empty array or mock reviews
  return [];
};

