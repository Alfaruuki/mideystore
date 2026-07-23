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
              <a href="#" className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors text-sm">f</a>
              <a href="#" className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors text-sm">𝕏</a>
              <a href="#" className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors text-sm">📷</a>
              <a href="#" className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors text-sm">in</a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-3 text-sm text-white/80">
              <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Shop</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Categories</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Best Sellers</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">New Arrivals</Link></li>
            </ul>
          </div>

          {/* Customer service */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Customer Service</h3>
            <ul className="space-y-3 text-sm text-white/80">
              <li><Link href="#" className="hover:text-white transition-colors">Contact Us</Link></li>
              <li><Link href="/track-order" className="hover:text-white transition-colors">Track Order</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Returns & Exchanges</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Shipping Info</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">FAQs</Link></li>
            </ul>
          </div>

          {/* Company info links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Company</h3>
            <ul className="space-y-3 text-sm text-white/80">
              <li><Link href="#" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">How It Works</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Become a Seller</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Blog</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Careers</Link></li>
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
