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
    if (!liked) {
      addToCart(product, quantity);
    }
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
    <div className="border rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow bg-white group">
      <Link href={`/products/${product.id}`}>
        <div className="relative h-48 w-full bg-gray-100 overflow-hidden">
          {product.image ? (
            <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center text-gray-400">
              <span className="text-sm">No image</span>
            </div>
          )}
        </div>

        <div className="p-3">
          <div className="flex items-center justify-between mb-1">
            <h3 className="font-semibold text-sm text-gray-800 leading-tight">{product.name}</h3>
            <div className="flex items-center gap-1 text-yellow-500 text-xs ml-2 shrink-0">
              <span>{renderStars(product.rating || 0)}</span>
              <span className="text-gray-400 text-xs">({product.reviews || 0})</span>
            </div>
          </div>

          <div className="text-sm font-bold text-[#028014] mb-2">
            €{product.price.toFixed(2)} <span className="font-normal text-gray-500 text-xs">/ {product.unit || 'unit'}</span>
          </div>
        </div>
      </Link>

      <div className="px-3 pb-3">
        <div className="flex items-center justify-between gap-1">
          <div className="flex items-center border border-gray-200 rounded-md">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="px-2 py-1 text-gray-500 hover:text-gray-800 hover:bg-gray-50 transition-colors text-sm"
            >
              −
            </button>
            <span className="px-2 py-1 text-sm font-medium text-gray-700 min-w-[20px] text-center">{quantity}</span>
            <button
              onClick={() => setQuantity(quantity + 1)}
              className="px-2 py-1 text-gray-500 hover:text-gray-800 hover:bg-gray-50 transition-colors text-sm"
            >
              +
            </button>
          </div>

          <button
            onClick={handleLike}
            className={`p-2 rounded-full transition-colors ${
              liked ? 'text-red-500' : 'text-gray-400 hover:text-red-400'
            }`}
            aria-label={liked ? 'Remove from cart' : 'Add to cart'}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill={liked ? 'currentColor' : 'none'}
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}