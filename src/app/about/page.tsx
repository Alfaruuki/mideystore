'use client';

import Link from 'next/link';
import { 
  ShieldCheck, PackageCheck, Truck, Leaf, BarChart3, 
  Globe, TrendingUp, ArrowRight, CheckCircle, 
  Building2, Users, Award
} from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

// ─── DATA ───────────────────────────────────────────────────────────────────

const features = [
  {
    icon: ShieldCheck,
    title: 'Careful Sourcing & Selection',
    description: 'We personally source authentic African food products from trusted farmers and producers across Africa, selecting only the finest ingredients for our customers.'
  },
  {
    icon: Leaf,
    title: 'Quality Inspection',
    description: 'Every product is carefully inspected for quality, freshness, and authenticity before being accepted. We ensure only the best items reach your kitchen.'
  },
  {
    icon: Award,
    title: 'Cleaning & Processing',
    description: 'Products are cleaned, sorted, and professionally processed where applicable. We maintain strict hygiene and food safety standards throughout.'
  },
  {
    icon: PackageCheck,
    title: 'Professional Packaging',
    description: 'Foods are hygienically packaged under our brand to preserve freshness, maintain quality, and ensure safe delivery to your doorstep.'
  },
  {
    icon: Truck,
    title: 'Direct Logistics & Delivery',
    description: 'We manage every delivery ourselves — from our facility to your door — ensuring your order arrives fresh, on time, and in perfect condition.'
  }
];

const stats = [
  { value: '200+', label: 'Premium Products' },
  { value: '50+', label: 'Countries Served' },
  { value: '10,000+', label: 'Orders Completed' },
  { value: '99%', label: 'Delivery Success Rate' }
];

