'use client';

import React, { useEffect, useState, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Search, ShoppingCart, User, ChevronDown, ChevronRight } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { products } from '@/data/products';

const currencyOptions = [
  { code: 'EUR', label: 'Euro', symbol: '€', flag: '🇪🇺' },
  { code: 'NGN', label: 'Naira', symbol: '₦', flag: '🇳🇬' },
  { code: 'USD', label: 'USD', symbol: '$', flag: '🇺🇸' },
  { code: 'GBP', label: 'Pounds', symbol: '£', flag: '🇬🇧' },
];

const Header = () => {
  const [selectedCurrency, setSelectedCurrency] = useState('EUR');
  const [currencyMenuOpen, setCurrencyMenuOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [allProductsOpen, setAllProductsOpen] = useState(false);
  const [categorySearch, setCategorySearch] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearchSuggestions, setShowSearchSuggestions] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [userName, setUserName] = useState<string | null>(null);
  const searchRef = useRef<HTMLDivElement>(null);
  const mobileSearchRef = useRef<HTMLDivElement>(null);
  const accountRef = useRef<HTMLDivElement>(null);
  const { cart } = useCart();
  const itemCount = Array.isArray(cart) ? cart.reduce((s, i) => s + (i.cartQuantity || 0), 0) : 0;

  useEffect(() => {
    // Fetch user from API using stored token
    const token = window.localStorage.getItem('mideyToken');
    if (token) {
      fetch('/api/auth/me', {
        headers: { 'Authorization': `Bearer ${token}` }
      })
        .then(res => res.json())
        .then(data => {
          if (data.user) {
            setUserName(data.user.name.split(' ')[0]);
          }
        })
        .catch(() => {});
    }
  }, []);

  useEffect(() => {
    const savedCurrency = window.localStorage.getItem('selectedCurrency');
    if (!savedCurrency) return;

    const timer = window.setTimeout(() => {
      setSelectedCurrency(savedCurrency);
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('mideyToken');
    localStorage.removeItem('mideyUser');
    setUserName(null);
    setAccountOpen(false);
  };

  const handleSelectCurrency = (code: string) => {
    setSelectedCurrency(code);
    window.localStorage.setItem('selectedCurrency', code);
    setCurrencyMenuOpen(false);
  };

  const currentCurrency = currencyOptions.find((item) => item.code === selectedCurrency) ?? currencyOptions[0];

  const searchSuggestions = searchQuery.trim()
    ? products.filter(p =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 8)
    : [];

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      const isInsideSearch = (searchRef.current && searchRef.current.contains(e.target as Node)) ||
                             (mobileSearchRef.current && mobileSearchRef.current.contains(e.target as Node));
      if (!isInsideSearch) {
        setShowSearchSuggestions(false);
      }
      if (accountRef.current && !accountRef.current.contains(e.target as Node)) {
        setAccountOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-transparent">
        {/* Main header row (white background) */}
        <div className="flex items-center justify-between py-4 px-2 sm:px-4 bg-white text-gray-900">
          <Link href="/" className="flex flex-col items-center group cursor-pointer">
            <div className="relative h-8 sm:h-10 w-40 sm:w-64">
              <Image src="/image.png" alt="Mideyfoods" fill className="object-contain" priority />
            </div>
            <span className="block mt-1 text-[10px] text-green-700 text-center">... Your sure way of eating healthy</span>
          </Link>

          <div className="hidden md:flex flex-1 max-w-2xl mx-12" ref={searchRef}>
            <div className="relative w-full">
              <div className="flex w-full bg-gray-100 rounded-md overflow-hidden border border-gray-200">
                <div className="flex items-center pl-4 pr-2 text-gray-400">
                  <Search size={20} />
                </div>
                <input
                  type="text"
                  placeholder="Search African foods, spices, fashion and more"
                  value={searchQuery}
                  onChange={(e) => { setSearchQuery(e.target.value); setShowSearchSuggestions(true); }}
                  onFocus={() => setShowSearchSuggestions(true)}
                  className="w-full py-3 bg-blue-100/50 text-sm outline-none placeholder:text-gray-500"
                />
                <button className="bg-[#028014] text-white px-8 py-3 font-semibold text-sm hover:bg-[#016612] transition-colors">
                  Search
                </button>
              </div>

              {/* Search Suggestions Dropdown */}
              {showSearchSuggestions && searchSuggestions.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-xl shadow-xl border border-gray-200 z-50 py-2 max-h-96 overflow-y-auto">
                  {searchSuggestions.map((product) => (
                    <Link
                      key={product.id}
                      href={`/products/${product.id}`}
                      onClick={() => { setShowSearchSuggestions(false); setSearchQuery(''); }}
                      className="flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 transition-colors"
                    >
                      <div className="w-10 h-10 rounded-lg bg-gray-100 overflow-hidden flex-shrink-0">
                        {product.image ? (
                          <img src={product.image} alt={product.name} className="w-full h-full object-contain p-1" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-gray-400 text-xs">🍽️</div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-800 truncate">{product.name}</p>
                        <p className="text-xs text-gray-400">€{product.price.toFixed(2)} / {product.unit}</p>
                      </div>
                      <ChevronRight size={14} className="text-gray-300 flex-shrink-0" />
                    </Link>
                  ))}
                  <div className="border-t border-gray-100 mt-1 pt-1 px-4 py-2">
                    <Link
                      href={`/collection/all`}
                      onClick={() => { setShowSearchSuggestions(false); setSearchQuery(''); }}
                      className="text-xs text-[#028014] font-semibold hover:underline"
                    >
                      View all {searchSuggestions.length} results →
                    </Link>
                  </div>
                </div>
              )}

              {/* No results */}
              {showSearchSuggestions && searchQuery.trim() && searchSuggestions.length === 0 && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-xl shadow-xl border border-gray-200 z-50 p-6 text-center">
                  <p className="text-sm text-gray-500">No products found for "{searchQuery}"</p>
                  <p className="text-xs text-gray-400 mt-1">Try a different search term</p>
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-6 relative">
            <Link href="/cart" className="relative">
              <ShoppingCart size={28} className="text-[#0f2262]" />
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold rounded-full h-5 w-5 flex items-center justify-center">
                {itemCount}
              </span>
            </Link>

            <div className="relative" ref={accountRef}>
              <div
                className="flex items-center gap-2 cursor-pointer"
                onClick={() => setAccountOpen(!accountOpen)}
              >
                <div className="bg-white rounded-full p-2 text-[#0f2262]">
                  <User size={20} />
                </div>
                <div className="hidden lg:flex items-center gap-1">
                  <span className="font-bold text-sm text-gray-900">
                    {userName ? `Hi, ${userName}` : 'Account'}
                  </span>
                  <ChevronDown size={14} className={`text-gray-500 transition-transform ${accountOpen ? 'rotate-180' : ''}`} />
                </div>
              </div>

              {accountOpen && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setAccountOpen(false)} />
                  <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-xl shadow-xl border border-gray-200 z-20 py-2">
                    {userName ? (
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center justify-between px-4 py-2.5 text-sm text-gray-700 hover:bg-[#028014] hover:text-white transition-colors"
                      >
                        Logout
                        <ChevronRight size={14} className="text-gray-400" />
                      </button>
                    ) : (
                      <Link
                        href="/login"
                        onClick={() => setAccountOpen(false)}
                        className="flex items-center justify-between px-4 py-2.5 text-sm text-gray-700 hover:bg-[#028014] hover:text-white transition-colors"
                      >
                        Login
                        <ChevronRight size={14} className="text-gray-400" />
                      </Link>
                    )}
                  </div>
                </>
              )}
            </div>

            <div className="relative">
              <div
                className="flex items-center gap-1 sm:gap-3 cursor-pointer"
                onClick={() => setCurrencyMenuOpen((open) => !open)}
              >
                <img
                  src={`https://flagcdn.com/w40/${currentCurrency.code === 'EUR' ? 'eu' : currentCurrency.code === 'NGN' ? 'ng' : currentCurrency.code === 'USD' ? 'us' : 'gb'}.png`}
                  alt={currentCurrency.label}
                  className="w-6 h-4 sm:w-8 sm:h-5 object-cover rounded-sm shadow-sm"
                />
                <div className="flex flex-col leading-none text-xs space-y-0.5">
                  <span className="hidden sm:block font-bold">Currency</span>
                  <span className="text-gray-600">{currentCurrency.code}</span>
                </div>
                <ChevronDown size={14} className="hidden sm:block ml-1 text-gray-500" />
              </div>

              {currencyMenuOpen && (
                <div className="absolute right-0 top-full mt-2 w-40 rounded-lg border border-gray-200 bg-white shadow-lg z-20">
                  {currencyOptions.map((currency) => (
                    <button
                      key={currency.code}
                      type="button"
                      onClick={() => handleSelectCurrency(currency.code)}
                      className="w-full text-left px-4 py-3 hover:bg-gray-100"
                    >
                      <div className="flex items-center gap-2">
                        <img
                          src={`https://flagcdn.com/w40/${currency.code === 'EUR' ? 'eu' : currency.code === 'NGN' ? 'ng' : currency.code === 'USD' ? 'us' : 'gb'}.png`}
                          alt={currency.label}
                          className="w-6 h-4 object-cover rounded-sm shadow-sm"
                        />
                        <span className="ml-2 text-sm text-gray-700">{currency.label}</span>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Top slim nav (moved below main row) */}
        <div className="w-full bg-[#028014] border-t border-transparent">
          <nav className="flex items-center gap-6 px-4 py-2 overflow-visible">
            <div className="relative">
              <button
                aria-label="Menu"
                className="p-2 rounded-md hover:bg-white/10"
                onClick={() => setMenuOpen((open) => !open)}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-white">
                  <path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>

              {menuOpen && (
                <>
                  <div className="fixed inset-0 z-20" onClick={() => setMenuOpen(false)} />
                  <div className="absolute top-full left-0 mt-2 w-56 bg-white rounded-lg shadow-lg border border-gray-200 z-30">
                    <Link href="/about" onClick={() => setMenuOpen(false)} className="flex items-center justify-between px-4 py-3 text-sm text-gray-700 hover:bg-[#028014] hover:text-white border-b border-gray-100">
                      About Us
                      <ChevronRight size={14} className="text-gray-400" />
                    </Link>
                    <Link href="/how-it-works" onClick={() => setMenuOpen(false)} className="flex items-center justify-between px-4 py-3 text-sm text-gray-700 hover:bg-[#028014] hover:text-white border-b border-gray-100">
                      How It Works
                      <ChevronRight size={14} className="text-gray-400" />
                    </Link>
                    <Link href="/blog" onClick={() => setMenuOpen(false)} className="flex items-center justify-between px-4 py-3 text-sm text-gray-700 hover:bg-[#028014] hover:text-white border-b border-gray-100">
                      Blog
                      <ChevronRight size={14} className="text-gray-400" />
                    </Link>
                    <Link href="/careers" onClick={() => setMenuOpen(false)} className="flex items-center justify-between px-4 py-3 text-sm text-gray-700 hover:bg-[#028014] hover:text-white border-b border-gray-100">
                      Careers
                      <ChevronRight size={14} className="text-gray-400" />
                    </Link>
                    <Link href="/contact" onClick={() => setMenuOpen(false)} className="flex items-center justify-between px-4 py-3 text-sm text-gray-700 hover:bg-[#028014] hover:text-white border-b border-gray-100">
                      Contact Us
                      <ChevronRight size={14} className="text-gray-400" />
                    </Link>
                    <Link href="/track-order" onClick={() => setMenuOpen(false)} className="flex items-center justify-between px-4 py-3 text-sm text-gray-700 hover:bg-[#028014] hover:text-white border-b border-gray-100">
                      Track Order
                      <ChevronRight size={14} className="text-gray-400" />
                    </Link>
                    <Link href="/faq" onClick={() => setMenuOpen(false)} className="flex items-center justify-between px-4 py-3 text-sm text-gray-700 hover:bg-[#028014] hover:text-white">
                      FAQs
                      <ChevronRight size={14} className="text-gray-400" />
                    </Link>
                  </div>
                </>
              )}
            </div>

            {/* Mobile Search */}
            <div className="md:hidden flex-1" ref={mobileSearchRef}>
              <div className="relative w-full">
                <div className="flex w-full bg-white/10 rounded-md overflow-hidden border border-white/20">
                  <div className="flex items-center pl-3 pr-2 text-white/70">
                    <Search size={18} />
                  </div>
                  <input
                    type="text"
                    placeholder="Search African foods, spices, fashion and more"
                    value={searchQuery}
                    onChange={(e) => { setSearchQuery(e.target.value); setShowSearchSuggestions(true); }}
                    onFocus={() => setShowSearchSuggestions(true)}
                    className="w-full py-2 bg-transparent text-sm text-white outline-none placeholder:text-white/60"
                  />
                  <button className="bg-white text-[#028014] px-4 py-2 font-semibold text-sm hover:bg-gray-100 transition-colors">
                    Search
                  </button>
                </div>

                {/* Search Suggestions Dropdown */}
                {showSearchSuggestions && searchSuggestions.length > 0 && (
                  <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-xl shadow-xl border border-gray-200 z-50 py-2 max-h-96 overflow-y-auto">
                    {searchSuggestions.map((product) => (
                      <Link
                        key={product.id}
                        href={`/products/${product.id}`}
                        onClick={() => { setShowSearchSuggestions(false); setSearchQuery(''); }}
                        className="flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 transition-colors"
                      >
                        <div className="w-10 h-10 rounded-lg bg-gray-100 overflow-hidden flex-shrink-0">
                          {product.image ? (
                            <img src={product.image} alt={product.name} className="w-full h-full object-contain p-1" />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-gray-400 text-xs">🍽️</div>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-800 truncate">{product.name}</p>
                          <p className="text-xs text-gray-400">€{product.price.toFixed(2)} / {product.unit}</p>
                        </div>
                        <ChevronRight size={14} className="text-gray-300 flex-shrink-0" />
                      </Link>
                    ))}
                    <div className="border-t border-gray-100 mt-1 pt-1 px-4 py-2">
                      <Link
                        href={`/collection/all`}
                        onClick={() => { setShowSearchSuggestions(false); setSearchQuery(''); }}
                        className="text-xs text-[#028014] font-semibold hover:underline"
                      >
                        View all {searchSuggestions.length} results →
                      </Link>
                    </div>
                  </div>
                )}

                {/* No results */}
                {showSearchSuggestions && searchQuery.trim() && searchSuggestions.length === 0 && (
                  <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-xl shadow-xl border border-gray-200 z-50 p-6 text-center">
                    <p className="text-sm text-gray-500">No products found for "{searchQuery}"</p>
                    <p className="text-xs text-gray-400 mt-1">Try a different search term</p>
                  </div>
                )}
              </div>
            </div>

            <ul className="hidden md:flex items-center gap-6 whitespace-nowrap text-sm">
              <li className="relative">
                <button
                  onClick={() => setAllProductsOpen(!allProductsOpen)}
                  className="text-white/90 hover:text-white transition-colors flex items-center gap-1"
                >
                  All Products
                  <ChevronDown size={12} className={`transition-transform ${allProductsOpen ? 'rotate-180' : ''}`} />
                </button>

                {allProductsOpen && (
                  <>
                    <div className="fixed inset-0 z-10" onClick={() => setAllProductsOpen(false)} />
                    <div className="absolute top-full left-0 mt-3 w-72 bg-white rounded-xl shadow-xl border border-gray-200 z-20 p-5">
                      {/* Logo */}
                      <div className="flex items-center gap-3 mb-4 pb-4 border-b border-gray-100">
                        <div className="w-10 h-10 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                          <Image src="/image.png" alt="Mideyfoods" width={40} height={40} className="object-contain" />
                        </div>
                        <div>
                          <p className="font-bold text-sm text-gray-800">Midey Foods</p>
                          <p className="text-xs text-gray-400">Browse all categories</p>
                        </div>
                      </div>

                      {/* Search */}
                      <div className="relative mb-4">
                        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input
                          type="text"
                          placeholder="Search categories..."
                          value={categorySearch}
                          onChange={(e) => setCategorySearch(e.target.value)}
                          className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:border-[#028014] focus:ring-1 focus:ring-[#028014] transition-colors"
                        />
                      </div>

                      {/* Categories */}
                      <div className="space-y-1 max-h-64 overflow-y-auto">
                        {[
                          { name: 'Grains & Flours', slug: 'grains' },
                          { name: 'Spices', slug: 'spices' },
                          { name: 'Proteins', slug: 'proteins' },
                          { name: 'Snacks', slug: 'snacks' },
                          { name: 'Cooking Oils & Butters', slug: '' },
                          { name: 'Tea', slug: '' },
                        ]
                          .filter(c => c.name.toLowerCase().includes(categorySearch.toLowerCase()))
                          .map((cat) => (
                            <Link
                              key={cat.name}
                              href={cat.slug ? `/category/${cat.slug}` : '#'}
                              onClick={() => setAllProductsOpen(false)}
                              className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-sm transition-colors ${
                                cat.slug
                                  ? 'text-gray-700 hover:bg-[#028014] hover:text-white'
                                  : 'text-gray-400 cursor-not-allowed'
                              }`}
                            >
                              <span>{cat.name}</span>
                              {cat.slug ? (
                                <ChevronRight size={14} className="text-gray-400" />
                              ) : (
                                <span className="text-xs text-gray-300">Soon</span>
                              )}
                            </Link>
                          ))}
                      </div>
                    </div>
                  </>
                )}
              </li>
              <li><a href="/about" className="text-white/90 hover:text-white">About Us</a></li>
              <li><a href="/how-it-works" className="text-white/90 hover:text-white">How It Works</a></li>
              <li><a href="/blog" className="text-white/90 hover:text-white">Blog</a></li>
              <li><a href="/careers" className="text-white/90 hover:text-white">Careers</a></li>
              <li><a href="/contact" className="text-white/90 hover:text-white">Contact Us</a></li>
              <li><a href="/track-order" className="text-white/90 hover:text-white">Track Order</a></li>
              <li><a href="/faq" className="text-white/90 hover:text-white">FAQs</a></li>
            </ul>
          </nav>
        </div>
      </header>
      <div className="h-24" aria-hidden="true" />
    </>
  );
};

export default Header;
