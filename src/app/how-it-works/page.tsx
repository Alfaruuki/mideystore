'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { 
  PackageSearch, ClipboardCheck, UserCheck, ShieldCheck, Truck, 
  Globe, ArrowRight
} from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

// ─── DATA ───────────────────────────────────────────────────────────────────

const steps = [
  {
    step: '01',
    icon: PackageSearch,
    title: 'Sourcing Authentic Products',
    description: 'We personally source authentic African food products from trusted farmers and producers across Africa, selecting only the finest ingredients for our customers.',
    gradient: 'from-[#028014] to-[#04a31a]'
  },
  {
    step: '02',
    icon: ClipboardCheck,
    title: 'Quality Inspection',
    description: 'Every product is carefully inspected for quality, freshness, and authenticity. We ensure only the best items reach our customers.',
    gradient: 'from-[#028014] to-[#04a31a]'
  },
  {
    step: '03',
    icon: UserCheck,
    title: 'Cleaning & Processing',
    description: 'Products are cleaned, sorted, and professionally processed where applicable. We maintain strict hygiene standards throughout.',
    gradient: 'from-[#028014] to-[#04a31a]'
  },
  {
    step: '04',
    icon: ShieldCheck,
    title: 'Professional Packaging',
    description: 'Foods are hygienically packaged under food safety standards, preserving freshness and flavour for delivery.',
    gradient: 'from-[#028014] to-[#04a31a]'
  },
  {
    step: '05',
    icon: Truck,
    title: 'Order & Dispatch',
    description: 'Customers place orders through our website. We carefully pack and dispatch orders quickly to ensure prompt delivery.',
    gradient: 'from-[#028014] to-[#04a31a]'
  },
  {
    step: '06',
    icon: Globe,
    title: 'Delivery & Enjoy',
    description: 'Customers receive authentic African groceries delivered to their doorstep, ready to enjoy with confidence.',
    gradient: 'from-[#F44235] to-[#E53935]'
  }
];

// ─── COMPONENT ──────────────────────────────────────────────────────────────

