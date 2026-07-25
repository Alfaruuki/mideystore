'use client';

import { useState } from "react";
import Link from "next/link";
import { Eye, ShoppingCart } from 'lucide-react';
import HeroCarousel from "../components/HeroCarousel";
import ProductCard from "../components/ProductCard";
import Footer from "../components/Footer";
import { products } from "../data/products";
import { useCart } from '@/context/CartContext';

export default function Home() {
  const { addToCart } = useCart();
  const [activeCategory, setActiveCategory] = useState("Grains & Flours");
  const [showAllMobile, setShowAllMobile] = useState(false);
  const [showAllHandpicked, setShowAllHandpicked] = useState(false);
  const [activeOverlayId, setActiveOverlayId] = useState<string | null>(null);

  const categories = [
    "Grains & Flours",
    "Spices",
    "Proteins",
    "Snacks",
    "Cooking Oils & Butters",
    "Tea",
  ];

  const categoryToSlug: Record<string, string> = {
    "Grains & Flours": "grains",
    "Spices": "spices",
    "Proteins": "proteins",
    "Snacks": "snacks",
    "Cooking Oils & Butters": "cooking-oils",
    "Tea": "",
  };

  const filteredProducts = products.filter(p => p.category === categoryToSlug[activeCategory]);

  const cardSections = [
    { title: "Best Sellers", slug: "best-sellers" },
    { title: "Trending Now", slug: "trending-now" },
    { title: "New Arrivals", slug: "new-arrivals" },
  ];

  return (
    <main>
      <HeroCarousel />

      <section id="products" className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex items-center justify-between bg-[#028014] text-white px-6 py-4 rounded-lg -mx-6">
          <h3 className="text-2xl font-bold text-white">Products</h3>
          <a href="/collection/all" className="inline-flex items-center rounded-full bg-[#F44235] px-5 py-2 text-sm font-semibold text-white hover:bg-[#E53935] transition-colors">See all</a>
        </div>

        <div className="mt-6 flex gap-3 overflow-x-auto pb-2 flex-nowrap md:flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm whitespace-nowrap ${
                activeCategory === cat
                  ? "bg-[#FFEB3B] text-gray-900"
                  : "bg-gray-100 text-gray-700"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-6">
          {filteredProducts.length > 0 ? (
            filteredProducts.slice(0, showAllMobile ? filteredProducts.length : 3).map((p, i) => (
              <div key={p.id} className={i >= 2 && !showAllMobile ? 'hidden sm:block' : ''}>
                <ProductCard product={p} />
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-12 text-gray-400">
              <p className="text-lg">No products yet</p>
              <p className="text-sm mt-1">Products in this category are coming soon.</p>
            </div>
          )}
        </div>
        {filteredProducts.length > (showAllMobile ? 0 : 3) && (
          <div className="mt-4 text-center">
            <button
              onClick={() => setShowAllMobile(!showAllMobile)}
              className="inline-flex items-center gap-1 px-4 py-2 rounded-lg border border-[#028014] text-[#028014] font-semibold text-sm hover:bg-[#028014] hover:text-white transition-colors"
            >
              {showAllMobile ? 'Show less' : `+${filteredProducts.length - 3} more`}
            </button>
          </div>
        )}
      </section>

      <section className="max-w-7xl mx-auto px-6 py-12 bg-gray-50">
        <div className="flex items-center justify-between bg-[#028014] text-white px-6 py-4 rounded-lg -mx-6">
          <h3 className="text-2xl font-bold text-white">Discover Popular Products</h3>
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          {cardSections.map((section) => (
            <div key={section.title} className="bg-white rounded-lg shadow-sm border p-4">
              <h4 className="font-semibold text-lg mb-4 text-[#028014]">{section.title}</h4>
              <div className="grid grid-cols-3 gap-3">
                {products.slice(0, 6).map((product) => (
                  <div key={product.id} className="flex flex-col items-center text-center group">
                    <div
                      className="relative w-full aspect-square bg-gray-100 rounded-md overflow-hidden mb-1.5"
                      onClick={() => setActiveOverlayId(activeOverlayId === product.id ? null : product.id)}
                    >
                      {product.image ? (
                        <img src={product.image} alt={product.name} className="w-full h-full object-contain p-2 group-hover:scale-110 transition-transform duration-300" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-400 text-xs">🍽️</div>
                      )}
                      {/* Hover/tap overlay */}
                      <div className={`absolute inset-0 bg-black/40 flex items-center justify-center gap-3 transition-opacity duration-200 ${
                        activeOverlayId === product.id
                          ? 'opacity-100'
                          : 'opacity-0 group-hover:opacity-100'
                      }`}>
                        <Link
                          href={`/products/${product.id}`}
                          onClick={() => setActiveOverlayId(null)}
                          className="w-9 h-9 rounded-full bg-white flex items-center justify-center hover:bg-[#028014] hover:text-white transition-colors shadow-md"
                          aria-label="Preview product"
                        >
                          <Eye size={16} />
                        </Link>
                        <button
                          onClick={(e) => { e.preventDefault(); addToCart(product, 1); setActiveOverlayId(null); }}
                          className="w-9 h-9 rounded-full bg-white flex items-center justify-center hover:bg-[#028014] hover:text-white transition-colors shadow-md"
                          aria-label="Add to cart"
                        >
                          <ShoppingCart size={16} />
                        </button>
                      </div>
                    </div>
                    <button
                      onClick={() => setActiveOverlayId(activeOverlayId === product.id ? null : product.id)}
                      className="text-xs font-medium text-gray-700 leading-tight group-hover:text-[#028014] transition-colors hover:underline sm:cursor-pointer"
                    >
                      {product.name}
                    </button>
                  </div>
                ))}
              </div>
              <a href={`/collection/${section.slug}`} className="mt-4 flex items-center justify-center gap-1 text-sm font-semibold text-[#F44235] hover:text-[#E53935] transition-colors">
                See all
                <span>→</span>
              </a>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="bg-[#028014] text-white px-6 py-6 rounded-lg -mx-6">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase text-[#FFEB3B]">Handpicked for you</p>
              <h2 className="mt-2 text-3xl md:text-4xl font-bold text-white">Explore Your Interests & Discover More</h2>
              <p className="mt-3 max-w-2xl text-white/80">Curated premium African products across categories.</p>
            </div>
            <a href="/collection/all" className="inline-flex items-center rounded-full bg-[#F44235] px-6 py-3 text-sm font-semibold text-white hover:bg-[#E53935] transition-colors">
              Shop All
            </a>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.slice(0, showAllHandpicked ? products.length : 4).map((product, i) => (
            <div key={product.id} className={i >= 2 && !showAllHandpicked ? 'hidden sm:block' : ''}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
        <div className="mt-8 text-center">
          <button
            onClick={() => setShowAllHandpicked(!showAllHandpicked)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-[#028014] text-[#028014] font-semibold text-sm hover:bg-[#028014] hover:text-white transition-colors"
          >
            {showAllHandpicked ? 'Show Less' : `Load More (${products.length - 4} more)`}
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
              className={`transition-transform ${showAllHandpicked ? 'rotate-180' : ''}`}
            >
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </button>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="rounded-3xl border border-[#0f2262] bg-[#f9fafb] p-8 shadow-sm">
          <div className="flex items-center justify-between bg-[#028014] text-white -m-8 p-6 rounded-t-3xl -mb-0">
            <p className="text-sm font-semibold uppercase text-[#e6f4ea]">Track your order</p>
          </div>
          <div className="mt-8">
            <h2 className="text-xl md:text-3xl font-bold text-gray-900">Have an order ID? See exactly where your shipment is.</h2>
            <p className="mt-4 text-sm md:text-base text-gray-600 hidden sm:block">Visit our tracking page and enter your order ID to get real-time delivery updates, shipment progress, and estimated arrival.</p>
            <div className="mt-6 flex flex-nowrap gap-2">
              <a href="/track-order" className="inline-flex items-center justify-center rounded-full bg-[#028014] px-4 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-[#028014] transition-colors flex-1">
                Track order
              </a>
              <a href="/support" className="inline-flex items-center justify-center rounded-full border border-gray-300 bg-white px-4 py-2.5 text-xs sm:text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors flex-1">
                Need other help?
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}