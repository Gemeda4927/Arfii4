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
      <div className="container mx-auto px-4 py-16 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="relative w-20 h-20 mx-auto mb-6">
            <div className="absolute inset-0 border-4 border-purple-200 rounded-full"></div>
            <div className="absolute inset-0 border-4 border-purple-600 rounded-full border-t-transparent animate-spin"></div>
          </div>
          <p className="text-2xl font-bold gradient-text">Loading product...</p>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="container mx-auto px-4 py-16 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">😕</div>
          <div className="text-red-500 text-2xl font-bold mb-4">Error loading product</div>
          <button
            onClick={() => router.back()}
            className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-bold hover:scale-105 transition-all shadow-lg"
          >
            ← Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 min-h-screen">
      <button
        onClick={() => router.back()}
        className="mb-6 px-6 py-3 bg-white/90 hover:bg-white rounded-xl font-semibold text-gray-700 hover:text-purple-600 transition-all duration-300 hover:scale-105 shadow-md flex items-center gap-2"
      >
        <span>←</span>
        <span>Back to Products</span>
      </button>

      <div className="grid md:grid-cols-2 gap-8 md:gap-12 mb-16 fade-in">
        {/* Product Image */}
        <div className="relative w-full h-96 md:h-[500px] bg-gradient-to-br from-white to-gray-100 rounded-3xl overflow-hidden shadow-2xl">
          <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent z-10" />
          <Image
            src={product.image}
            alt={product.title}
            fill
            className="object-contain p-8"
            sizes="(max-width: 768px) 100vw, 50vw"
            priority
          />
          <div className="absolute top-6 left-6 bg-gradient-to-r from-pink-500 to-rose-500 text-white text-sm font-bold px-4 py-2 rounded-full shadow-lg">
            {product.category.toUpperCase()}
          </div>
        </div>

        {/* Product Details */}
        <div className="bg-white/95 backdrop-blur-sm rounded-3xl p-8 shadow-2xl">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-6 gradient-text leading-tight">
            {product.title}
          </h1>
          
          <div className="flex items-center gap-3 mb-6">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <span
                  key={i}
                  className={`text-2xl ${
                    i < Math.round(product.rating.rate)
                      ? 'text-yellow-400'
                      : 'text-gray-300'
                  }`}
                >
                  ★
                </span>
              ))}
            </div>
            <span className="text-xl font-bold text-gray-700">
              {product.rating.rate}
            </span>
            <span className="text-gray-500">
              ({product.rating.count} reviews)
            </span>
          </div>

          <div className="mb-8">
            <span className="text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-green-500 to-emerald-600 bg-clip-text text-transparent">
              ${product.price.toFixed(2)}
            </span>
          </div>

          <p className="text-lg text-gray-700 mb-8 leading-relaxed">
            {product.description}
          </p>

          <div className="mb-8 p-4 bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl border-2 border-purple-200">
            <span className="text-sm font-semibold text-gray-600">Category: </span>
            <span className="text-lg font-bold gradient-text">
              {product.category.charAt(0).toUpperCase() + product.category.slice(1)}
            </span>
          </div>

          <button
            onClick={handleAddToCart}
            className={`w-full px-8 py-4 rounded-2xl font-bold text-lg shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95 flex items-center justify-center gap-3 ${
              quantityInCart > 0
                ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white hover:from-green-600 hover:to-emerald-700'
                : 'bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-700 hover:to-pink-700'
            }`}
          >
            <span className="text-2xl">
              {quantityInCart > 0 ? '✓' : '🛒'}
            </span>
            <span>
              {quantityInCart > 0
                ? `Add More (${quantityInCart} in cart)`
                : 'Add to Cart'}
            </span>
          </button>
        </div>
      </div>

      {/* Reviews Section */}
      <div className="mt-16 fade-in">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-extrabold gradient-text mb-4">
            Customer Reviews
          </h2>
          <p className="text-white/90 text-lg">Share your experience with others</p>
        </div>

        {/* Add Review Form */}
        <div className="bg-white/95 backdrop-blur-sm rounded-3xl p-8 mb-12 shadow-2xl">
          <h3 className="text-2xl font-bold mb-6 gradient-text flex items-center gap-2">
            <span>✍️</span>
            <span>Write a Review</span>
          </h3>
          <form onSubmit={handleSubmitReview} className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Your Name</label>
              <input
                type="text"
                value={reviewForm.userName}
                onChange={(e) =>
                  setReviewForm({ ...reviewForm, userName: e.target.value })
                }
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all outline-none"
                required
                placeholder="Enter your name"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Rating</label>
              <select
                value={reviewForm.rating}
                onChange={(e) =>
                  setReviewForm({
                    ...reviewForm,
                    rating: Number(e.target.value),
                  })
                }
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all outline-none bg-white font-semibold"
              >
                {[5, 4, 3, 2, 1].map((rating) => (
                  <option key={rating} value={rating}>
                    {'⭐'.repeat(rating)} {rating} {rating === 1 ? 'Star' : 'Stars'}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Your Review</label>
              <textarea
                value={reviewForm.comment}
                onChange={(e) =>
                  setReviewForm({ ...reviewForm, comment: e.target.value })
                }
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all outline-none resize-none"
                rows={5}
                required
                placeholder="Share your thoughts about this product..."
              />
            </div>
            <button
              type="submit"
              disabled={isAddingReview}
              className="w-full px-6 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-bold hover:from-purple-700 hover:to-pink-700 disabled:opacity-50 transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg"
            >
              {isAddingReview ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="animate-spin">⏳</span>
                  <span>Submitting...</span>
                </span>
              ) : (
                <span>Submit Review</span>
              )}
            </button>
          </form>
        </div>

        {/* Reviews List */}
        <div className="space-y-4">
          {reviews.length === 0 ? (
            <div className="bg-white/95 backdrop-blur-sm rounded-3xl p-12 text-center shadow-xl">
              <div className="text-6xl mb-4">💬</div>
              <p className="text-gray-500 text-xl font-semibold mb-2">No reviews yet</p>
              <p className="text-gray-400">Be the first to review this product!</p>
            </div>
          ) : (
            reviews.map((review) => (
              <div
                key={review.id}
                className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 fade-in"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg">
                    {review.userName.charAt(0).toUpperCase()}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-bold text-gray-800">{review.userName}</span>
                      <span className="text-yellow-400 text-lg">
                        {'★'.repeat(review.rating)}
                      </span>
                    </div>
                    <span className="text-sm text-gray-500">
                      {new Date(review.createdAt).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </span>
                  </div>
                </div>
                <p className="text-gray-700 leading-relaxed">{review.comment}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