export default function HowItWorksPage() {
  const [visibleSteps, setVisibleSteps] = useState<Set<number>>(new Set());
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.getAttribute('data-step-index'));
            setVisibleSteps(prev => new Set(prev).add(index));
          }
        });
      },
      { threshold: 0.2 }
    );

    stepRefs.current.forEach(ref => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Header />
      <main className="min-h-screen bg-white pt-24">
        {/* ─── HERO ────────────────────────────────────────────────────────── */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[#028014] via-[#026b11] to-[#014a0c] min-h-[60vh] flex items-center">
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-[url('/images/hero.png')] bg-cover bg-center opacity-15" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-black/20 to-transparent" />
          </div>
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 sm:py-28 w-full">
            <div className="max-w-2xl animate-fade-in">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm text-white text-xs font-semibold tracking-wide uppercase mb-6">
                How It Works
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white leading-tight mb-4">
                Authentic African Groceries
              </h1>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F44235] leading-tight mb-6">
                From Source to Your Door
              </h2>
              <p className="text-lg sm:text-xl text-white/80 leading-relaxed max-w-xl">
                Midey Foods personally sources authentic African food products, inspects them for quality, 
                professionally processes and packages them, and delivers them directly to your doorstep.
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
                  href="/collection/all"
                  className="inline-flex items-center gap-2 px-8 py-4 border-2 border-white/30 text-white rounded-xl font-semibold hover:bg-white/10 transition-colors"
                >
                  Shop Now
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ─── PROCESS OVERVIEW ───────────────────────────────────────────── */}
        <section className="py-20 sm:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="text-center max-w-3xl mx-auto mb-20">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F44235]/10 text-[#F44235] text-xs font-semibold tracking-wide uppercase mb-4">
                The Process
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-4">
                From Sourcing to Your Kitchen
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                A careful journey that transforms authentic African ingredients into trusted groceries 
                through careful sourcing, quality inspection, hygienic processing, professional packaging, 
                and fast delivery.
              </p>
            </div>

            {/* ─── VERTICAL TIMELINE ──────────────────────────────────────── */}
            <div className="relative max-w-4xl mx-auto">
              {/* Vertical line */}
              <div className="absolute left-8 sm:left-1/2 top-0 bottom-0 w-0.5 bg-[#028014]/20 -translate-x-1/2 hidden sm:block" />
              
              <div className="space-y-16 sm:space-y-24">
                {steps.map((step, index) => {
                  const Icon = step.icon;
                  const isVisible = visibleSteps.has(index);
                  const isLeft = index % 2 === 0;

                  return (
                    <div
                      key={step.step}
                      ref={el => { stepRefs.current[index] = el; }}
                      data-step-index={index}
                      className={`relative flex flex-col sm:flex-row items-start gap-6 sm:gap-12 transition-all duration-700 ease-out ${
                        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                      }`}
                    >
                      {/* Desktop: alternating layout */}
                      <div className={`hidden sm:block flex-1 ${isLeft ? 'text-right pr-12' : 'order-3 pl-12'}`}>
                        <div className={`inline-block bg-white rounded-2xl p-6 shadow-lg border border-gray-100 max-w-md ${
                          isLeft ? 'text-right' : 'text-left'
                        }`}>
                          <div className="flex items-center gap-3 mb-3 justify-between">
                            <span className="text-xs font-bold text-[#F44235] tracking-wider">
                              STEP {step.step}
                            </span>
                            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${step.gradient} flex items-center justify-center`}>
                              <Icon size={20} className="text-white" />
                            </div>
                          </div>
                          <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                          <p className="text-sm text-gray-500 leading-relaxed">{step.description}</p>
                        </div>
                      </div>

                      {/* Timeline dot (desktop) */}
                      <div className="hidden sm:flex absolute left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-white border-4 border-[#028014] shadow-md items-center justify-center z-10">
                        <div className="w-3 h-3 rounded-full bg-[#028014]" />
                      </div>

                      {/* Mobile: always left-aligned */}
                      <div className="sm:hidden flex items-start gap-4 w-full">
                        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${step.gradient} flex items-center justify-center shrink-0 shadow-md`}>
                          <Icon size={22} className="text-white" />
                        </div>
                        <div className="flex-1">
                          <span className="text-xs font-bold text-[#F44235] tracking-wider">STEP {step.step}</span>
                          <h3 className="text-lg font-bold text-gray-900 mt-1">{step.title}</h3>
                          <p className="text-sm text-gray-500 mt-1 leading-relaxed">{step.description}</p>
                        </div>
                      </div>

                      {/* Desktop right column spacer */}
                      <div className={`hidden sm:block flex-1 ${isLeft ? '' : 'order-1'}`} />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ─── CTA ────────────────────────────────────────────────────────── */}
        <section className="py-24 sm:py-32 bg-gradient-to-br from-[#028014] to-[#014a0c] relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('/images/hero.png')] bg-cover bg-center opacity-10" />
          <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F44235]/20 text-[#F44235] text-xs font-semibold tracking-wide uppercase mb-4">
              Ready to Start?
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-6">
              Shop with Confidence
            </h2>
            <p className="text-lg sm:text-xl text-white/80 max-w-2xl mx-auto mb-10 leading-relaxed">
              Join thousands of happy customers enjoying authentic African groceries from our trusted 
              selection — carefully sourced, quality inspected, and delivered to your door.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/collection/all"
                className="inline-flex items-center gap-2 px-8 py-4 bg-[#F44235] text-white rounded-xl font-semibold hover:bg-[#E53935] transition-colors shadow-lg"
              >
                Browse Products
                <ArrowRight size={18} />
              </Link>
              <Link
                href="/signup"
                className="inline-flex items-center gap-2 px-8 py-4 border-2 border-white/30 text-white rounded-xl font-semibold hover:bg-white/10 transition-colors"
              >
                Create Account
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
      `}</style>
    </>
  );
}