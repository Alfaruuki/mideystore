'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { 
  Search, Plus, HelpCircle, MessageCircle, Mail, 
  ShoppingBag, Truck, Shield, Globe, Building2, Leaf,
  ArrowRight, ExternalLink, ChevronRight
} from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

// ─── FAQ DATA ───────────────────────────────────────────────────────────────

interface FaqItem {
  q: string;
  a: string;
}

const faqData: Record<string, { description: string; items: FaqItem[] }> = {
  orders: {
    description: 'Everything about placing your order on Midey Foods.',
    items: [
      { q: 'How do I place an order?', a: 'Browse our products, add items to your cart, and proceed to checkout. You can create an account or checkout as a guest.' },
      { q: 'Can I modify or cancel my order?', a: 'Please contact us as soon as possible if you need to modify or cancel your order. Once an order has been dispatched, we may not be able to make changes.' },
      { q: 'How do I track my order?', a: 'Once your order is dispatched, you\'ll receive a tracking number via email. You can track your order on our Track Order page.' },
      { q: 'What if I receive the wrong item?', a: 'We apologise for any inconvenience. Please contact our support team within 48 hours, and we\'ll arrange a replacement or refund.' },
      { q: 'Do I need to create an account?', a: 'You can checkout as a guest or create an account for a faster experience next time.' }
    ]
  },
  shipping: {
    description: 'Delivery information, shipping times, and costs.',
    items: [
      { q: 'How long does delivery take?', a: 'Delivery typically takes 3–5 business days within the UK. International orders may take longer depending on the destination.' },
      { q: 'How much does shipping cost?', a: 'Shipping costs are calculated at checkout based on your location and order weight. We offer competitive rates.' },
      { q: 'Do you ship internationally?', a: 'We currently ship across the UK and select international destinations. Check your country at checkout.' },
      { q: 'What areas do you deliver to?', a: 'We deliver across the UK mainland. Some remote areas may have extended delivery times.' },
      { q: 'How are orders packaged?', a: 'All orders are professionally packaged to preserve freshness and prevent damage during transit.' }
    ]
  },
  products: {
    description: 'Information about our product sourcing and quality standards.',
    items: [
      { q: 'Where do your products come from?', a: 'We personally source authentic African food products directly from trusted farmers, producers, and wholesalers across Africa.' },
      { q: 'How do you ensure product quality?', a: 'Every product is carefully inspected for quality, freshness, and authenticity before being cleaned, processed, and packaged.' },
      { q: 'Are your products authentic?', a: 'Yes. We personally select and inspect every product to ensure it meets our high standards for authenticity and quality.' },
      { q: 'Do you process and package products yourselves?', a: 'Yes. Many of our products are cleaned, sorted, and professionally packaged under our brand to ensure consistency and hygiene.' },
      { q: 'Where is Midey Foods based?', a: 'We are based in the UK and source products directly from trusted producers across Africa.' }
    ]
  },
  payments: {
    description: 'Secure payment options and pricing.',
    items: [
      { q: 'What payment methods do you accept?', a: 'We accept major credit and debit cards, PayPal, and other secure payment methods. All payments are processed securely.' },
      { q: 'Is my payment information secure?', a: 'Absolutely. We use industry-standard encryption and secure payment gateways to protect your personal and payment information.' },
      { q: 'When will my card be charged?', a: 'Your card will be charged at the time of purchase. You\'ll receive an order confirmation email immediately.' },
      { q: 'Do you offer discounts for bulk orders?', a: 'Yes, we offer wholesale pricing for bulk orders. Contact our sales team for a custom quote.' },
      { q: 'Are prices in GBP?', a: 'All prices are displayed in GBP (British Pounds) unless otherwise selected on the currency switcher.' }
    ]
  },
  returns: {
    description: 'Our returns policy and refund process.',
    items: [
      { q: 'What is your return policy?', a: 'If you\'re not satisfied with your order, please contact us within 14 days of delivery. We\'ll arrange a return or replacement.' },
      { q: 'How do I request a refund?', a: 'Contact our support team with your order number and reason for return. We\'ll process your refund within 5-10 business days after approval.' },
      { q: 'Are there any items that cannot be returned?', a: 'For hygiene reasons, opened food items cannot be returned unless they are faulty. Please contact us with any concerns.' },
      { q: 'How long do refunds take?', a: 'Once approved, refunds are processed within 5-10 business days and returned to your original payment method.' },
      { q: 'Who pays for return shipping?', a: 'If the return is due to our error or a faulty product, we will cover the return shipping costs.' }
    ]
  },
  general: {
    description: 'General questions about Midey Foods.',
    items: [
      { q: 'What is Midey Foods?', a: 'Midey Foods is a trusted African food retailer. We personally source authentic African groceries, inspect them for quality, professionally package them, and deliver them directly to customers across the UK.' },
      { q: 'How do I contact customer support?', a: 'You can reach us via email at mideyfoods222@gmail.com, through our Contact Us page, or via WhatsApp. We aim to respond within 24 hours.' },
      { q: 'Is my data secure?', a: 'Yes. We use industry-standard security measures to protect your personal information. Your data is never shared with third parties without your consent.' },
      { q: 'Do you offer wholesale or bulk orders?', a: 'Yes, we offer wholesale and bulk order options for businesses. Contact our team for a custom quote.' },
      { q: 'Where can I find product storage instructions?', a: 'Storage instructions are provided on each product page and on the packaging you receive.' }
    ]
  }
};

