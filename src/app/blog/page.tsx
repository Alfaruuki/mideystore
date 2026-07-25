'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Clock, User, ChevronRight, Mail, Search } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

// ─── DATA ───────────────────────────────────────────────────────────────────

const categories = [
  'All Articles', 'Export Guides', 'Market Insights', 'Supplier Stories',
  'Logistics', 'Trade Finance', 'Government Policies', 'Success Stories'
];

const articles = [
  {
    title: 'How African Exporters Can Meet Global Quality Standards',
    category: 'Export Guides',
    excerpt: 'A comprehensive guide to quality certification, packaging standards, and compliance requirements for African exporters targeting international markets.',
    readTime: '8 min read',
    date: '20 Nov 2024',
    author: 'Midey Foods Team',
    image: '/images/hero.png',
    featured: true
  },
  {
    title: 'The Future of African Export Infrastructure',
    category: 'Market Insights',
    excerpt: 'Exploring how digital platforms and improved logistics are transforming Africa\'s export capabilities.',
    readTime: '6 min read',
    date: '15 Nov 2024',
    author: 'Midey Foods Team',
    image: '/images/hero.png'
  },
  {
    title: 'How Escrow Payments Build Buyer Confidence',
    category: 'Trade Finance',
    excerpt: 'Understanding the role of secure payment systems in building trust between African suppliers and international buyers.',
    readTime: '5 min read',
    date: '12 Nov 2024',
    author: 'Midey Foods Team',
    image: '/images/hero.png'
  },
  {
    title: 'Export Documentation Checklist for African Suppliers',
    category: 'Export Guides',
    excerpt: 'A complete checklist of all documentation required for exporting agricultural products from Africa.',
    readTime: '7 min read',
    date: '8 Nov 2024',
    author: 'Midey Foods Team',
    image: '/images/hero.png'
  },
  {
    title: 'Why Product Standardization Matters for Global Trade',
    category: 'Export Guides',
    excerpt: 'How standardised products help African suppliers access premium international markets.',
    readTime: '5 min read',
    date: '5 Nov 2024',
    author: 'Midey Foods Team',
    image: '/images/hero.png'
  },
  {
    title: 'Cross-Border Trade Under AfCFTA: What Exporters Need to Know',
    category: 'Government Policies',
    excerpt: 'An overview of how the African Continental Free Trade Area is reshaping intra-African trade.',
    readTime: '8 min read',
    date: '1 Nov 2024',
    author: 'Midey Foods Team',
    image: '/images/hero.png'
  },
  {
    title: 'Choosing Reliable African Suppliers: A Buyer\'s Guide',
    category: 'Supplier Stories',
    excerpt: 'Key factors to consider when selecting verified suppliers on the Midey Foods platform.',
    readTime: '6 min read',
    date: '28 Oct 2024',
    author: 'Midey Foods Team',
    image: '/images/hero.png'
  }
];

const topics = [
  'Export Readiness', 'Agriculture', 'Manufacturing', 'Logistics',
  'Trade Finance', 'Supplier Verification', 'Quality Assurance', 'AfCFTA'
];

