'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { ShoppingCart, Heart, Share2, ChevronRight, Star, Minus, Plus, ShieldCheck, Truck, RotateCcw, CheckCircle, AlertCircle } from 'lucide-react';
import { products } from '@/data/products';
import { getReviewsByProductId } from '@/data/reviews';
import { seller, shippingInfo, buyerProtection } from '@/data/seller';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const categoryLabels: Record<string, string> = {
  grains: 'Grains & Flours',
  spices: 'Spices',
  proteins: 'Proteins',
  snacks: 'Snacks',
  beverages: 'Beverages',
  other: 'Other',
};

export default function ProductDetailPage() {
  const params = useParams();
  const product = products.find(p => p.id === params.id);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(product?.moq || 1);
  const [wishlisted, setWishlisted] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);
  const [reviewFilter, setReviewFilter] = useState<number | 'all'>('all');
  const [reviewSort, setReviewSort] = useState<'latest' | 'oldest' | 'highest' | 'lowest' | 'helpful'>('latest');

  if (!product) {
    return (
      <>
        <Header />
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <AlertCircle size={48} className="mx-auto text-gray-400 mb-4" />
            <h1 className="text-2xl font-bold text-gray-800 mb-2">Product Not Found</h1>
            <p className="text-gray-600 mb-6">The product you are looking for does not exist or has been removed.</p>
            <Link href="/" className="inline-flex items-center bg-[#028014] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#016612] transition-colors">Go Home</Link>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  const relatedProducts = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
  const productReviews = getReviewsByProductId(product.id);
  const avgRating = productReviews.length ? productReviews.reduce((s, r) => s + r.rating, 0) / productReviews.length : 0;
  const ratingCounts = [0, 0, 0, 0, 0];
  productReviews.forEach(r => { if (r.rating >= 1 && r.rating <= 5) ratingCounts[r.rating - 1]++; });

  const filteredReviews = productReviews.filter(r => reviewFilter === 'all' || r.rating === reviewFilter);
  const sortedReviews = [...filteredReviews].sort((a, b) => {
    if (reviewSort === 'latest') return new Date(b.date).getTime() - new Date(a.date).getTime();
    if (reviewSort === 'oldest') return new Date(a.date).getTime() - new Date(b.date).getTime();
    if (reviewSort === 'highest') return b.rating - a.rating;
    if (reviewSort === 'lowest') return a.rating - b.rating;
    return b.helpful - a.helpful;
  });

  const subtotal = product.price * quantity;
  const allImages = product.images && product.images.length > 0 ? product.images : [product.image];

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({ title: product.name, text: product.description, url: window.location.href });
    } else {
      await navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  const handleAddToCart = () => {
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const renderStars = (rating: number) => {
    const full = Math.floor(rating);
    const half = rating % 1 >= 0.5;
    const empty = 5 - full - (half ? 1 : 0);
    return <>{'★'.repeat(full)}{half && '½'}{'☆'.repeat(empty)}</>;
  };

  const badgeColors: Record<string, string> = {
    'New': 'bg-blue-500',
    'Best Seller': 'bg-amber-500',
    'Organic': 'bg-green-600',
    'Verified': 'bg-purple-500',
    'Discount': 'bg-red-500',
  };

  return (
    <>
      <Header />
      <div className="min-h-screen bg-gray-50 -mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
            <Link href="/" className="hover:text-[#028014] transition-colors">Home</Link>
            <ChevronRight size={14} />
            <Link href="/" className="hover:text-[#028014] transition-colors">{categoryLabels[product.category]}</Link>
            <ChevronRight size={14} />
            <span className="text-gray-800 font-medium">{product.name}</span>
          </nav>

          {/* Product Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 bg-white rounded-xl shadow-sm border p-6 mb-8">
            {/* Left: Gallery */}
            <div>
              <div className="relative aspect-square bg-gray-100 rounded-lg overflow-hidden group mb-4">
                <img src={allImages[selectedImage]} alt={product.name} className="w-full h-full object-contain p-4 group-hover:scale-110 transition-transform duration-500" />
                {product.badges && product.badges.length > 0 && (
                  <div className="absolute top-3 left-3 flex flex-col gap-2">
                    {product.badges.map(badge => (
                      <span key={badge} className={`${badgeColors[badge] || 'bg-gray-500'} text-white text-xs font-bold px-3 py-1 rounded-full`}>{badge}</span>
                    ))}
                    {product.discount && (
                      <span className="bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full">-{product.discount}%</span>
                    )}
                  </div>
                )}
              </div>
              {allImages.length > 1 && (
                <div className="flex gap-3 overflow-x-auto pb-2">
                  {allImages.map((img, i) => (
                    <button key={i} onClick={() => setSelectedImage(i)} className={`w-20 h-20 rounded-lg overflow-hidden border-2 flex-shrink-0 transition-colors ${i === selectedImage ? 'border-[#028014]' : 'border-gray-200 hover:border-gray-400'}`}>
                      <img src={img} alt="" className="w-full h-full object-contain p-1" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right: Info */}
            <div className="flex flex-col gap-5">
              {/* Name & Status */}
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>
                <div className="flex items-center gap-3 flex-wrap">
                  <span className={`inline-flex items-center gap-1 text-sm font-medium ${product.inStock ? 'text-green-600' : 'text-red-500'}`}>
                    {product.inStock ? <CheckCircle size={16} /> : <AlertCircle size={16} />}
                    {product.inStock ? product.stockLevel === 'low' ? 'Low Stock' : 'In Stock' : 'Out of Stock'}
                  </span>
                  {product.stockLevel === 'low' && <span className="text-xs text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full">Only few left</span>}
                </div>
              </div>

              {/* Rating */}
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1 text-yellow-500 text-sm">
                  {renderStars(product.rating || 0)}
                </div>
                <span className="text-sm font-semibold text-gray-800">{product.rating}</span>
                <span className="text-sm text-gray-400">({product.reviews} reviews)</span>
              </div>

              {/* Price */}
              <div className="flex items-end gap-3">
                <span className="text-3xl font-bold text-[#028014]">€{product.price.toFixed(2)}</span>
                {product.originalPrice && (
                  <>
                    <span className="text-lg text-gray-400 line-through">€{product.originalPrice.toFixed(2)}</span>
                    <span className="text-sm font-semibold text-red-500 bg-red-50 px-2 py-0.5 rounded">-{product.discount}%</span>
                  </>
                )}
                <span className="text-sm text-gray-500 ml-1">/ {product.unit}</span>
              </div>

              {/* Features */}
              {product.features && (
                <div className="flex flex-wrap gap-2">
                  {product.features.map((f, i) => (
                    <span key={i} className="inline-flex items-center gap-1 text-xs bg-gray-100 text-gray-700 px-3 py-1.5 rounded-full">
                      <CheckCircle size={12} className="text-[#028014]" /> {f}
                    </span>
                  ))}
                </div>
              )}

              {/* Quantity */}
              <div className="flex items-center gap-4">
                <span className="text-sm font-semibold text-gray-700">Quantity:</span>
                <div className="flex items-center border border-gray-300 rounded-lg">
                  <button onClick={() => setQuantity(Math.max(product.moq || 1, quantity - 1))} className="px-3 py-2 text-gray-600 hover:bg-gray-50 transition-colors"><Minus size={16} /></button>
                  <span className="px-4 py-2 text-sm font-semibold text-gray-800 min-w-[40px] text-center">{quantity}</span>
                  <button onClick={() => setQuantity(quantity + 1)} className="px-3 py-2 text-gray-600 hover:bg-gray-50 transition-colors"><Plus size={16} /></button>
                </div>
                {product.moq && product.moq > 1 && <span className="text-xs text-gray-400">Min. order: {product.moq}</span>}
              </div>

              {/* Subtotal */}
              <div className="text-sm text-gray-500">Subtotal: <span className="font-bold text-gray-800">€{subtotal.toFixed(2)}</span></div>

              {/* Actions */}
              <div className="flex flex-wrap gap-3">
                <button onClick={handleAddToCart} className={`flex-1 min-w-[180px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-semibold text-sm transition-all ${addedToCart ? 'bg-green-600 text-white' : 'bg-[#028014] text-white hover:bg-[#016612]'}`}>
                  {addedToCart ? <><CheckCircle size={18} /> Added!</> : <><ShoppingCart size={18} /> Add to Cart</>}
                </button>
                <button className="flex-1 min-w-[140px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-semibold text-sm bg-[#F44235] text-white hover:bg-[#d9362d] transition-colors">
                  Buy Now
                </button>
                <button onClick={() => setWishlisted(!wishlisted)} className={`p-3 rounded-lg border transition-colors ${wishlisted ? 'bg-red-50 border-red-200 text-red-500' : 'border-gray-200 text-gray-400 hover:border-gray-300 hover:text-gray-600'}`}>
                  <Heart size={20} fill={wishlisted ? 'currentColor' : 'none'} />
                </button>
                <button onClick={handleShare} className="p-3 rounded-lg border border-gray-200 text-gray-400 hover:border-gray-300 hover:text-gray-600 transition-colors">
                  <Share2 size={20} />
                </button>
              </div>

              {/* Seller Info */}
              <div className="border rounded-lg p-4 mt-2">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gray-100 overflow-hidden">
                    <img src={seller.logo} alt={seller.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-gray-800">{seller.name}</span>
                      {seller.verified && <CheckCircle size={14} className="text-blue-500" />}
                      <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${seller.tier === 'Gold' ? 'bg-yellow-100 text-yellow-700' : seller.tier === 'Platinum' ? 'bg-gray-100 text-gray-700' : 'bg-orange-100 text-orange-700'}`}>{seller.tier}</span>
                    </div>
                    <div className="flex items-center gap-3 text-xs text-gray-500 mt-1">
                      <span className="flex items-center gap-1"><Star size={12} className="text-yellow-500" /> {seller.rating}</span>
                      <span>{seller.totalOrders.toLocaleString()} orders</span>
                      <span>{seller.location}</span>
                    </div>
                  </div>
                  <button className="text-xs font-semibold text-[#028014] border border-[#028014] px-4 py-2 rounded-lg hover:bg-[#028014] hover:text-white transition-colors">Visit Store</button>
                </div>
              </div>
            </div>
          </div>

          {/* Description & Specs */}
          <div className="bg-white rounded-xl shadow-sm border p-6 mb-8">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Product Details</h2>
            <p className="text-gray-600 leading-relaxed mb-6">{product.description}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { label: 'SKU', value: product.sku },
                { label: 'Brand', value: product.brand },
                { label: 'Category', value: categoryLabels[product.category] },
                { label: 'Weight', value: product.weight },
                { label: 'Unit', value: product.unit },
                { label: 'Origin', value: product.origin },
                { label: 'Storage', value: product.storage },
                { label: 'Ingredients', value: product.ingredients },
              ].map((item, i) => (
                <div key={i} className="bg-gray-50 rounded-lg p-3">
                  <span className="text-xs font-semibold text-gray-400 uppercase">{item.label}</span>
                  <p className="text-sm font-medium text-gray-800 mt-1">{item.value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Buyer Protection + Shipping */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="bg-white rounded-xl shadow-sm border p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4">Buyer Protection</h2>
              <div className="space-y-4">
                {buyerProtection.map((item, i) => (
                  <div key={i} className="flex gap-3">
                    <span className="text-2xl">{item.icon}</span>
                    <div>
                      <h3 className="font-semibold text-sm text-gray-800">{item.title}</h3>
                      <p className="text-xs text-gray-500 mt-0.5">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-sm border p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4">Shipping Info</h2>
              <div className="space-y-4">
                <div className="flex gap-3">
                  <Truck size={24} className="text-[#028014] mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-sm text-gray-800">{shippingInfo.method}</h3>
                    <p className="text-xs text-gray-500 mt-0.5">Estimated delivery: {shippingInfo.estimatedDays[0]}-{shippingInfo.estimatedDays[1]} business days</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <RotateCcw size={24} className="text-[#028014] mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-sm text-gray-800">Return Policy</h3>
                    <p className="text-xs text-gray-500 mt-0.5">30-day return policy. Items must be unopened and in original packaging. Contact us to initiate a return.</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <span className="text-xl mt-0.5">📍</span>
                  <div>
                    <h3 className="font-semibold text-sm text-gray-800">Delivery Regions</h3>
                    <p className="text-xs text-gray-500 mt-0.5">{shippingInfo.regions.join(', ')}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Reviews */}
          <div className="bg-white rounded-xl shadow-sm border p-6 mb-8">
            <h2 className="text-lg font-bold text-gray-900 mb-6">Customer Reviews</h2>
            {productReviews.length === 0 ? (
              <div className="text-center py-12">
                <Star size={48} className="mx-auto text-gray-300 mb-4" />
                <p className="text-gray-500 text-lg">No reviews yet.</p>
                <p className="text-gray-400 text-sm mt-1">Be the first to review this product.</p>
              </div>
            ) : (
              <>
                {/* Summary */}
                <div className="flex flex-col sm:flex-row gap-8 mb-8 p-4 bg-gray-50 rounded-lg">
                  <div className="text-center sm:text-left">
                    <div className="text-4xl font-bold text-gray-900">{avgRating.toFixed(1)}</div>
                    <div className="flex items-center gap-1 text-yellow-500 text-sm mt-1 justify-center sm:justify-start">{renderStars(Math.round(avgRating))}</div>
                    <p className="text-sm text-gray-500 mt-1">{productReviews.length} reviews</p>
                  </div>
                  <div className="flex-1 space-y-1.5">
                    {[5, 4, 3, 2, 1].map(star => (
                      <div key={star} className="flex items-center gap-2 text-sm">
                        <span className="text-gray-600 w-8">{star}★</span>
                        <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div className="h-full bg-yellow-400 rounded-full transition-all" style={{ width: `${(ratingCounts[star - 1] / productReviews.length) * 100}%` }} />
                        </div>
                        <span className="text-gray-400 w-8 text-xs">{ratingCounts[star - 1]}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Filters */}
                <div className="flex flex-wrap items-center gap-3 mb-6">
                  <div className="flex flex-wrap gap-2">
                    {(['all', 5, 4, 3, 2, 1] as const).map(filter => (
                      <button key={String(filter)} onClick={() => setReviewFilter(filter)} className={`px-3 py-1.5 text-xs font-medium rounded-full transition-colors ${reviewFilter === filter ? 'bg-[#028014] text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
                        {filter === 'all' ? 'All Reviews' : `${filter} Stars`}
                      </button>
                    ))}
                  </div>
                  <select value={reviewSort} onChange={e => setReviewSort(e.target.value as 'latest' | 'oldest' | 'highest' | 'lowest' | 'helpful')} className="ml-auto px-3 py-1.5 text-xs border border-gray-200 rounded-lg bg-white text-gray-600">
                    <option value="latest">Latest</option>
                    <option value="oldest">Oldest</option>
                    <option value="highest">Highest Rating</option>
                    <option value="lowest">Lowest Rating</option>
                    <option value="helpful">Most Helpful</option>
                  </select>
                </div>

                {/* Reviews List */}
                <div className="space-y-5">
                  {sortedReviews.map(review => (
                    <div key={review.id} className="border-b border-gray-100 pb-5 last:border-0">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-full bg-[#028014]/10 flex items-center justify-center text-sm font-bold text-[#028014] flex-shrink-0">{review.customerName.charAt(0)}</div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-semibold text-sm text-gray-800">{review.customerName}</span>
                            {review.verifiedPurchase && <span className="text-xs text-blue-500 bg-blue-50 px-2 py-0.5 rounded-full font-medium">Verified Purchase ✓</span>}
                          </div>
                          <div className="flex items-center gap-2 mt-1">
                            <div className="flex items-center gap-0.5 text-yellow-500 text-xs">{renderStars(review.rating)}</div>
                            <span className="text-xs text-gray-400">{new Date(review.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                          </div>
                          <h4 className="font-semibold text-sm text-gray-800 mt-2">{review.title}</h4>
                          <p className="text-sm text-gray-600 mt-1 leading-relaxed">{review.text}</p>
                          <div className="flex items-center gap-4 mt-3">
                            <button className="text-xs text-gray-400 hover:text-gray-600 transition-colors">👍 Helpful ({review.helpful})</button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <div className="bg-white rounded-xl shadow-sm border p-6 mb-8">
              <h2 className="text-lg font-bold text-gray-900 mb-6">Related Products</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {relatedProducts.map(rp => (
                  <Link key={rp.id} href={`/products/${rp.id}`} className="group">
                    <div className="border rounded-lg overflow-hidden hover:shadow-md transition-shadow">
                      <div className="aspect-square bg-gray-100">
                        <img src={rp.image} alt={rp.name} className="w-full h-full object-contain p-3 group-hover:scale-105 transition-transform duration-300" />
                      </div>
                      <div className="p-3">
                        <h3 className="text-sm font-semibold text-gray-800 truncate">{rp.name}</h3>
                        <div className="flex items-center gap-1 text-yellow-500 text-xs mt-1">
                          {renderStars(rp.rating || 0)} <span className="text-gray-400 text-xs ml-1">({rp.reviews})</span>
                        </div>
                        <div className="text-sm font-bold text-[#028014] mt-1">€{rp.price.toFixed(2)} <span className="font-normal text-gray-400 text-xs">/ {rp.unit}</span></div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Recently Viewed - simulated */}
          <div className="bg-white rounded-xl shadow-sm border p-6 mb-8">
            <h2 className="text-lg font-bold text-gray-900 mb-6">Recently Viewed</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {products.filter(p => p.id !== product.id).slice(0, 4).map(rp => (
                <Link key={rp.id} href={`/products/${rp.id}`} className="group">
                  <div className="border rounded-lg overflow-hidden hover:shadow-md transition-shadow">
                    <div className="aspect-square bg-gray-100">
                      <img src={rp.image} alt={rp.name} className="w-full h-full object-contain p-3 group-hover:scale-105 transition-transform duration-300" />
                    </div>
                    <div className="p-3">
                      <h3 className="text-sm font-semibold text-gray-800 truncate">{rp.name}</h3>
                      <div className="text-sm font-bold text-[#028014] mt-1">€{rp.price.toFixed(2)}</div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Sticky Mobile Bar */}
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 lg:hidden z-40 shadow-lg">
          <div className="flex items-center gap-3 max-w-7xl mx-auto">
            <div className="flex-1 min-w-0">
              <div className="text-lg font-bold text-[#028014]">€{product.price.toFixed(2)}</div>
              <div className="flex items-center gap-2 mt-1">
                <div className="flex items-center border border-gray-200 rounded-md">
                  <button onClick={() => setQuantity(Math.max(product.moq || 1, quantity - 1))} className="px-2 py-1 text-gray-500"><Minus size={14} /></button>
                  <span className="px-2 py-1 text-xs font-semibold min-w-[24px] text-center">{quantity}</span>
                  <button onClick={() => setQuantity(quantity + 1)} className="px-2 py-1 text-gray-500"><Plus size={14} /></button>
                </div>
              </div>
            </div>
            <button onClick={handleAddToCart} className={`flex-1 px-4 py-3 rounded-lg text-sm font-semibold text-white transition-colors ${addedToCart ? 'bg-green-600' : 'bg-[#028014]'}`}>
              {addedToCart ? 'Added!' : 'Add to Cart'}
            </button>
            <button className="px-4 py-3 rounded-lg text-sm font-semibold text-white bg-[#F44235]">
              Buy Now
            </button>
          </div>
        </div>
        <div className="h-20 lg:hidden" />
      </div>
      <Footer />
    </>
  );
}