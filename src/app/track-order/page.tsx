'use client';

import { useState, type SVGProps } from 'react';
import Link from 'next/link';
import { 
  Search, Truck, Package, CheckCircle2, Clock, MapPin, 
  Loader2, ArrowRight, Copy, Share2, Printer, Headphones,
  MessageCircle, Mail, AlertCircle, ChevronLeft, PackageCheck,
  ShieldCheck, Building2, Globe, FileText, ShoppingBag
} from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

// ─── SAMPLE ORDER DATA ─────────────────────────────────────────────────────

interface TrackingStage {
  label: string;
  date: string;
  description: string;
  status: 'completed' | 'current' | 'pending';
}

interface OrderData {
  id: string;
  date: string;
  status: string;
  estimatedDelivery: string;
  shippingMethod: string;
  trackingNumber: string;
  courier: string;
  supplier: string;
  destination: string;
  currentLocation: string;
  productName: string;
  productImage: string;
  quantity: number;
  weight: string;
  orderValue: number;
  shippingCost: number;
  insurance: number;
  recipient: string;
  address: string;
  deliveryWindow: string;
  stages: TrackingStage[];
}

const sampleOrder: OrderData = {
  id: 'ORD-001234',
  date: '15 November 2024',
  status: 'In Transit',
  estimatedDelivery: '22 November 2024',
  shippingMethod: 'Express Air Freight',
  trackingNumber: 'MF-1Z999AA10123456784',
  courier: 'DHL Express',
  supplier: 'Midey Foods - Lagos Hub',
  destination: 'Rotterdam, Netherlands',
  currentLocation: 'Transiting - Frankfurt Airport',
  productName: 'Premium Ofada Rice (5kg)',
  productImage: '/images/ofadarice.png',
  quantity: 2,
  weight: '10 kg',
  orderValue: 28.00,
  shippingCost: 15.00,
  insurance: 2.80,
  recipient: 'John Doe',
  address: '123 Westerstraat, Amsterdam, 1013AB, Netherlands',
  deliveryWindow: '20 - 22 November 2024',
  stages: [
    { label: 'Order Confirmed', date: '15 Nov 2024, 10:30 AM', description: 'Your order has been received and confirmed.', status: 'completed' },
    { label: 'Payment Verified', date: '15 Nov 2024, 10:35 AM', description: 'Payment has been successfully processed.', status: 'completed' },
    { label: 'Supplier Processing', date: '16 Nov 2024, 9:00 AM', description: 'Supplier is preparing your order.', status: 'completed' },
    { label: 'Quality Inspection', date: '17 Nov 2024, 2:00 PM', description: 'Product passed quality inspection.', status: 'completed' },
    { label: 'Packed', date: '18 Nov 2024, 11:00 AM', description: 'Order has been packed and labelled.', status: 'completed' },
    { label: 'Export Documentation', date: '18 Nov 2024, 4:00 PM', description: 'Export documents completed.', status: 'completed' },
    { label: 'Departed Origin Country', date: '19 Nov 2024, 8:00 AM', description: 'Shipment has left Lagos, Nigeria.', status: 'completed' },
    { label: 'Customs Clearance', date: '19 Nov 2024, 6:00 PM', description: 'Cleared export customs.', status: 'current' },
    { label: 'In Transit', date: 'Expected 20 Nov', description: 'Shipment is en route to destination.', status: 'pending' },
    { label: 'Arrived at Destination', date: 'Expected 21 Nov', description: 'Shipment arriving in Netherlands.', status: 'pending' },
    { label: 'Out for Delivery', date: 'Expected 22 Nov', description: 'Package out for final delivery.', status: 'pending' },
    { label: 'Delivered', date: 'Expected 22 Nov', description: 'Package delivered to recipient.', status: 'pending' }
  ]
};

// ─── COMPONENT ──────────────────────────────────────────────────────────────

