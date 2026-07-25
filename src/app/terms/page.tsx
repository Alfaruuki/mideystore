'use client';

import Link from 'next/link';
import { ChevronRight, Scale } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function TermsPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-white">
        {/* Hero */}
        <section className="bg-gradient-to-br from-[#028014] to-[#014a0c] py-8 sm:py-12 -mt-12">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-white text-xs font-semibold tracking-wide uppercase mb-4">
              <Scale size={14} />
              Legal
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">Terms of Service</h1>
            <p className="text-white/70 text-lg">Last updated: 25 July 2026</p>
          </div>
        </section>

        {/* Content */}
        <section className="py-16 sm:py-20">
          <div className="max-w-3xl mx-auto px-4 sm:px-6">
            <div className="space-y-8 text-sm text-gray-600 leading-relaxed">
              <p>
                These Terms of Service ("Terms") govern your use of the Midey Foods website and the 
                purchase of products from our online store. By accessing our website or placing an order, 
                you agree to be bound by these Terms.
              </p>

              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-3">1. Our Business</h2>
                <p>
                  Midey Foods is a UK-based African food retailer. We source authentic African food products 
                  from trusted producers, inspect them for quality, professionally process and package them, 
                  and deliver them directly to customers. We are a retailer, not a marketplace, and we take 
                  ownership and responsibility for every product we sell.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-3">2. Account Registration</h2>
                <p className="mb-3">When you create an account with us, you agree to:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Provide accurate, current, and complete information.</li>
                  <li>Maintain the security of your account credentials.</li>
                  <li>Notify us immediately of any unauthorised use of your account.</li>
                  <li>Be responsible for all activities under your account.</li>
                </ul>
                <p className="mt-3">We reserve the right to refuse service, terminate accounts, or cancel orders at our discretion.</p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-3">3. Product Information</h2>
                <p>
                  We make every effort to display accurate product descriptions, pricing, and images. However, 
                  we do not guarantee that product descriptions or other content are error-free, complete, or 
                  current. We reserve the right to correct any errors and update information at any time 
                  without prior notice.
                </p>
                <p className="mt-3">
                  Product prices are subject to change without notice. We reserve the right to modify or 
                  discontinue products at any time.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-3">4. Orders and Payment</h2>
                <p className="mb-3">By placing an order, you agree to:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Pay the full price for the products and any applicable shipping charges.</li>
                  <li>Provide accurate payment and shipping information.</li>
                  <li>Authorise us to charge your payment method for the total amount.</li>
                </ul>
                <p className="mt-3">
                  We reserve the right to refuse or cancel any order for reasons including product availability, 
                  pricing errors, or suspected fraud. If we cancel an order after payment has been processed, 
                  we will issue a full refund.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-3">5. Pricing and Taxes</h2>
                <p>
                  All prices are displayed in GBP (British Pounds) unless otherwise indicated. Prices include 
                  VAT where applicable. Shipping costs are calculated at checkout and are not included in the 
                  product price unless stated otherwise. You are responsible for any customs duties, taxes, 
                  or fees that may apply to international orders.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-3">6. Shipping and Delivery</h2>
                <p className="mb-3">
                  We ship to addresses within the UK and select international destinations. Delivery times 
                  are estimates and not guaranteed. We are not responsible for delays caused by shipping 
                  carriers, customs processing, or other factors beyond our control.
                </p>
                <p className="mb-3">
                  Risk of loss and title for products purchased from us pass to you upon delivery of the 
                  items to the carrier. You are responsible for inspecting your order upon delivery and 
                  notifying us of any issues within 48 hours.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-3">7. Returns and Refunds</h2>
                <p className="mb-3">
                  We want you to be satisfied with your purchase. If you are not satisfied, please contact us 
                  within 14 days of delivery. Our return policy includes the following conditions:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Items must be unopened and in their original packaging where applicable.</li>
                  <li>For hygiene reasons, opened food items cannot be returned unless faulty.</li>
                  <li>Refunds are processed within 5-10 business days after approval.</li>
                  <li>Return shipping costs are covered by us if the return is due to our error.</li>
                </ul>
              </div>

              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-3">8. Intellectual Property</h2>
                <p>
                  All content on our website, including text, images, logos, product descriptions, and design, 
                  is the property of Midey Foods and is protected by applicable intellectual property laws. 
                  You may not reproduce, distribute, or create derivative works without our express written consent.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-3">9. Limitation of Liability</h2>
                <p>
                  To the fullest extent permitted by law, Midey Foods shall not be liable for any indirect, 
                  incidental, special, or consequential damages arising from your use of our website or 
                  purchase of our products. Our total liability for any claim shall not exceed the amount 
                  paid by you for the product in question.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-3">10. Indemnification</h2>
                <p>
                  You agree to indemnify and hold Midey Foods harmless from any claims, damages, or expenses 
                  arising from your use of our website, violation of these Terms, or infringement of any 
                  third-party rights.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-3">11. Governing Law</h2>
                <p>
                  These Terms shall be governed by and construed in accordance with the laws of the United 
                  Kingdom. Any disputes arising under these Terms shall be subject to the exclusive 
                  jurisdiction of the courts of the United Kingdom.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-3">12. Changes to Terms</h2>
                <p>
                  We reserve the right to update or modify these Terms at any time. Changes will be effective 
                  immediately upon posting. Your continued use of our website after any changes constitutes 
                  acceptance of the new Terms.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-3">13. Contact</h2>
                <p>
                  If you have any questions about these Terms, please contact us:
                </p>
                <p className="mt-2">
                  Email: <a href="mailto:mideyfoods222@gmail.com" className="text-[#028014] font-medium hover:underline">mideyfoods222@gmail.com</a>
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}