// ─── COMPONENT ──────────────────────────────────────────────────────────────

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-white pt-24">
        {/* ─── 1. HERO ──────────────────────────────────────────────────────── */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[#028014] via-[#026b11] to-[#014a0c] min-h-[70vh] flex items-center">
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-[url('/images/hero.png')] bg-cover bg-center opacity-15" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/30 to-transparent" />
          </div>
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 sm:py-28 w-full">
            <div className="max-w-2xl animate-fade-in">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm text-white text-xs font-semibold tracking-wide uppercase mb-6">
                About Us
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white leading-tight mb-6">
                Authentic African Groceries{' '}
                <span className="text-[#F44235]">Delivered with Care</span>
              </h1>
              <p className="text-lg sm:text-xl text-white/80 leading-relaxed max-w-xl">
                Midey Foods is a trusted African food brand. We personally source authentic products 
                from trusted producers across Africa, inspect every item for quality, professionally 
                process and package them, and deliver directly to our customers through secure payments 
                and reliable fulfilment.
              </p>
              <div className="flex gap-4 mt-10">
                <Link
                  href="/collection/all"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-[#F44235] text-white rounded-xl font-semibold hover:bg-[#E53935] transition-colors shadow-lg"
                >
                  Browse Products
                  <ArrowRight size={18} />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-8 py-4 border-2 border-white/30 text-white rounded-xl font-semibold hover:bg-white/10 transition-colors"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ─── 2. WHO WE ARE ───────────────────────────────────────────────── */}
        <section className="py-20 sm:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              {/* Left */}
              <div>
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F44235]/10 text-[#F44235] text-xs font-semibold tracking-wide uppercase mb-4">
                  Who We Are
                </span>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-6">
                  A Trusted African Food{' '}
                  <span className="text-[#028014]">Retailer Since Day One</span>
                </h2>
                <p className="text-gray-600 leading-relaxed mb-6">
                  Midey Foods provides quality inspection, careful processing, professional packaging, 
                  and direct delivery — all through a single trusted business. We personally source 
                  every product we sell.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  We are a retailer rather than a marketplace. Our role is to source authentic products 
                  from trusted producers across Africa, ensure their quality, and deliver them directly 
                  to our customers — guaranteeing freshness, authenticity, and consistent quality.
                </p>
              </div>
              {/* Right */}
              <div className="relative">
                <div className="rounded-2xl overflow-hidden shadow-xl">
                  <img
                    src="/images/hero.png"
                    alt="African agricultural products"
                    className="w-full h-[400px] sm:h-[500px] object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-lg p-6 hidden sm:block">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-[#028014]/10 flex items-center justify-center">
                      <Globe size={24} className="text-[#028014]" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-gray-900">200+</p>
                      <p className="text-xs text-gray-500">Premium Products</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ─── STATS BAR ──────────────────────────────────────────────────── */}
        <section className="bg-[#028014]/5 border-y border-[#028014]/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="text-3xl sm:text-4xl font-bold text-[#028014]">{stat.value}</p>
                  <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── 3. OUR MISSION ─────────────────────────────────────────────── */}
        <section className="py-20 sm:py-28 bg-gradient-to-br from-[#028014] to-[#014a0c] relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('/images/hero.png')] bg-cover bg-center opacity-10" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              {/* Left */}
              <div>
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F44235]/20 text-[#F44235] text-xs font-semibold tracking-wide uppercase mb-4">
                  Our Mission
                </span>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-6">
                  Bringing Africa's Finest{' '}
                  <span className="text-[#F44235]">to Your Table</span>
                </h2>
                <p className="text-white/80 text-lg leading-relaxed">
                  Our mission is to make authentic African groceries accessible to everyone. We personally 
                  source, inspect, process, and deliver premium African food products — ensuring quality, 
                  freshness, and customer satisfaction every step of the way.
                </p>
              </div>
              {/* Right */}
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
                <div className="grid grid-cols-2 gap-6">
                  {[
                    { icon: Globe, label: 'Global Reach' },
                    { icon: PackageCheck, label: 'Quality Products' },
                    { icon: Truck, label: 'Fast Delivery' },
                    { icon: TrendingUp, label: 'Customer First' }
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.label} className="text-center p-4">
                        <div className="w-12 h-12 rounded-full bg-[#F44235]/20 flex items-center justify-center mx-auto mb-3">
                          <Icon size={22} className="text-[#F44235]" />
                        </div>
                        <p className="text-sm font-semibold text-white">{item.label}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ─── 4. WHAT WE DO ──────────────────────────────────────────────── */}
        <section className="py-20 sm:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F44235]/10 text-[#F44235] text-xs font-semibold tracking-wide uppercase mb-4">
                What We Do
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-4">
                From Source to Your Door
              </h2>
              <p className="text-lg text-gray-600">
                Midey Foods manages every stage — from sourcing across Africa to delivery at your doorstep — 
                ensuring quality, freshness, and reliable service.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((feature) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={feature.title}
                    className="group bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-lg hover:border-[#028014]/20 transition-all duration-300 hover:-translate-y-1"
                  >
                    <div className="w-12 h-12 rounded-xl bg-[#028014]/10 flex items-center justify-center mb-4 group-hover:bg-[#028014] transition-colors duration-300">
                      <Icon size={24} className="text-[#028014] group-hover:text-white transition-colors duration-300" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                    <p className="text-sm text-gray-500 leading-relaxed">{feature.description}</p>
                  </div>
                );
              })}

              {/* CTA Card */}
              <div className="bg-gradient-to-br from-[#028014] to-[#014a0c] rounded-2xl p-6 shadow-lg flex flex-col justify-center">
                <h3 className="text-xl font-bold text-white mb-3">
                  Ready to taste authentic African groceries?
                </h3>
                <Link
                  href="/collection/all"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#F44235] text-white rounded-xl font-semibold text-sm hover:bg-[#E53935] transition-colors mt-auto"
                >
                  Browse Products
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ─── 5. OUR MODEL ────────────────────────────────────────────────── */}
        <section className="py-20 sm:py-28 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
              {/* Left */}
              <div>
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F44235]/10 text-[#F44235] text-xs font-semibold tracking-wide uppercase mb-4">
                  Our Model
                </span>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-6">
                  A Trusted Retailer,{' '}
                  <span className="text-[#028014]">From Source to Door</span>
                </h2>
                <p className="text-gray-600 leading-relaxed mb-8">
                  Midey Foods generates revenue through product sales. We take ownership of every product 
                  we sell — from sourcing and inspection to processing, packaging, and delivery. 
                  We control the entire process to ensure quality and consistency.
                </p>
                <div className="grid sm:grid-cols-3 gap-4">
                  {[
                    { icon: BarChart3, label: 'Product Sales' },
                    { icon: Building2, label: 'Wholesale Orders' },
                    { icon: Truck, label: 'Direct Delivery' }
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.label} className="bg-white rounded-xl p-4 border border-gray-100 text-center">
                        <Icon size={20} className="text-[#028014] mx-auto mb-2" />
                        <p className="text-xs font-medium text-gray-700">{item.label}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
              {/* Right */}
              <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
                <div className="w-16 h-16 rounded-full bg-[#028014]/10 flex items-center justify-center mb-6">
                  <ShieldCheck size={32} className="text-[#028014]" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">How We Operate</h3>
                <p className="text-gray-600 leading-relaxed mb-6">
                  Midey Foods is a trusted retailer. We personally source products from producers across 
                  Africa, inspect them for quality, professionally process and package them, and deliver 
                  them directly to our customers.
                </p>
                <ul className="space-y-3">
                  {[
                    'We personally source and prepare products',
                    'We operate a clean, professional packaging facility',
                    'We deliver quality products to our customers',
                    'We ensure freshness and satisfaction'
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <CheckCircle size={18} className="text-[#028014] mt-0.5 shrink-0" />
                      <span className="text-sm text-gray-600">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ─── 6. OUR VISION ──────────────────────────────────────────────── */}
        <section className="py-24 sm:py-32 bg-gradient-to-br from-[#028014] to-[#014a0c] relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('/images/hero.png')] bg-cover bg-center opacity-10" />
          <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F44235]/20 text-[#F44235] text-xs font-semibold tracking-wide uppercase mb-4">
              Our Vision
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-6">
              Africa's Most Trusted Food Brand
            </h2>
            <p className="text-lg sm:text-xl text-white/80 max-w-2xl mx-auto mb-10 leading-relaxed">
              Bringing authentic African groceries to homes worldwide with quality, care, and 
              the convenience of direct delivery.
            </p>
            <Link
              href="/collection/all"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#F44235] text-white rounded-xl font-semibold hover:bg-[#E53935] transition-colors shadow-lg"
            >
              Browse Products
              <ArrowRight size={18} />
            </Link>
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