const categories = [
  { id: 'orders', label: 'Orders', icon: ShoppingBag },
  { id: 'shipping', label: 'Shipping & Delivery', icon: Truck },
  { id: 'products', label: 'Products & Quality', icon: Leaf },
  { id: 'payments', label: 'Payments', icon: Shield },
  { id: 'returns', label: 'Returns & Refunds', icon: Building2 },
  { id: 'general', label: 'General', icon: Globe }
];

const supportLinks = [
  { label: 'Contact Us', href: '/contact' },
  { label: 'Help Centre', href: '/contact' },
  { label: 'Buyer Protection', href: '#' },
  { label: 'Shipping Information', href: '#' },
  { label: 'Payment Methods', href: '#' },
  { label: 'Returns & Refunds', href: '#' },
  { label: 'Privacy Policy', href: '#' }
];

// ─── COMPONENT ──────────────────────────────────────────────────────────────

export default function FaqPage() {
  const [activeCategory, setActiveCategory] = useState('orders');
  const [searchQuery, setSearchQuery] = useState('');
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const categoryInfo = faqData[activeCategory];

  const filteredFaqs = useMemo(() => {
    if (!searchQuery.trim()) return categoryInfo.items;
    const query = searchQuery.toLowerCase();
    return categoryInfo.items.filter(
      item => item.q.toLowerCase().includes(query) || item.a.toLowerCase().includes(query)
    );
  }, [searchQuery, categoryInfo]);

  return (
    <>
      <Header />
      <main className="min-h-screen bg-white">
        {/* ─── 1. HERO SECTION ─────────────────────────────────────────────── */}
        <section className="-mt-12 relative overflow-hidden bg-gradient-to-br from-[#028014] via-[#026b11] to-[#014a0c]">
          <div className="absolute inset-0 bg-[url('/images/hero.png')] bg-cover bg-center opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-24 sm:py-28 lg:py-32">
            <div className="max-w-3xl mx-auto text-center animate-fade-in">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm text-white text-xs font-semibold tracking-wide uppercase mb-6">
                <HelpCircle size={14} />
                Questions & Answers
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
                Frequently Asked Questions
              </h1>
              <p className="text-lg sm:text-xl text-white/80 max-w-2xl mx-auto leading-relaxed">
                Everything you need to know about ordering, delivery, product quality, payments, 
                and more at Midey Foods.
              </p>
            </div>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent" />
        </section>

        {/* ─── 2. SEARCH ───────────────────────────────────────────────────── */}
        <section className="py-8 sm:py-12 border-b border-gray-100">
          <div className="max-w-2xl mx-auto px-4 sm:px-6">
            <div className="relative">
              <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search frequently asked questions..."
                className="w-full pl-12 pr-4 py-4 text-sm border border-gray-200 rounded-2xl bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#028014]/20 focus:border-[#028014] transition-colors"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-gray-400 hover:text-gray-600"
                >
                  Clear
                </button>
              )}
            </div>
          </div>
        </section>

        {/* ─── 3. CATEGORY TABS ────────────────────────────────────────────── */}
        <section className="py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex gap-3 overflow-x-auto pb-2 flex-nowrap md:flex-wrap md:justify-center scrollbar-hide">
              {categories.map(cat => {
                const Icon = cat.icon;
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => { setActiveCategory(cat.id); setOpenIndex(null); setSearchQuery(''); }}
                    className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 ${
                      isActive
                        ? 'bg-[#028014] text-white shadow-md'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200 hover:text-gray-900'
                    }`}
                  >
                    <Icon size={16} />
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* ─── 4. CATEGORY DESCRIPTION ─────────────────────────────────────── */}
        <section className="pb-6">
          <div className="max-w-3xl mx-auto px-4 sm:px-6">
            <div className="bg-[#028014]/5 border border-[#028014]/10 rounded-2xl p-6">
              <h2 className="text-xl font-bold text-gray-900 capitalize mb-1">{activeCategory}</h2>
              <p className="text-sm text-gray-600">{categoryInfo.description}</p>
            </div>
          </div>
        </section>

        {/* ─── 5. FAQ ACCORDION ────────────────────────────────────────────── */}
        <section className="pb-20 sm:pb-28">
          <div className="max-w-3xl mx-auto px-4 sm:px-6">
            {filteredFaqs.length > 0 ? (
              <div className="space-y-3">
                {filteredFaqs.map((faq, index) => (
                  <div
                    key={index}
                    className="border border-gray-200 rounded-2xl overflow-hidden transition-all duration-200"
                  >
                    <button
                      onClick={() => setOpenIndex(openIndex === index ? null : index)}
                      className="w-full flex items-center justify-between p-5 text-left hover:bg-gray-50 transition-colors"
                    >
                      <span className="text-sm font-semibold text-gray-900 pr-4">{faq.q}</span>
                      <div className={`w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center shrink-0 transition-transform duration-200 ${
                        openIndex === index ? 'rotate-45 bg-[#028014]/10' : ''
                      }`}>
                        <Plus size={16} className={`transition-colors ${
                          openIndex === index ? 'text-[#028014]' : 'text-gray-500'
                        }`} />
                      </div>
                    </button>
                    <div className={`overflow-hidden transition-all duration-300 ${
                      openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                    }`}>
                      <p className="px-5 pb-5 text-sm text-gray-600 leading-relaxed">
                        {faq.a}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
                  <Search size={24} className="text-gray-400" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No Results Found</h3>
                <p className="text-sm text-gray-500">
                  No questions match your search. Try a different term or browse a category.
                </p>
              </div>
            )}
          </div>
        </section>

        {/* ─── 6. STILL HAVE QUESTIONS ─────────────────────────────────────── */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
            <div className="w-16 h-16 rounded-full bg-[#028014]/10 flex items-center justify-center mx-auto mb-6">
              <MessageCircle size={28} className="text-[#028014]" />
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Still Have Questions?</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-10">
              Our team is ready to help you with ordering, delivery, product questions, 
              and any other enquiries.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 bg-[#028014] text-white rounded-xl font-semibold hover:bg-[#016612] transition-colors shadow-lg"
              >
                <MessageCircle size={18} />
                Contact Support
                <ArrowRight size={18} />
              </Link>
              <a
                href="mailto:mideyfoods222@gmail.com"
                className="inline-flex items-center gap-2 px-8 py-4 border-2 border-gray-200 text-gray-700 rounded-xl font-semibold hover:bg-white hover:border-gray-300 transition-colors"
              >
                <Mail size={18} />
                Email Us
              </a>
            </div>
          </div>
        </section>

        {/* ─── 7. ADDITIONAL SUPPORT LINKS ─────────────────────────────────── */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <h3 className="text-center text-lg font-semibold text-gray-900 mb-8">Additional Resources</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto">
              {supportLinks.map(link => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="flex items-center justify-between p-4 bg-white border border-gray-100 rounded-xl hover:border-[#028014]/20 hover:shadow-sm transition-all group"
                >
                  <span className="text-sm font-medium text-gray-700 group-hover:text-[#028014] transition-colors">{link.label}</span>
                  <ChevronRight size={14} className="text-gray-300 group-hover:text-[#028014] transition-colors" />
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ─── 8. CTA ──────────────────────────────────────────────────────── */}
        <section className="py-24 bg-gradient-to-br from-[#028014] to-[#014a0c] relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('/images/hero.png')] bg-cover bg-center opacity-10" />
          <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-6">
              Ready to Start Shopping?
            </h2>
            <p className="text-lg sm:text-xl text-white/80 max-w-2xl mx-auto mb-10">
              Join thousands of happy customers enjoying authentic African groceries 
              delivered to their door.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/signup"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-[#028014] rounded-xl font-semibold hover:bg-gray-100 transition-colors shadow-lg"
              >
                Create Account
                <ArrowRight size={18} />
              </Link>
              <Link
                href="/collection/all"
                className="inline-flex items-center gap-2 px-8 py-4 border-2 border-white/30 text-white rounded-xl font-semibold hover:bg-white/10 transition-colors"
              >
                Browse Products
                <ExternalLink size={18} />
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
        .animate-fade-in {
          animation: fade-in 0.8s ease-out forwards;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </>
  );
}