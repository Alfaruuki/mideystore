'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Product } from '@/types/product';
import { useCart } from '@/context/CartContext';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const [liked, setLiked] = useState(false);
  const [quantity, setQuantity] = useState(1);

  const handleLike = () => {
    setLiked(!liked);
  };

  const handleAddToCart = () => {
    addToCart(product, quantity);
  };

  const renderStars = (rating: number) => {
    const full = Math.floor(rating);
    const half = rating % 1 >= 0.5;
    const empty = 5 - full - (half ? 1 : 0);
    return (
      <>
        {'★'.repeat(full)}
        {half && '½'}
        {'☆'.repeat(empty)}
      </>
    );
  };

  return (
    <div className="border rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow bg-white group">
      <Link href={`/products/${product.id}`}>
        <div className="relative h-32 sm:h-48 w-full bg-gray-100 overflow-hidden">
          {product.image ? (
            <img src={product.image} alt={product.name} className="w-full h-full object-contain p-2 bg-white group-hover:scale-105 transition-transform duration-300" />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center text-gray-400">
              <span className="text-xs">No image</span>
            </div>
          )}
          
          {/* Heart icon - desktop only */}
          <button
            onClick={(e) => { e.preventDefault(); handleLike(); }}
            className={`hidden sm:block absolute top-2 right-2 p-1 sm:p-2 transition-all z-10 ${
              liked 
                ? 'text-red-600 scale-110' 
                : 'text-black hover:text-red-600 hover:scale-110'
            }`}
            aria-label={liked ? 'Remove from cart' : 'Add to cart'}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="28 sm:32"
              height="28 sm:32"
              viewBox="0 0 24 24"
              fill={liked ? 'currentColor' : 'none'}
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="drop-shadow-xl"
              style={{ filter: 'drop-shadow(0 2px 6px rgba(0,0,0,0.9))' }}
            >
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
          </button>
        </div>

        <div className="p-2 sm:p-3">
          <div className="mb-1">
            <h3 className="font-semibold text-xs sm:text-sm text-gray-800 leading-tight line-clamp-1">{product.name}</h3>
          </div>

          <div className="text-xs sm:text-sm font-bold text-[#028014] mb-1 sm:mb-2">
            €{product.price.toFixed(2)} <span className="font-normal text-gray-500 text-[10px] sm:text-xs">/ {product.unit || 'unit'}</span>
          </div>

          <div className="flex items-center gap-1 text-yellow-500 text-[10px] sm:text-xs mb-1 sm:mb-2">
            <span>{renderStars(product.rating || 0)}</span>
            <span className="text-gray-400 text-[10px] sm:text-xs">({product.reviews || 0})</span>
          </div>
        </div>
      </Link>

      <div className="px-2 pb-2 sm:px-3 sm:pb-3">
        <div className="flex items-center justify-between gap-1">
          <div className="flex items-center border border-gray-200 rounded-md">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="px-1.5 sm:px-2 py-1 text-gray-500 hover:text-gray-800 hover:bg-gray-50 transition-colors text-xs sm:text-sm"
            >
              −
            </button>
            <span className="px-1.5 sm:px-2 py-1 text-xs sm:text-sm font-medium text-gray-700 min-w-[16px] sm:min-w-[20px] text-center">{quantity}</span>
            <button
              onClick={() => setQuantity(quantity + 1)}
              className="px-1.5 sm:px-2 py-1 text-gray-500 hover:text-gray-800 hover:bg-gray-50 transition-colors text-xs sm:text-sm"
            >
              +
            </button>
          </div>

          <button
            onClick={handleAddToCart}
            className="flex items-center justify-center bg-[#028014] text-white rounded-md px-2 sm:px-3 py-1 text-xs sm:text-sm font-medium hover:bg-[#026b11] transition-colors"
            aria-label="Add to cart"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="sm:mr-1"
            >
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
            <span className="hidden sm:inline">Add</span>
          </button>
        </div>
      </div>
    </div>
  );
}