import Link from 'next/link';

export default function HeroPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-(--brand-cream)">
      <div className="text-center p-12 max-w-3xl">
        <h1 className="text-4xl font-bold text-(--brand-warm-black) mb-4">Welcome to Mideyfoods</h1>
        <p className="text-lg text-gray-700 mb-6">Authentic African ingredients and snacks delivered to your door.</p>
        <Link href="/" className="inline-block px-6 py-3 bg-(--brand-red) text-white rounded-lg">Shop Now</Link>
      </div>
    </div>
  );
}
