'use client';

import Link from 'next/link';
import { ChevronRight, Shield } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-white">
        {/* Hero */}
        <section className="bg-gradient-to-br from-[#028014] to-[#014a0c] py-8 sm:py-12 -mt-12">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-white text-xs font-semibold tracking-wide uppercase mb-4">
              <Shield size={14} />
              Legal
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">Privacy Policy</h1>
            <p className="text-white/70 text-lg">Last updated: 25 July 2026</p>
          </div>
        </section>

        {/* Content */}
        <section className="py-16 sm:py-20">
          <div className="max-w-3xl mx-auto px-4 sm:px-6">
            <div className="space-y-8 text-sm text-gray-600 leading-relaxed">
              <p>
                Midey Foods ("we", "our", or "us") is committed to protecting your privacy. 
                This Privacy Policy explains how we collect, use, disclose, and safeguard your information 
                when you visit our website and purchase our products.
              </p>

              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-3">1. Information We Collect</h2>
                <p className="mb-3">We may collect the following types of information:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Personal Information:</strong> Name, email address, phone number, shipping address, and payment information when you place an order.</li>
                  <li><strong>Account Information:</strong> Username, password, and account preferences if you create an account.</li>
                  <li><strong>Usage Data:</strong> Information about how you interact with our website, including pages visited, time spent, and referring URLs.</li>
                  <li><strong>Device Information:</strong> Browser type, operating system, and IP address.</li>
                  <li><strong>Cookies:</strong> We use cookies and similar tracking technologies as described in our Cookie Policy.</li>
                </ul>
              </div>

              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-3">2. How We Use Your Information</h2>
                <p className="mb-3">We use your information for the following purposes:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>To process and fulfill your orders, including payment processing and delivery.</li>
                  <li>To communicate with you about your orders, account, and our products.</li>
                  <li>To improve our website, products, and customer service.</li>
                  <li>To send marketing communications (with your consent where required by law).</li>
                  <li>To comply with legal obligations and prevent fraud.</li>
                </ul>
              </div>

              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-3">3. Payment Information</h2>
                <p>
                  All payment transactions are processed securely through our payment partners. We do not 
                  store full credit card details on our servers. Payment information is encrypted and 
                  processed in compliance with PCI DSS standards.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-3">4. Data Sharing and Disclosure</h2>
                <p className="mb-3">We may share your information with:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Delivery Partners:</strong> To ship your orders to your address.</li>
                  <li><strong>Payment Processors:</strong> To process your payments securely.</li>
                  <li><strong>Service Providers:</strong> IT services, analytics, and customer support tools.</li>
                  <li><strong>Legal Authorities:</strong> When required by law or to protect our rights.</li>
                </ul>
                <p className="mt-3">We do not sell your personal information to third parties.</p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-3">5. Data Security</h2>
                <p>
                  We implement appropriate technical and organisational measures to protect your personal 
                  information against unauthorised access, alteration, disclosure, or destruction. 
                  This includes SSL/TLS encryption for data transmission and secure storage practices.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-3">6. Your Rights</h2>
                <p className="mb-3">Depending on your location, you may have the following rights:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>The right to access your personal data.</li>
                  <li>The right to rectify inaccurate data.</li>
                  <li>The right to request deletion of your data.</li>
                  <li>The right to restrict or object to processing.</li>
                  <li>The right to data portability.</li>
                  <li>The right to withdraw consent at any time.</li>
                </ul>
                <p className="mt-3">To exercise any of these rights, please contact us at <a href="mailto:mideyfoods222@gmail.com" className="text-[#028014] font-medium hover:underline">mideyfoods222@gmail.com</a>.</p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-3">7. Data Retention</h2>
                <p>
                  We retain your personal information only for as long as necessary to fulfil the purposes 
                  outlined in this policy, unless a longer retention period is required by law. Order 
                  information is typically retained for accounting and tax purposes for the period required 
                  by applicable regulations.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-3">8. International Transfers</h2>
                <p>
                  Your information may be transferred to and processed in countries other than your own, 
                  including the United Kingdom and the Netherlands. We ensure appropriate safeguards are 
                  in place to protect your information in accordance with applicable data protection laws.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-3">9. Third-Party Links</h2>
                <p>
                  Our website may contain links to third-party websites. We are not responsible for the 
                  privacy practices or content of these sites. We encourage you to review their privacy 
                  policies before providing any personal information.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-3">10. Children's Privacy</h2>
                <p>
                  Our services are not directed to individuals under the age of 16. We do not knowingly 
                  collect personal information from children. If you believe a child has provided us with 
                  personal data, please contact us immediately.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-3">11. Changes to This Policy</h2>
                <p>
                  We may update this Privacy Policy from time to time. We will notify you of any changes 
                  by posting the new policy on this page and updating the "Last updated" date. 
                  We encourage you to review this policy periodically.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-3">12. Contact Us</h2>
                <p>
                  If you have any questions about this Privacy Policy or our data practices, please contact us:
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