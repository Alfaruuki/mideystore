'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#028014] text-white">
      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Company info */}
          <div className="flex flex-col items-center text-center">
            <div className="relative w-96 h-12 mb-4">
              <Image src="/image.png" alt="Mideyfoods" fill className="object-contain" priority />
            </div>
            <span className="text-xs text-white/80 mt-2">...Your sure way of eating healthy</span>
            <p className="mt-4 text-sm text-white/80">Premium African products delivered to your doorstep.</p>
            
            {/* Social links */}
            <div className="mt-6 flex gap-4">
              <a href="https://facebook.com/mideyfoods" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 transition-colors flex items-center justify-center" aria-label="Facebook">
                <img src="/facebook-color-svgrepo-com.svg" alt="Facebook" className="w-5 h-5" />
              </a>
              <a href="https://instagram.com/mideyfoods" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 transition-colors flex items-center justify-center" aria-label="Instagram">
                <img src="/instagram-1-svgrepo-com.svg" alt="Instagram" className="w-5 h-5" />
              </a>
              <a href="https://tiktok.com/@mideyfoods" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 transition-colors flex items-center justify-center" aria-label="TikTok">
                <img src="/tiktok-logo-logo-svgrepo-com.svg" alt="TikTok" className="w-5 h-5" />
              </a>
              <a href="https://twitter.com/mideyfoods" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 transition-colors flex items-center justify-center" aria-label="X (Twitter)">
                <svg viewBox="0 0 24 24" className="w-4 h-4" fill="white">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
              <a href="https://linkedin.com/company/mideyfoods" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 transition-colors flex items-center justify-center" aria-label="LinkedIn">
                <svg viewBox="0 0 24 24" className="w-4 h-4" fill="white">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-3 text-sm text-white/80">
              <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link href="/#products" className="hover:text-white transition-colors">Shop</Link></li>
              <li><Link href="/collection/all" className="hover:text-white transition-colors">Categories</Link></li>
              <li><Link href="/collection/best-sellers" className="hover:text-white transition-colors">Best Sellers</Link></li>
              <li><Link href="/collection/new-arrivals" className="hover:text-white transition-colors">New Arrivals</Link></li>
            </ul>
          </div>

          {/* Customer service */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Customer Service</h3>
            <ul className="space-y-3 text-sm text-white/80">
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
              <li><Link href="/track-order" className="hover:text-white transition-colors">Track Order</Link></li>
              <li><Link href="/faq" className="hover:text-white transition-colors">FAQs</Link></li>
            </ul>
          </div>

          {/* Company info links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Company</h3>
            <ul className="space-y-3 text-sm text-white/80">
              <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/how-it-works" className="hover:text-white transition-colors">How It Works</Link></li>
              <li><Link href="/blog" className="hover:text-white transition-colors">Blog</Link></li>
              <li><Link href="/careers" className="hover:text-white transition-colors">Careers</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Get in Touch</h3>
            <div className="space-y-4 text-sm text-white/80">
              <div className="flex gap-3 items-start">
                <Phone size={18} className="mt-0.5 shrink-0" />
                <div>
                  <p className="font-semibold text-white">Phone</p>
                  <p><a href="tel:+31658951851" className="hover:text-white transition-colors">+31 6 589 518 51</a></p>
                </div>
              </div>
              <div className="flex gap-3 items-start">
                <Mail size={18} className="mt-0.5 shrink-0" />
                <div>
                  <p className="font-semibold text-white">Email</p>
                  <p><a href="mailto:mideyfoods222@gmail.com" className="hover:text-white transition-colors">mideyfoods222@gmail.com</a></p>
                </div>
              </div>
              <div className="flex gap-3 items-start">
                <MapPin size={18} className="mt-0.5 shrink-0" />
                <div>
                  <p className="font-semibold text-white">Address</p>
                  <p>Rotterdam, Netherlands</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Accepted Payment Methods */}
      <div className="border-t border-white/10 py-8">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h3 className="font-semibold text-lg mb-5">ACCEPTED PAYMENT METHODS</h3>
          <div className="flex justify-center items-center gap-4 flex-wrap">
            {/* Visa */}
            <div className="flex items-center bg-white rounded-lg px-3 py-2 shadow-sm">
              <img src="/visa-svgrepo-com.svg" alt="Visa" className="h-8 w-auto" />
            </div>
            {/* Mastercard */}
            <div className="flex items-center bg-white rounded-lg px-3 py-2 shadow-sm">
              <img src="/mastercard-svgrepo-com.svg" alt="Mastercard" className="h-8 w-auto" />
            </div>
            {/* PayPal */}
            <div className="flex items-center bg-white rounded-lg px-3 py-2 shadow-sm">
              <img src="/paypal-3-svgrepo-com.svg" alt="PayPal" className="h-8 w-auto" />
            </div>
            {/* Ideal */}
            <div className="flex items-center bg-white rounded-lg px-3 py-2 shadow-sm">
              <img src="/ideal-logo-svgrepo-com.svg" alt="iDEAL" className="h-8 w-auto" />
            </div>
            {/* SEPA */}
            <div className="flex items-center bg-white rounded-lg px-3 py-2 shadow-sm">
              <img src="/sepa-svgrepo-com.svg" alt="SEPA" className="h-8 w-auto" />
            </div>
            {/* Apple Pay */}
            <div className="flex items-center bg-white rounded-lg px-3 py-2 shadow-sm">
              <img src="/apple-pay-svgrepo-com.svg" alt="Apple Pay" className="h-8 w-auto" />
            </div>
            {/* Google Pay */}
            <div className="flex items-center bg-white rounded-lg px-3 py-2 shadow-sm">
              <img src="/google-pay-svgrepo-com.svg" alt="Google Pay" className="h-8 w-auto" />
            </div>
            {/* Klarna */}
            <div className="flex items-center bg-white rounded-lg px-3 py-2 shadow-sm">
              <img src="/klarna-svgrepo-com.svg" alt="Klarna" className="h-8 w-auto" />
            </div>
            {/* Alipay */}
            <div className="flex items-center bg-white rounded-lg px-3 py-2 shadow-sm">
              <img src="/alipay-svgrepo-com.svg" alt="Alipay" className="h-8 w-auto" />
            </div>
            {/* MB (Multibanco) */}
            <div className="flex items-center bg-white rounded-lg px-3 py-2 shadow-sm">
              <img src="/mb-multibanco-svgrepo-com.svg" alt="Multibanco" className="h-8 w-auto" />
            </div>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-white/10"></div>

      {/* Bottom footer */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-white/60">
          <p>&copy; {currentYear} Mideyfoods. All rights reserved.</p>
          <div className="flex gap-6 md:justify-end">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
            <Link href="#" className="hover:text-white transition-colors">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
