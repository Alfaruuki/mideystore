'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ShoppingCart, Minus, Plus, Trash2, ShieldCheck, Heart, ChevronRight, ArrowLeft } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, total, itemCount, cartLoaded } = useCart();
  const [couponCode, setCouponCode] = useState('');
  const [couponApplied, setCouponApplied] = useState(false);
  const [deliveryMethod, setDeliveryMethod] = useState<'pickup' | 'netherlands' | 'outside-nl'>('pickup');
  const [address, setAddress] = useState(() => {
    return { street: '', city: '', postcode: '', country: 'Netherlands', email: '', phone: '' };
  });

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem('mideyUser');
      if (!stored) return;

      const user = JSON.parse(stored);
      const timer = window.setTimeout(() => {
        setAddress((base) => ({
          ...base,
          email: typeof user.email === 'string' ? user.email : '',
          phone: typeof user.phone === 'string' ? user.phone : '',
        }));
      }, 0);

      return () => window.clearTimeout(timer);
    } catch {
      // Ignore malformed stored user data.
    }
  }, []);

  const countries = [
    { value: 'Netherlands', label: 'Netherlands' },
    { value: 'Nigeria', label: 'Nigeria' },
    { value: 'United Kingdom', label: 'United Kingdom' },
    { value: 'Germany', label: 'Germany' },
    { value: 'France', label: 'France' },
    { value: 'Belgium', label: 'Belgium' },
    { value: 'Spain', label: 'Spain' },
    { value: 'Italy', label: 'Italy' },
    { value: 'Portugal', label: 'Portugal' },
    { value: 'Switzerland', label: 'Switzerland' },
    { value: 'Austria', label: 'Austria' },
    { value: 'Sweden', label: 'Sweden' },
    { value: 'Denmark', label: 'Denmark' },
    { value: 'Norway', label: 'Norway' },
    { value: 'Ireland', label: 'Ireland' },
    { value: 'Poland', label: 'Poland' },
    { value: 'Greece', label: 'Greece' },
    { value: 'Other', label: 'Other' },
  ];

  const getDeliveryFee = () => {
    switch (deliveryMethod) {
      case 'netherlands': return 6.50;
      case 'outside-nl': return 16.00;
      default: return 0;
    }
  };

  const deliveryFee = getDeliveryFee();
  const discount = couponApplied ? total * 0.1 : 0;
  const grandTotal = total + deliveryFee - discount;

  // Group cart items by "seller" (we'll use category as proxy for seller grouping)
  const sellerGroups = cart.reduce<Record<string, typeof cart>>((groups, item) => {
    const seller = item.brand || 'Midey Foods';
    if (!groups[seller]) groups[seller] = [];
    groups[seller].push(item);
    return groups;
  }, {});

  const handleApplyCoupon = () => {
    if (couponCode.trim().toUpperCase() === 'WELCOME10') {
      setCouponApplied(true);
    }
  };

  if (!cartLoaded) {
    return (
      <>
        <Header />
        <div className="min-h-screen bg-gray-50 -mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
            <div className="animate-pulse">
              <div className="h-6 bg-gray-200 rounded w-36 mb-2" />
              <div className="h-3 bg-gray-200 rounded w-56 mb-6" />
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-8">
                <div className="lg:col-span-2 space-y-3 sm:space-y-4">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="h-24 sm:h-32 bg-gray-200 rounded-xl" />
                  ))}
                </div>
                <div className="h-48 sm:h-64 bg-gray-200 rounded-xl" />
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <div className="min-h-screen bg-gray-50 -mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-8">
          {/* Header */}
          <div className="mb-4 sm:mb-8">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Shopping Cart</h1>
            <p className="text-xs sm:text-sm text-gray-500 mt-1">
              {itemCount} {itemCount === 1 ? 'Item' : 'Items'}
              {itemCount > 0 && ' • Wholesale orders with escrow protection'}
            </p>
          </div>

          {cart.length === 0 ? (
            /* Empty Cart */
            <div className="bg-white rounded-2xl shadow-sm border p-16 text-center">
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <ShoppingCart size={48} className="text-gray-300" />
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Your Cart is Empty</h2>
              <p className="text-gray-500 mb-8 max-w-md mx-auto">Looks like you haven't added anything yet. Browse our catalog of premium African products.</p>
              <Link href="/" className="inline-flex items-center gap-2 bg-[#028014] text-white px-8 py-3.5 rounded-xl font-semibold text-sm hover:bg-[#016612] transition-colors shadow-sm">
                <ShoppingCart size={18} />
                Start Shopping
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Left: Cart Items */}
              <div className="lg:col-span-2 space-y-6">
                {Object.entries(sellerGroups).map(([sellerName, items]) => (
                  <div key={sellerName} className="bg-white rounded-2xl shadow-sm border overflow-hidden">
                    {/* Seller Header */}
                    <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-gray-50/50">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-[#028014]/10 flex items-center justify-center text-sm font-bold text-[#028014]">
                          {sellerName.charAt(0)}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-sm text-gray-800">{sellerName}</span>
                            <ShieldCheck size={14} className="text-blue-500" />
                          </div>
                          <span className="text-xs text-gray-400">{items.length} {items.length === 1 ? 'item' : 'items'}</span>
                        </div>
                      </div>
                    </div>

                    {/* Items */}
                    <div className="divide-y divide-gray-50">
                      {items.map((item) => (
                        <div key={item.id} className="p-4 sm:p-6">
                          <div className="flex gap-4 sm:gap-6">
                            {/* Image */}
                            <Link href={`/products/${item.id}`} className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl bg-gray-100 overflow-hidden flex-shrink-0">
                              {item.image ? (
                                <img src={item.image} alt={item.name} className="w-full h-full object-contain p-2" />
                              ) : (
                                <div className="w-full h-full flex items-center justify-center text-gray-400 text-xs">🍽️</div>
                              )}
                            </Link>

                            {/* Details */}
                            <div className="flex-1 min-w-0">
                              <Link href={`/products/${item.id}`} className="font-semibold text-sm sm:text-base text-gray-800 hover:text-[#028014] transition-colors line-clamp-1">{item.name}</Link>
                              <p className="text-xs text-gray-400 mt-0.5 capitalize">{item.category}</p>
                              {item.moq && item.moq > 1 && (
                                <p className="text-xs text-amber-600 mt-0.5">Min. order: {item.moq}</p>
                              )}

                              {/* Price & Quantity Row */}
                              <div className="flex items-center justify-between mt-3 flex-wrap gap-3">
                                {/* Quantity */}
                                <div className="flex items-center border border-gray-200 rounded-lg">
                                  <button
                                    onClick={() => updateQuantity(item.id, item.cartQuantity - 1)}
                                    className="px-2.5 py-2 text-gray-500 hover:bg-gray-50 transition-colors"
                                  >
                                    <Minus size={14} />
                                  </button>
                                  <span className="px-3 py-2 text-sm font-semibold text-gray-800 min-w-[32px] text-center">{item.cartQuantity}</span>
                                  <button
                                    onClick={() => updateQuantity(item.id, item.cartQuantity + 1)}
                                    className="px-2.5 py-2 text-gray-500 hover:bg-gray-50 transition-colors"
                                  >
                                    <Plus size={14} />
                                  </button>
                                </div>

                                {/* Total Price */}
                                <div className="text-right">
                                  <p className="text-base sm:text-lg font-bold text-gray-900">€{(item.price * item.cartQuantity).toFixed(2)}</p>
                                  <p className="text-xs text-gray-400">€{item.price.toFixed(2)} / {item.unit}</p>
                                </div>
                              </div>

                              {/* Actions */}
                              <div className="flex items-center gap-4 mt-3 pt-3 border-t border-gray-50">
                                <button onClick={() => removeFromCart(item.id)} className="flex items-center gap-1 text-xs text-gray-400 hover:text-red-500 transition-colors">
                                  <Trash2 size={13} /> Remove
                                </button>
                                <button className="flex items-center gap-1 text-xs text-gray-400 hover:text-[#028014] transition-colors">
                                  <Heart size={13} /> Save for later
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}

                {/* Continue Shopping */}
                <Link href="/" className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl border-2 border-gray-200 text-sm font-semibold text-gray-600 hover:border-gray-300 hover:text-gray-800 transition-all">
                  <ArrowLeft size={16} />
                  Continue Shopping
                </Link>
              </div>

              {/* Right: Order Summary */}
              <div className="lg:col-span-1">
                <div className="lg:sticky lg:top-28 space-y-6">
                  {/* Summary Card */}
                  <div className="bg-white rounded-2xl shadow-sm border p-6">
                    <h2 className="text-lg font-bold text-gray-900 mb-5">Order Summary</h2>

                    <div className="space-y-4 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-500">Subtotal ({itemCount} items)</span>
                        <span className="font-semibold text-gray-800">€{total.toFixed(2)}</span>
                      </div>
                      <div>
                        <div className="space-y-2 mb-3">
                          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Delivery Method</p>
                          <label className={`flex items-center gap-3 p-3 border rounded-lg cursor-pointer transition-colors ${deliveryMethod === 'pickup' ? 'border-[#028014] bg-[#028014]/5' : 'border-gray-200 hover:border-gray-300'}`}>
                            <input
                              type="radio"
                              name="delivery"
                              value="pickup"
                              checked={deliveryMethod === 'pickup'}
                              onChange={() => setDeliveryMethod('pickup')}
                              className="h-4 w-4 text-[#028014] focus:ring-[#028014]"
                            />
                            <div className="flex-1">
                              <p className="text-sm font-medium text-gray-800">Pickup / Personal Arrangement</p>
                              <p className="text-xs text-green-600 font-medium">Free</p>
                            </div>
                          </label>
                          <label className={`flex items-center gap-3 p-3 border rounded-lg cursor-pointer transition-colors ${deliveryMethod === 'netherlands' ? 'border-[#028014] bg-[#028014]/5' : 'border-gray-200 hover:border-gray-300'}`}>
                            <input
                              type="radio"
                              name="delivery"
                              value="netherlands"
                              checked={deliveryMethod === 'netherlands'}
                              onChange={() => setDeliveryMethod('netherlands')}
                              className="h-4 w-4 text-[#028014] focus:ring-[#028014]"
                            />
                            <div className="flex-1">
                              <p className="text-sm font-medium text-gray-800">Deliver to Netherlands</p>
                              <p className="text-xs text-gray-400">€6.50</p>
                            </div>
                          </label>
                          <label className={`flex items-center gap-3 p-3 border rounded-lg cursor-pointer transition-colors ${deliveryMethod === 'outside-nl' ? 'border-[#028014] bg-[#028014]/5' : 'border-gray-200 hover:border-gray-300'}`}>
                            <input
                              type="radio"
                              name="delivery"
                              value="outside-nl"
                              checked={deliveryMethod === 'outside-nl'}
                              onChange={() => setDeliveryMethod('outside-nl')}
                              className="h-4 w-4 text-[#028014] focus:ring-[#028014]"
                            />
                            <div className="flex-1">
                              <p className="text-sm font-medium text-gray-800">Deliver outside Netherlands</p>
                              <p className="text-xs text-gray-400">€16.00</p>
                            </div>
                          </label>
                        </div>
                        <div className="flex justify-between pt-2 border-t border-gray-100">
                          <span className="text-gray-500">Shipping</span>
                          <span className={`font-semibold ${deliveryFee === 0 ? 'text-green-600' : 'text-gray-800'}`}>
                            {deliveryFee === 0 ? 'Free' : `€${deliveryFee.toFixed(2)}`}
                          </span>
                        </div>
                      </div>

                      {/* Delivery Address (only when shipping) */}
                      {deliveryMethod !== 'pickup' && (
                        <div className="space-y-3 pt-1">
                          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Delivery Address</p>
                          <div>
                            <input
                              type="text"
                              placeholder="Street & House Number"
                              value={address.street}
                              onChange={e => setAddress(prev => ({ ...prev, street: e.target.value }))}
                              className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:border-[#028014]"
                            />
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            <input
                              type="text"
                              placeholder="City"
                              value={address.city}
                              onChange={e => setAddress(prev => ({ ...prev, city: e.target.value }))}
                              className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:border-[#028014]"
                            />
                            <input
                              type="text"
                              placeholder="Postcode"
                              value={address.postcode}
                              onChange={e => setAddress(prev => ({ ...prev, postcode: e.target.value }))}
                              className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:border-[#028014]"
                            />
                          </div>
                          <div>
                            <select
                              value={deliveryMethod === 'netherlands' ? 'Netherlands' : address.country || ''}
                              onChange={e => setAddress(prev => ({ ...prev, country: e.target.value }))}
                              className="w-full px-3 py-2.5 text-xs border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:border-[#028014] text-gray-700"
                            >
                              <option value="">Select a country</option>
                              {countries.map(c => (
                                <option key={c.value} value={c.value}>{c.label}</option>
                              ))}
                            </select>
                          </div>
                          <div>
                            <input
                              type="email"
                              placeholder="Email address"
                              value={address.email}
                              onChange={e => setAddress(prev => ({ ...prev, email: e.target.value }))}
                              className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:border-[#028014]"
                            />
                          </div>
                          <div>
                            <input
                              type="tel"
                              placeholder="Phone number"
                              value={address.phone}
                              onChange={e => setAddress(prev => ({ ...prev, phone: e.target.value }))}
                              className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:border-[#028014]"
                            />
                          </div>
                        </div>
                      )}

                      <div className="flex justify-between">
                        <span className="text-gray-500">Taxes</span>
                        <span className="text-gray-400">Calculated at Checkout</span>
                      </div>

                      {couponApplied && (
                        <div className="flex justify-between text-[#028014]">
                          <span>Discount (10%)</span>
                          <span>-€{discount.toFixed(2)}</span>
                        </div>
                      )}

                      {/* Coupon */}
                      {!couponApplied && (
                        <div className="pt-2">
                          <div className="flex gap-2">
                            <input
                              type="text"
                              placeholder="Coupon code"
                              value={couponCode}
                              onChange={e => setCouponCode(e.target.value)}
                              className="flex-1 px-3 py-2 text-xs border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:border-[#028014]"
                            />
                            <button
                              onClick={handleApplyCoupon}
                              className="px-4 py-2 text-xs font-semibold text-[#028014] border border-[#028014] rounded-lg hover:bg-[#028014] hover:text-white transition-colors"
                            >
                              Apply
                            </button>
                          </div>
                          <p className="text-[10px] text-gray-400 mt-1">Try code: WELCOME10</p>
                        </div>
                      )}
                    </div>

                    <div className="border-t border-gray-100 mt-5 pt-5">
                      <div className="flex justify-between items-baseline">
                        <span className="text-base font-bold text-gray-900">Grand Total</span>
                        <span className="text-2xl font-bold text-[#028014]">€{grandTotal.toFixed(2)}</span>
                      </div>
                      <p className="text-[11px] text-gray-400 mt-2">Final shipping costs and taxes will be calculated during checkout.</p>
                    </div>

                    <Link
                      href="/checkout"
                      className="mt-6 w-full inline-flex items-center justify-center gap-2 bg-[#F44235] text-white px-6 py-3.5 rounded-xl font-semibold text-sm hover:bg-[#d9362d] transition-colors shadow-sm"
                    >
                      Proceed to Checkout
                      <ChevronRight size={18} />
                    </Link>

                    {/* Buyer Protection */}
                    <div className="mt-6 bg-green-50 rounded-xl p-5 border border-green-100">
                      <div className="flex items-center gap-2 mb-3">
                        <ShieldCheck size={18} className="text-[#028014]" />
                        <h3 className="font-semibold text-sm text-gray-800">Your Purchase is Protected</h3>
                      </div>
                      <ul className="space-y-2">
                        {[
                          'Secure escrow payment protection',
                          'Verified suppliers',
                          'Product quality inspection',
                          'Buyer support until delivery',
                        ].map((item, i) => (
                          <li key={i} className="flex items-start gap-2 text-xs text-gray-600">
                            <span className="text-[#028014] font-bold mt-[-1px]">✓</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
}