// ─── COMPONENT ──────────────────────────────────────────────────────────────

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState('All Articles');

  const filteredArticles = activeCategory === 'All Articles'
    ? articles
    : articles.filter(a => a.category === activeCategory);

  const featuredArticle = filteredArticles.find(a => a.featured);
  const gridArticles = filteredArticles.filter(a => !a.featured);

  return (
    <>
      <Header />
      <main className="min-h-screen bg-white">
        {/* ─── HERO ────────────────────────────────────────────────────────── */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[#028014] via-[#026b11] to-[#014a0c] -mt-12">
          <div className="absolute inset-0 bg-[url('/images/hero.png')] bg-cover bg-center opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 sm:py-28">
            <div className="max-w-3xl mx-auto text-center animate-fade-in">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm text-white text-xs font-semibold tracking-wide uppercase mb-6">
                Insights & Resources
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
                Insights That Power{' '}
                <span className="text-[#F44235]">African Trade</span>
              </h1>
              <p className="text-lg sm:text-xl text-white/80 max-w-2xl mx-auto leading-relaxed">
                Explore expert insights, export guides, supplier success stories, logistics updates, 
                and market intelligence designed to help businesses trade confidently across Africa 
                and global markets.
              </p>
              <div className="mt-8">
                <a
                  href="#articles"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-[#F44235] text-white rounded-xl font-semibold hover:bg-[#E53935] transition-colors shadow-lg"
                >
                  Browse Articles
                  <ArrowRight size={18} />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ─── CATEGORIES ──────────────────────────────────────────────────── */}
        <section id="articles" className="py-12 border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex gap-3 overflow-x-auto pb-2 flex-nowrap md:flex-wrap md:justify-center scrollbar-hide">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-5 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 ${
                    activeCategory === cat
                      ? 'bg-[#028014] text-white shadow-md'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* ─── FEATURED ARTICLE ──────────────────────────────────────────── */}
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            {featuredArticle && (
              <div className="group bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300">
                <div className="grid md:grid-cols-2">
                  <div className="h-64 md:h-full bg-gray-100 overflow-hidden">
                    <img
                      src={featuredArticle.image}
                      alt={featuredArticle.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-8 sm:p-12 flex flex-col justify-center">
                    <span className="inline-block px-3 py-1 rounded-full bg-[#F44235]/10 text-[#F44235] text-xs font-semibold mb-4 w-fit">
                      {featuredArticle.category}
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4 leading-tight">
                      {featuredArticle.title}
                    </h2>
                    <p className="text-gray-500 mb-6 leading-relaxed">{featuredArticle.excerpt}</p>
                    <div className="flex items-center gap-4 text-xs text-gray-400 mb-6">
                      <span className="flex items-center gap-1"><Clock size={14} /> {featuredArticle.readTime}</span>
                      <span className="flex items-center gap-1"><User size={14} /> {featuredArticle.author}</span>
                      <span>{featuredArticle.date}</span>
                    </div>
                    <a href="#" className="inline-flex items-center gap-2 text-[#028014] font-semibold text-sm hover:underline">
                      Read Article
                      <ArrowRight size={16} />
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* ─── ARTICLES GRID ──────────────────────────────────────────────── */}
        <section className="pb-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {gridArticles.map((article, i) => (
                <div key={i} className="group bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300">
                  <div className="h-48 bg-gray-100 overflow-hidden">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6">
                    <span className="inline-block px-3 py-1 rounded-full bg-[#028014]/10 text-[#028014] text-xs font-semibold mb-3">
                      {article.category}
                    </span>
                    <h3 className="text-lg font-bold text-gray-900 mb-2 leading-tight line-clamp-2">{article.title}</h3>
                    <p className="text-sm text-gray-500 mb-4 line-clamp-2">{article.excerpt}</p>
                    <div className="flex items-center gap-3 text-xs text-gray-400 mb-4">
                      <span className="flex items-center gap-1"><Clock size={14} /> {article.readTime}</span>
                      <span>{article.date}</span>
                    </div>
                    <a href="#" className="inline-flex items-center gap-1 text-sm text-[#028014] font-semibold hover:underline">
                      Read More
                      <ArrowRight size={14} />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── NEWSLETTER ─────────────────────────────────────────────────── */}
        <section className="py-20 bg-gradient-to-br from-[#028014] to-[#014a0c] relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('/images/hero.png')] bg-cover bg-center opacity-10" />
          <div className="relative max-w-2xl mx-auto px-4 sm:px-6 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Stay Ahead of African Trade</h2>
            <p className="text-white/80 mb-8">
              Receive export insights, logistics updates, market trends, and supplier resources 
              directly in your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-5 py-3.5 rounded-xl text-sm border-0 focus:ring-2 focus:ring-[#F44235] outline-none"
              />
              <button className="px-6 py-3.5 bg-[#F44235] text-white rounded-xl font-semibold text-sm hover:bg-[#E53935] transition-colors whitespace-nowrap">
                Subscribe
              </button>
            </div>
          </div>
        </section>

        {/* ─── POPULAR TOPICS ──────────────────────────────────────────────── */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <h2 className="text-2xl font-bold text-gray-900 text-center mb-8">Popular Topics</h2>
            <div className="flex flex-wrap justify-center gap-3">
              {topics.map(topic => (
                <button
                  key={topic}
                  onClick={() => setActiveCategory(topic === 'Export Readiness' ? 'Export Guides' : topic === 'Supplier Verification' ? 'Supplier Stories' : topic)}
                  className="px-5 py-3 bg-gray-50 border border-gray-100 rounded-xl text-sm font-medium text-gray-700 hover:bg-[#028014]/5 hover:border-[#028014]/20 hover:text-[#028014] transition-all"
                >
                  {topic}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* ─── CTA ────────────────────────────────────────────────────────── */}
        <section className="py-20 bg-gray-50 border-t border-gray-100">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Ready to Source Verified African Products?</h2>
            <p className="text-lg text-gray-500 mb-10">
              Discover trusted suppliers, secure transactions, and reliable global delivery through Midey Foods.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/collection/all" className="inline-flex items-center gap-2 px-8 py-4 bg-[#028014] text-white rounded-xl font-semibold hover:bg-[#016612] transition-colors shadow-lg">
                Browse Products
                <ArrowRight size={18} />
              </Link>
              <Link href="/signup" className="inline-flex items-center gap-2 px-8 py-4 border-2 border-gray-200 text-gray-700 rounded-xl font-semibold hover:bg-white transition-colors">
                Become a Supplier
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />

      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in { animation: fade-in 0.8s ease-out forwards; }
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
        .line-clamp-2 { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
      `}</style>
    </>
  );
}