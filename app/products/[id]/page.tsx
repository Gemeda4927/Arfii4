'use client';

import { useProductDetails } from '@/features/products/hooks/useProductDetails';
import { useCart } from '@/features/cart/hooks/useCart';
import Image from 'next/image';
import { useParams, useRouter } from 'next/navigation';
import { useState } from 'react';

export default function ProductPage() {
  const params = useParams();
  const router = useRouter();
  const productId = Number(params.id);
  
  const { product, reviews, isLoading, error, addReview, isAddingReview } = 
    useProductDetails(productId);
  const { addItem, getItemQuantity } = useCart();
  
  const [reviewForm, setReviewForm] = useState({
    rating: 5,
    comment: '',
    userName: '',
  });

  const quantityInCart = product ? getItemQuantity(product.id) : 0;

  const handleAddToCart = () => {
    if (!product) return;
    addItem({
      productId: product.id,
      name: product.title,
      price: product.price,
      image: product.image,
      quantity: 1,
    });
  };

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewForm.comment || !reviewForm.userName) return;

    try {
      await addReview(reviewForm.rating, reviewForm.comment, reviewForm.userName);
      setReviewForm({ rating: 5, comment: '', userName: '' });
      alert('Review added successfully!');
    } catch (error) {
      alert('Failed to add review');
    }
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">Loading product...</div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-red-500">Error loading product</div>
        <button
          onClick={() => router.back()}
          className="mt-4 px-4 py-2 bg-gray-200 rounded-lg"
        >
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <button
        onClick={() => router.back()}
        className="mb-6 text-blue-600 hover:text-blue-800"
      >
        ← Back to Products
      </button>

      <div className="grid md:grid-cols-2 gap-8 mb-12">
        {/* Product Image */}
        <div className="relative w-full h-96 bg-gray-100 rounded-lg">
          <Image
            src={product.image}
            alt={product.title}
            fill
            className="object-contain rounded-lg"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>

        {/* Product Details */}
        <div>
          <h1 className="text-3xl font-bold mb-4">{product.title}</h1>
          
          <div className="flex items-center gap-2 mb-4">
            <span className="text-yellow-500 text-2xl">★</span>
            <span className="text-lg">
              {product.rating.rate} ({product.rating.count} reviews)
            </span>
          </div>

          <div className="text-4xl font-bold text-green-600 mb-6">
            ${product.price.toFixed(2)}
          </div>

          <p className="text-gray-600 mb-6">{product.description}</p>

          <div className="mb-4">
            <span className="text-sm text-gray-500">Category: </span>
            <span className="font-medium">{product.category}</span>
          </div>

          <button
            onClick={handleAddToCart}
            className="w-full md:w-auto px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            {quantityInCart > 0
              ? `Add More (${quantityInCart} in cart)`
              : 'Add to Cart'}
          </button>
        </div>
      </div>

      {/* Reviews Section */}
      <div className="mt-12">
        <h2 className="text-2xl font-bold mb-6">Reviews</h2>

        {/* Add Review Form */}
        <form onSubmit={handleSubmitReview} className="mb-8 p-6 bg-gray-50 rounded-lg">
          <h3 className="font-semibold mb-4">Write a Review</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Your Name</label>
              <input
                type="text"
                value={reviewForm.userName}
                onChange={(e) =>
                  setReviewForm({ ...reviewForm, userName: e.target.value })
                }
                className="w-full px-4 py-2 border rounded-lg"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Rating</label>
              <select
                value={reviewForm.rating}
                onChange={(e) =>
                  setReviewForm({
                    ...reviewForm,
                    rating: Number(e.target.value),
                  })
                }
                className="w-full px-4 py-2 border rounded-lg"
              >
                {[5, 4, 3, 2, 1].map((rating) => (
                  <option key={rating} value={rating}>
                    {rating} Stars
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Comment</label>
              <textarea
                value={reviewForm.comment}
                onChange={(e) =>
                  setReviewForm({ ...reviewForm, comment: e.target.value })
                }
                className="w-full px-4 py-2 border rounded-lg"
                rows={4}
                required
              />
            </div>
            <button
              type="submit"
              disabled={isAddingReview}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
            >
              {isAddingReview ? 'Submitting...' : 'Submit Review'}
            </button>
          </div>
        </form>

        {/* Reviews List */}
        <div className="space-y-4">
          {reviews.length === 0 ? (
            <p className="text-gray-500">No reviews yet. Be the first to review!</p>
          ) : (
            reviews.map((review) => (
              <div key={review.id} className="p-4 border rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <span className="font-semibold">{review.userName}</span>
                  <span className="text-yellow-500">
                    {'★'.repeat(review.rating)}
                  </span>
                  <span className="text-sm text-gray-500">
                    {new Date(review.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <p className="text-gray-700">{review.comment}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

