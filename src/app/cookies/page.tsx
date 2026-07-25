'use client';

import Link from 'next/link';
import { ChevronRight, Cookie } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function CookiesPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-white">
        {/* Hero */}
        <section className="bg-gradient-to-br from-[#028014] to-[#014a0c] py-8 sm:py-12 -mt-12">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-white text-xs font-semibold tracking-wide uppercase mb-4">
              <Cookie size={14} />
              Legal
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">Cookie Policy</h1>
            <p className="text-white/70 text-lg">Last updated: 25 July 2026</p>
          </div>
        </section>

        {/* Content */}
        <section className="py-16 sm:py-20">
          <div className="max-w-3xl mx-auto px-4 sm:px-6">
            <div className="space-y-8 text-sm text-gray-600 leading-relaxed">
              <p>
                This Cookie Policy explains how Midey Foods ("we", "our", or "us") uses cookies 
                and similar tracking technologies on our website. By using our website, you consent to the 
                use of cookies as described in this policy.
              </p>

              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-3">1. What Are Cookies?</h2>
                <p>
                  Cookies are small text files that are stored on your device (computer, tablet, or mobile) 
                  when you visit a website. They are widely used to make websites work more efficiently, 
                  enhance your browsing experience, and provide information to website owners.
                </p>
                <p className="mt-3">
                  Cookies can be "persistent" or "session" cookies. Persistent cookies remain on your 
                  device for a set period, while session cookies are deleted when you close your browser.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-3">2. Types of Cookies We Use</h2>
                
                <h3 className="text-lg font-semibold text-gray-900 mb-2 mt-4">Essential Cookies</h3>
                <p>
                  These cookies are necessary for our website to function properly. They enable core 
                  functionality such as security, network management, and shopping cart functionality. 
                  You cannot opt out of these cookies as they are essential for the website to work.
                </p>

                <h3 className="text-lg font-semibold text-gray-900 mb-2 mt-4">Analytics Cookies</h3>
                <p>
                  These cookies help us understand how visitors interact with our website by collecting 
                  and reporting information anonymously. We use this data to improve our website's 
                  performance and user experience. This includes Google Analytics and similar services.
                </p>

                <h3 className="text-lg font-semibold text-gray-900 mb-2 mt-4">Functional Cookies</h3>
                <p>
                  These cookies enhance your browsing experience by remembering your preferences, such as 
                  your currency selection, language preferences, and items in your shopping cart.
                </p>

                <h3 className="text-lg font-semibold text-gray-900 mb-2 mt-4">Marketing Cookies</h3>
                <p>
                  These cookies are used to deliver relevant advertisements and track the effectiveness 
                  of our marketing campaigns. They may be set by our advertising partners to build a 
                  profile of your interests and show you relevant ads on other websites.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-3">3. Third-Party Cookies</h2>
                <p>
                  We may use third-party services that set their own cookies on our website. These include:
                </p>
                <ul className="list-disc pl-6 space-y-2 mt-3">
                  <li><strong>Google Analytics:</strong> For website analytics and performance measurement.</li>
                  <li><strong>Payment Processors:</strong> For secure payment processing (these cookies are essential for transactions).</li>
                  <li><strong>Social Media Platforms:</strong> For social sharing features and embedded content.</li>
                </ul>
                <p className="mt-3">
                  These third-party services have their own cookie policies. We recommend reviewing their 
                  policies for more information.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-3">4. How to Manage Cookies</h2>
                <p className="mb-3">
                  Most web browsers allow you to control cookies through their settings. You can:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Delete all cookies from your browser.</li>
                  <li>Block cookies from being set.</li>
                  <li>Set your browser to notify you when a cookie is being set.</li>
                </ul>
                <p className="mt-3">
                  Please note that if you disable cookies, some features of our website may not function 
                  properly, and your shopping experience may be affected.
                </p>
                <p className="mt-3">
                  To manage cookies, you can adjust your browser settings. Below are links to instructions 
                  for common browsers:
                </p>
                <ul className="list-disc pl-6 space-y-1 mt-2">
                  <li><a href="https://support.google.com/chrome/answer/95647" target="_blank" rel="noopener noreferrer" className="text-[#028014] hover:underline">Google Chrome</a></li>
                  <li><a href="https://support.mozilla.org/en-US/kb/enable-and-disable-cookies-website-preferences" target="_blank" rel="noopener noreferrer" className="text-[#028014] hover:underline">Mozilla Firefox</a></li>
                  <li><a href="https://support.apple.com/guide/safari/manage-cookies-and-website-data-sfri11471/mac" target="_blank" rel="noopener noreferrer" className="text-[#028014] hover:underline">Safari</a></li>
                  <li><a href="https://support.microsoft.com/en-us/microsoft-edge/delete-cookies-in-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09" target="_blank" rel="noopener noreferrer" className="text-[#028014] hover:underline">Microsoft Edge</a></li>
                </ul>
              </div>

              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-3">5. Cookie Consent</h2>
                <p>
                  When you first visit our website, we display a cookie banner that allows you to accept 
                  or decline non-essential cookies. By clicking "Accept All" or continuing to browse our 
                  website with your current cookie settings, you consent to the use of cookies as described 
                  in this policy. You can change your preferences at any time by adjusting your browser 
                  settings.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-3">6. Updates to This Policy</h2>
                <p>
                  We may update this Cookie Policy from time to time to reflect changes in our practices 
                  or for legal or regulatory reasons. We encourage you to review this policy periodically 
                  to stay informed about how we use cookies.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-3">7. Contact Us</h2>
                <p>
                  If you have any questions about our use of cookies, please contact us:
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