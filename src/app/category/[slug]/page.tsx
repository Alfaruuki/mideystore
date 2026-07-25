'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ChevronRight, SlidersHorizontal, Grid3X3, List } from 'lucide-react';
import { products } from '@/data/products';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const categoryToSlug: Record<string, string> = {
  grains: 'Grains & Flours',
  spices: 'Spices',
  proteins: 'Proteins',
  snacks: 'Snacks',
  'cooking-oils': 'Cooking Oils & Butters',
  tea: 'Tea',
};

const slugToCategory: Record<string, string> = {
  grains: 'grains',
  spices: 'spices',
  proteins: 'proteins',
  snacks: 'snacks',
  'cooking-oils': 'cooking-oils',
  tea: '',
};

const categoryDescriptions: Record<string, string> = {
  grains: 'Premium grains and flours sourced directly from Nigerian farms.',
  spices: 'Authentic African spices and seasonings for traditional cooking.',
  proteins: 'High-quality dried fish, meat, and seafood products.',
  snacks: 'Traditional African snacks and treats.',
};

const categoryImages: Record<string, string> = {
  grains: '/images/ofadarice.png',
  spices: '/images/Egusi.png',
  proteins: '/images/kilishi.png',
  snacks: '/images/kulikuli.png',
};

export default function CategoryPage() {
  const params = useParams();
  const slug = params.slug as string;
  const categoryName = categoryToSlug[slug] || slug;
  const categoryKey = slugToCategory[slug] || '';
  const [sortBy, setSortBy] = useState('default');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const categoryProducts = categoryKey ? products.filter(p => p.category === categoryKey) : [];
  const hasProducts = categoryProducts.length > 0;

  const sortedProducts = [...categoryProducts].sort((a, b) => {
    if (sortBy === 'price-asc') return a.price - b.price;
    if (sortBy === 'price-desc') return b.price - a.price;
    if (sortBy === 'rating') return (b.rating || 0) - (a.rating || 0);
    if (sortBy === 'name') return a.name.localeCompare(b.name);
    return 0;
  });

  const renderStars = (rating: number) => {
    const full = Math.floor(rating);
    const half = rating % 1 >= 0.5;
    return <>{'★'.repeat(full)}{half && '½'}{'☆'.repeat(5 - full - (half ? 1 : 0))}</>;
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
            <span className="text-gray-800 font-medium">{categoryName}</span>
          </nav>

          {/* Category Hero */}
          <div className="bg-white rounded-xl shadow-sm border overflow-hidden mb-8">
            <div className="relative h-48 sm:h-56 bg-gradient-to-r from-[#028014] to-[#04a31a]">
              {categoryImages[categoryKey] && (
                <img src={categoryImages[categoryKey]} alt="" className="absolute right-0 bottom-0 h-full opacity-20 object-contain" />
              )}
              <div className="absolute inset-0 flex flex-col justify-center px-8 text-white">
                <h1 className="text-3xl sm:text-4xl font-bold mb-2">{categoryName}</h1>
                <p className="text-white/80 max-w-xl text-sm sm:text-base">
                  {categoryDescriptions[categoryKey] || 'Explore our selection of premium African products.'}
                </p>
                <div className="mt-3 flex items-center gap-3 text-sm text-white/70">
                  <span className="bg-white/20 px-3 py-1 rounded-full">{hasProducts ? `${categoryProducts.length} products` : 'Coming soon'}</span>
                </div>
              </div>
            </div>
          </div>

          {!hasProducts ? (
            <div className="bg-white rounded-xl shadow-sm border p-16 text-center">
              <div className="text-6xl mb-4">📦</div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">No Products Yet</h2>
              <p className="text-gray-500 mb-6 max-w-md mx-auto">Products in the "{categoryName}" category are being sourced and will be available soon. Check back later!</p>
              <Link href="/" className="inline-flex items-center bg-[#028014] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#016612] transition-colors">Browse Other Categories</Link>
            </div>
          ) : (
            <>
              {/* Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6 bg-white rounded-xl shadow-sm border p-4">
                <div className="flex items-center gap-3">
                  <SlidersHorizontal size={18} className="text-gray-400" />
                  <select
                    value={sortBy}
                    onChange={e => setSortBy(e.target.value)}
                    className="text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white text-gray-700 focus:outline-none focus:border-[#028014]"
                  >
                    <option value="default">Sort by: Default</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="rating">Highest Rated</option>
                    <option value="name">Name: A-Z</option>
                  </select>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 rounded-lg transition-colors ${viewMode === 'grid' ? 'bg-[#028014]/10 text-[#028014]' : 'text-gray-400 hover:text-gray-600'}`}
                  >
                    <Grid3X3 size={18} />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 rounded-lg transition-colors ${viewMode === 'list' ? 'bg-[#028014]/10 text-[#028014]' : 'text-gray-400 hover:text-gray-600'}`}
                  >
                    <List size={18} />
                  </button>
                  <span className="text-sm text-gray-400 ml-2">{sortedProducts.length} products</span>
                </div>
              </div>

              {/* Products Grid */}
              {viewMode === 'grid' ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {sortedProducts.map(product => (
                    <Link key={product.id} href={`/products/${product.id}`} className="group">
                      <div className="bg-white rounded-xl shadow-sm border overflow-hidden hover:shadow-md transition-shadow">
                        <div className="aspect-square bg-gray-100 overflow-hidden">
                          <img src={product.image} alt={product.name} className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-300" />
                        </div>
                        <div className="p-4">
                          <div className="flex items-start justify-between gap-2 mb-1">
                            <h3 className="font-semibold text-sm text-gray-800 leading-tight">{product.name}</h3>
                            {product.badges && product.badges.length > 0 && (
                              <span className="text-[10px] font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full shrink-0">{product.badges[0]}</span>
                            )}
                          </div>
                          <div className="flex items-center gap-1 text-yellow-500 text-xs mb-2">
                            {renderStars(product.rating || 0)}
                            <span className="text-gray-400 ml-1">({product.reviews})</span>
                          </div>
                          <div className="flex items-end gap-2">
                            <span className="text-lg font-bold text-[#028014]">€{product.price.toFixed(2)}</span>
                            {product.originalPrice && (
                              <span className="text-sm text-gray-400 line-through">€{product.originalPrice.toFixed(2)}</span>
                            )}
                            <span className="text-xs text-gray-400 ml-auto">/{product.unit}</span>
                          </div>
                          {product.discount && (
                            <div className="mt-2">
                              <span className="text-[10px] font-bold text-red-500 bg-red-50 px-2 py-0.5 rounded-full">-{product.discount}% OFF</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                /* List View */
                <div className="space-y-4">
                  {sortedProducts.map(product => (
                    <Link key={product.id} href={`/products/${product.id}`} className="block group">
                      <div className="bg-white rounded-xl shadow-sm border overflow-hidden hover:shadow-md transition-shadow flex">
                        <div className="w-32 h-32 sm:w-40 sm:h-40 bg-gray-100 shrink-0">
                          <img src={product.image} alt={product.name} className="w-full h-full object-contain p-3 group-hover:scale-105 transition-transform duration-300" />
                        </div>
                        <div className="p-4 flex-1 flex flex-col justify-center">
                          <div className="flex items-start justify-between">
                            <div>
                              <h3 className="font-semibold text-gray-800">{product.name}</h3>
                              <div className="flex items-center gap-1 text-yellow-500 text-xs mt-1">
                                {renderStars(product.rating || 0)}
                                <span className="text-gray-400 ml-1">({product.reviews})</span>
                              </div>
                            </div>
                            {product.badges && product.badges.length > 0 && (
                              <span className="text-[10px] font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full">{product.badges[0]}</span>
                            )}
                          </div>
                          <p className="text-sm text-gray-500 mt-1 line-clamp-1">{product.description}</p>
                          <div className="flex items-end gap-2 mt-2">
                            <span className="text-lg font-bold text-[#028014]">€{product.price.toFixed(2)}</span>
                            {product.originalPrice && (
                              <span className="text-sm text-gray-400 line-through">€{product.originalPrice.toFixed(2)}</span>
                            )}
                            <span className="text-xs text-gray-400">/{product.unit}</span>
                            {product.discount && (
                              <span className="text-[10px] font-bold text-red-500 bg-red-50 px-2 py-0.5 rounded-full">-{product.discount}%</span>
                            )}
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
}