export default function TrackOrderPage() {
  const [orderId, setOrderId] = useState('');
  const [searching, setSearching] = useState(false);
  const [searched, setSearched] = useState(false);
  const [order, setOrder] = useState<OrderData | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSearch = async (e?: React.FormEvent) => {
    e?.preventDefault();
    const trimmedId = orderId.trim();
    if (!trimmedId) return;
    
    setSearching(true);
    setNotFound(false);
    setOrder(null);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    if (trimmedId.toLowerCase() === 'ord-001234' || trimmedId === '1234') {
      setOrder(sampleOrder);
      setSearched(true);
    } else {
      setNotFound(true);
      setSearched(true);
    }
    setSearching(false);
  };

  const handleCopy = () => {
    if (order) {
      navigator.clipboard.writeText(order.trackingNumber);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return CheckCircle2;
      case 'current': return Clock;
      default: return Clock;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'text-green-500 border-green-500 bg-green-50';
      case 'current': return 'text-[#028014] border-[#028014] bg-[#028014]/5';
      default: return 'text-gray-300 border-gray-200 bg-gray-50';
    }
  };

  const getStatusBg = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-500';
      case 'current': return 'bg-[#028014]';
      default: return 'bg-gray-200';
    }
  };

  return (
    <>
      {/* Top announcement bar */}
      <div className="bg-[#014a0c] text-white text-center py-2 text-xs sm:text-sm font-medium">
        <p>🚚 African Products. Verified. Delivered Worldwide.</p>
      </div>

      <main className="min-h-screen bg-gray-50">
        {/* ─── HERO + SEARCH ──────────────────────────────────────────────── */}
        <section className="relative bg-gradient-to-br from-[#028014] via-[#026b11] to-[#014a0c] pb-24 sm:pb-28">
          <div className="absolute inset-0 bg-[url('/images/hero.png')] bg-cover bg-center opacity-15" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
          
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-16 sm:pt-20">
            {/* Minimal Nav */}
            <div className="flex items-center justify-between mb-12 sm:mb-16">
              <Link href="/" className="flex items-center gap-2 text-white/80 hover:text-white transition-colors">
                <ChevronLeft size={18} />
                <span className="text-sm font-medium">Back to Home</span>
              </Link>
              <Link href="/contact" className="text-xs sm:text-sm text-white/80 hover:text-white transition-colors">
                Contact Support
              </Link>
            </div>

            {/* Hero Content */}
            <div className="max-w-2xl mx-auto text-center animate-fade-in">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm text-white/90 text-xs font-semibold tracking-wide uppercase mb-5">
                <Truck size={14} />
                Shipment Status
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-4">
                Track Your Order
              </h1>
              <p className="text-base sm:text-lg text-white/70 max-w-xl mx-auto">
                Enter your Order ID to view the real-time status of your shipment, 
                estimated delivery date, and tracking history.
              </p>
            </div>
          </div>
        </section>

        {/* ─── SEARCH CARD (floating) ─────────────────────────────────────── */}
        <div className="relative -mt-16 sm:-mt-20 z-10">
          <div className="max-w-2xl mx-auto px-4 sm:px-6">
            <form onSubmit={handleSearch} className="bg-white rounded-2xl shadow-xl border border-gray-100 p-4 sm:p-6">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    value={orderId}
                    onChange={e => setOrderId(e.target.value)}
                    placeholder="e.g. ORD-001234"
                    className="w-full pl-11 pr-4 py-3.5 text-sm border border-gray-200 rounded-xl bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#028014]/20 focus:border-[#028014] transition-colors"
                    autoFocus
                  />
                </div>
                <button
                  type="submit"
                  disabled={searching || !orderId.trim()}
                  className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-[#F44235] text-white rounded-xl font-semibold text-sm hover:bg-[#E53935] transition-colors disabled:opacity-60 disabled:cursor-not-allowed shadow-md whitespace-nowrap"
                >
                  {searching ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      Tracking...
                    </>
                  ) : (
                    <>
                      Track Order
                      <ArrowRight size={18} />
                    </>
                  )}
                </button>
              </div>
              <p className="text-xs text-gray-400 mt-3 text-center sm:text-left">
                Try entering "ORD-001234" or "1234" to see a demo order.
              </p>
            </form>
          </div>
        </div>

        {/* ─── CONTENT AREA ───────────────────────────────────────────────── */}
        <section className="py-8 sm:py-12">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            {/* ── EMPTY STATE ── */}
            {!searched && !searching && (
              <div className="text-center py-16 sm:py-24">
                <div className="w-20 h-20 rounded-full bg-[#028014]/5 flex items-center justify-center mx-auto mb-6">
                  <Truck size={40} className="text-[#028014]/40" />
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">Track Your Shipment</h2>
                <p className="text-gray-500 max-w-md mx-auto mb-8">
                  Enter your Order ID above to view your shipment status and delivery updates.
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 border border-gray-200 text-gray-700 rounded-xl font-medium text-sm hover:bg-gray-50 transition-colors"
                >
                  <Headphones size={16} />
                  Need Help?
                </Link>
              </div>
            )}

            {/* ── LOADING SKELETON ── */}
            {searching && (
              <div className="space-y-6 animate-pulse">
                <div className="h-8 bg-gray-200 rounded-xl w-1/3 mx-auto" />
                <div className="h-4 bg-gray-200 rounded-lg w-2/3 mx-auto" />
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
                  {[1,2,3,4].map(i => (
                    <div key={i} className="h-24 bg-gray-100 rounded-2xl" />
                  ))}
                </div>
                <div className="h-64 bg-gray-100 rounded-2xl" />
              </div>
            )}

            {/* ── ORDER RESULT ── */}
            {order && !searching && (
              <div className="space-y-8">
                {/* Order Header */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                    <div>
                      <h2 className="text-xl font-bold text-gray-900">Order {order.id}</h2>
                      <p className="text-sm text-gray-500">Ordered on {order.date}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#028014]/10 text-[#028014] text-sm font-semibold">
                        <PackageCheck size={16} />
                        {order.status}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {[
                      { icon: Calendar, label: 'Estimated Delivery', value: order.estimatedDelivery },
                      { icon: Package, label: 'Shipping Method', value: order.shippingMethod },
                      { icon: Building2, label: 'Courier', value: order.courier },
                      { icon: Globe, label: 'Destination', value: order.destination }
                    ].map((item, i) => {
                      const Icon = item.icon;
                      return (
                        <div key={i} className="bg-gray-50 rounded-xl p-4">
                          <div className="flex items-center gap-2 text-gray-400 mb-1">
                            <Icon size={14} />
                            <span className="text-xs">{item.label}</span>
                          </div>
                          <p className="text-sm font-semibold text-gray-900">{item.value}</p>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Tracking Number */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                      <p className="text-xs text-gray-400 font-medium uppercase tracking-wide mb-1">Tracking Number</p>
                      <p className="text-lg font-bold text-gray-900 font-mono">{order.trackingNumber}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button onClick={handleCopy} className="inline-flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-200 transition-colors">
                        {copied ? 'Copied!' : <><Copy size={14} /> Copy</>}
                      </button>
                      <button className="inline-flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-200 transition-colors">
                        <Share2 size={14} /> Share
                      </button>
                      <button className="inline-flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-200 transition-colors">
                        <Printer size={14} /> Print
                      </button>
                    </div>
                  </div>
                </div>

                {/* Tracking Timeline */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8">
                  <h3 className="text-lg font-bold text-gray-900 mb-6">Tracking Timeline</h3>
                  <div className="space-y-0">
                    {order.stages.map((stage, index) => {
                      const Icon = getStatusIcon(stage.status);
                      const isCurrent = stage.status === 'current';
                      const isCompleted = stage.status === 'completed';
                      return (
                        <div key={index} className="flex gap-4">
                          {/* Timeline line */}
                          <div className="flex flex-col items-center">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 shrink-0 ${
                              getStatusColor(stage.status)
                            } ${isCurrent ? 'animate-pulse' : ''}`}>
                              {isCompleted ? (
                                <CheckCircle2 size={16} className="text-green-500" />
                              ) : (
                                <div className={`w-2 h-2 rounded-full ${getStatusBg(stage.status)}`} />
                              )}
                            </div>
                            {index < order.stages.length - 1 && (
                              <div className={`w-0.5 h-full min-h-[2rem] ${
                                isCompleted ? 'bg-green-300' : isCurrent ? 'bg-[#028014]/30' : 'bg-gray-200'
                              }`} />
                            )}
                          </div>
                          {/* Content */}
                          <div className={`pb-6 ${index === order.stages.length - 1 ? 'pb-0' : ''}`}>
                            <p className={`text-sm font-semibold ${
                              isCompleted ? 'text-green-600' : isCurrent ? 'text-[#028014]' : 'text-gray-400'
                            }`}>
                              {stage.label}
                            </p>
                            <p className="text-xs text-gray-400 mt-0.5">{stage.date}</p>
                            <p className="text-xs text-gray-500 mt-1">{stage.description}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Shipment Route */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Shipment Route</h3>
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-0">
                    <div className="flex items-center gap-3 bg-gray-50 rounded-xl px-4 py-3 flex-1 w-full sm:w-auto">
                      <MapPin size={18} className="text-[#028014] shrink-0" />
                      <div>
                        <p className="text-xs text-gray-400">Origin</p>
                        <p className="text-sm font-semibold text-gray-900">Lagos, Nigeria</p>
                      </div>
                    </div>
                    <div className="hidden sm:flex items-center gap-2 px-4">
                      <div className="h-0.5 w-12 bg-[#028014]/30" />
                      <Truck size={16} className="text-[#028014]" />
                      <div className="h-0.5 w-12 bg-[#028014]/30" />
                    </div>
                    <div className="flex items-center gap-3 bg-gray-50 rounded-xl px-4 py-3 flex-1 w-full sm:w-auto">
                      <MapPin size={18} className="text-[#F44235] shrink-0" />
                      <div>
                        <p className="text-xs text-gray-400">Destination</p>
                        <p className="text-sm font-semibold text-gray-900">Rotterdam, Netherlands</p>
                      </div>
                    </div>
                  </div>
                  <div className="mt-3 text-center sm:hidden">
                    <Truck size={16} className="text-[#028014] inline" />
                    <span className="text-xs text-gray-400 ml-2">Currently in transit via Frankfurt</span>
                  </div>
                </div>

                {/* Order Summary */}
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-4">Order Summary</h3>
                    <div className="flex gap-4 mb-4">
                      <div className="w-16 h-16 rounded-xl bg-gray-100 overflow-hidden shrink-0">
                        <img src={order.productImage} alt={order.productName} className="w-full h-full object-contain p-2" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-gray-900">{order.productName}</p>
                        <p className="text-xs text-gray-500 mt-1">Qty: {order.quantity} | Weight: {order.weight}</p>
                        <p className="text-xs text-gray-500">Supplier: {order.supplier}</p>
                      </div>
                    </div>
                    <div className="border-t border-gray-100 pt-4 space-y-2">
                      {[
                        { label: 'Order Value', value: `€${order.orderValue.toFixed(2)}` },
                        { label: 'Shipping Cost', value: `€${order.shippingCost.toFixed(2)}` },
                        { label: 'Insurance', value: `€${order.insurance.toFixed(2)}` },
                        { label: 'Total', value: `€${(order.orderValue + order.shippingCost + order.insurance).toFixed(2)}` }
                      ].map((item, i) => (
                        <div key={i} className="flex justify-between text-sm">
                          <span className="text-gray-500">{item.label}</span>
                          <span className={`font-semibold ${i === 3 ? 'text-gray-900' : 'text-gray-700'}`}>{item.value}</span>
                        </div>
                      ))}
                      <div className="flex items-center gap-2 text-xs text-green-600 mt-2">
                        <ShieldCheck size={14} />
                        Buyer Protection Active
                      </div>
                    </div>
                  </div>

                  {/* Delivery Details */}
                  <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-4">Delivery Details</h3>
                    <div className="space-y-4">
                      <div>
                        <p className="text-xs text-gray-400 mb-1">Recipient</p>
                        <p className="text-sm font-semibold text-gray-900">{order.recipient}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-400 mb-1">Delivery Address</p>
                        <p className="text-sm text-gray-700">{order.address}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-400 mb-1">Estimated Delivery Window</p>
                        <p className="text-sm font-semibold text-gray-900">{order.deliveryWindow}</p>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-gray-500 bg-gray-50 rounded-xl px-4 py-3">
                        <ShieldCheck size={14} className="text-[#028014]" />
                        Signature required on delivery
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ── ERROR STATE ── */}
            {notFound && !searching && (
              <div className="text-center py-16 sm:py-20">
                <div className="w-20 h-20 rounded-full bg-red-50 flex items-center justify-center mx-auto mb-6">
                  <AlertCircle size={40} className="text-red-300" />
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">Order Not Found</h2>
                <p className="text-gray-500 max-w-md mx-auto mb-8">
                  We couldn't find an order matching that ID. Please check your Order ID and try again.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                  <button
                    onClick={() => { setSearched(false); setNotFound(false); setOrderId(''); }}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-[#028014] text-white rounded-xl font-semibold text-sm hover:bg-[#016612] transition-colors"
                  >
                    Try Again
                  </button>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 px-6 py-3 border border-gray-200 text-gray-700 rounded-xl font-medium text-sm hover:bg-gray-50 transition-colors"
                  >
                    <Headphones size={16} />
                    Contact Support
                  </Link>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* ─── SUPPORT SECTION ────────────────────────────────────────────── */}
        <section className="py-16 sm:py-20 bg-white border-t border-gray-100">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
            <div className="w-16 h-16 rounded-full bg-[#028014]/5 flex items-center justify-center mx-auto mb-6">
              <Headphones size={28} className="text-[#028014]" />
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Need Assistance?</h2>
            <p className="text-lg text-gray-500 mb-10">
              Our logistics team is available to help with shipment enquiries.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 bg-[#028014] text-white rounded-xl font-semibold hover:bg-[#016612] transition-colors shadow-lg"
              >
                <Headphones size={18} />
                Contact Support
              </Link>
              <a
                href="mailto:mideyfoods222@gmail.com"
                className="inline-flex items-center gap-2 px-8 py-4 border-2 border-gray-200 text-gray-700 rounded-xl font-semibold hover:bg-gray-50 transition-colors"
              >
                <Mail size={18} />
                Email Logistics Team
              </a>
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
        .animate-fade-in {
          animation: fade-in 0.8s ease-out forwards;
        }
      `}</style>
    </>
  );
}

// Add missing Calendar icon
function Calendar(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  );
}