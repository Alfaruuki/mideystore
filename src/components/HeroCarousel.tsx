"use client";

import React from "react";

const slides = [
  {
    title: "STANDARD BASKET",
    price: "£150",
    description:
      "Perfect for couples and small families — enjoy a weekly selection of fresh, healthy, and culturally relevant foods delivered right to your doorstep.",
    image: "/images/standard-basket.jpg",
    cta: "Get This Now",
  },
  {
    title: "FAMILY BUNDLE",
    price: "£240",
    description: "Bigger portions, more variety — designed for larger households.",
    image: "/images/family-bundle.jpg",
    cta: "Shop Family",
  },
  {
    title: "VEGAN SELECTION",
    price: "£120",
    description: "Plant-forward meals using authentic African ingredients and spices.",
    image: "/images/vegan-selection.jpg",
    cta: "Explore Vegan",
  },
];

export default function HeroCarousel() {
  const [index, setIndex] = React.useState(0);
  const [isPaused, setIsPaused] = React.useState(false);
  const intervalRef = React.useRef<number | null>(null);

  const next = React.useCallback(() => {
    setIndex((i) => (i + 1) % slides.length);
  }, []);

  const prev = React.useCallback(() => {
    setIndex((i) => (i - 1 + slides.length) % slides.length);
  }, []);

  React.useEffect(() => {
    if (isPaused) return;
    intervalRef.current = window.setInterval(() => {
      next();
    }, 4000);
    return () => {
      if (intervalRef.current) window.clearInterval(intervalRef.current);
    };
  }, [isPaused, next]);

  return (
    <section className="w-full">
      <div
        className="relative"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div className="max-w-7xl mx-auto px-6 py-16 lg:py-24">
          <div className="relative overflow-hidden">
            <div className="flex transition-transform duration-700" style={{ transform: `translateX(-${index * 100}%)` }}>
              {slides.map((s, idx) => (
                <div key={idx} className="w-full flex-shrink-0">
                  <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-8">
                    <div>
                      <span className="inline-block bg-[#FFEB3B] text-sm text-gray-700 px-3 py-1 rounded mb-6">Now Available!</span>
                      <h2 className="mt-6 text-5xl md:text-6xl font-extrabold leading-tight text-black">{s.title}</h2>

                      <p className="mt-6 text-3xl font-bold text-gray-900">{s.price}</p>

                      <p className="mt-6 text-gray-600 max-w-xl">{s.description}</p>

                      <div className="mt-8">
                        <a href="#" className="inline-block bg-[#F44235] text-white px-6 py-3 rounded-md font-semibold hover:bg-[#d9362d] transition-colors">{s.cta}</a>
                      </div>
                    </div>

                    <div className="flex justify-center lg:justify-end">
                      <div className="w-full max-w-xl">
                        <img src={s.image} alt={s.title} className="w-full h-auto object-cover rounded-lg shadow-lg" />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Arrows removed per design request */}

            <div className="absolute left-1/2 -translate-x-1/2 bottom-6 flex gap-2">
              {slides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  aria-label={`Go to slide ${i + 1}`}
                  className={`h-2 w-8 rounded-full ${i === index ? 'bg-[#0f2262]' : 'bg-gray-300'}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
