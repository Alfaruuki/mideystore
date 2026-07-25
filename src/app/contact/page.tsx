'use client';

import { useState } from 'react';
import Link from 'next/link';
import { 
  Mail, Phone, MapPin, ChevronDown, ChevronRight, Check, Shield, 
  Users, Globe, Building2, Truck, Handshake, Award, CreditCard, 
  Loader2, Send, ExternalLink, Clock, MessageSquare, AlertCircle,
  CheckCircle, ArrowRight, ChevronUp, Plus
} from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

// ─── DATA ───────────────────────────────────────────────────────────────────

const whoWeServe = [
  {
    icon: Building2,
    title: 'Governments',
    description: 'Public procurement and institutional partnerships for food security programs across Africa.'
  },
  {
    icon: CreditCard,
    title: 'Banks & DFIs',
    description: 'Trade finance solutions and development finance partnerships for agricultural value chains.'
  },
  {
    icon: Globe,
    title: 'Export Promotion Councils',
    description: 'Collaboration on cross-border trade facilitation and market access for African exporters.'
  },
  {
    icon: Users,
    title: 'Manufacturers & Suppliers',
    description: 'Direct sourcing and distribution partnerships for premium African food products.'
  },
  {
    icon: Award,
    title: 'Regional Value Chain Leaders',
    description: 'Integration support for regional agricultural value chains across AfCFTA markets.'
  },
  {
    icon: Handshake,
    title: 'Trade Associations',
    description: 'Strategic alliances with chambers of commerce and industry bodies across the continent.'
  },
  {
    icon: Truck,
    title: 'Logistics Partners',
    description: 'End-to-end supply chain solutions for cross-border African trade and distribution.'
  },
  {
    icon: Shield,
    title: 'Technology Partners',
    description: 'Digital infrastructure and platform integration partnerships for trade enablement.'
  }
];

const offices = [
  {
    name: 'United States Headquarters',
    address: '123 Trade Center Boulevard, Suite 400',
    city: 'Houston, TX 77002',
    country: 'United States',
    map: 'https://maps.google.com/?q=Houston+TX'
  },
  {
    name: 'Nigeria Headquarters',
    address: '42 Awolowo Road, Ikoyi',
    city: 'Lagos',
    country: 'Nigeria',
    map: 'https://maps.google.com/?q=Ikoyi+Lagos+Nigeria'
  },
  {
    name: 'Regional Office',
    address: 'Moi Avenue, Upper Hill',
    city: 'Nairobi',
    country: 'Kenya',
    map: 'https://maps.google.com/?q=Upper+Hill+Nairobi+Kenya'
  }
];

const emails = [
  { label: 'General Enquiries', address: 'mideyfoods222@gmail.com' },
  { label: 'Sales', address: 'mideyfoods222@gmail.com' },
  { label: 'Support', address: 'mideyfoods222@gmail.com' },
  { label: 'Partnerships', address: 'mideyfoods222@gmail.com' },
  { label: 'Press', address: 'mideyfoods222@gmail.com' },
  { label: 'Careers', address: 'mideyfoods222@gmail.com' }
];

const phones = [
  { label: 'Customer Support', number: '+31 6 589 518 51' },
  { label: 'Sales', number: '+31 6 589 518 51' },
  { label: 'International Office', number: '+31 6 589 518 51' },
  { label: 'WhatsApp Business', number: '+31 6 589 518 51' }
];

const socialLinks = [
  { label: 'Facebook', url: 'https://www.facebook.com/share/1D6bcGNGK4/' },
  { label: 'Instagram', url: 'https://www.instagram.com/mideyfoodsltd' },
  { label: 'TikTok', url: 'https://tiktok.com/@mideyfoods' }
];

const trustIndicators = [
  { icon: Shield, text: 'Secure Communication' },
  { icon: Award, text: 'Enterprise Support' },
  { icon: CheckCircle, text: 'GDPR Compliant' },
  { icon: Users, text: 'Trusted by African Businesses' },
  { icon: Globe, text: 'Institutional Partnerships' }
];

const orgTypes = [
  'Buyer',
  'Supplier',
  'Government',
  'Bank',
  'Investor',
  'Export Council',
  'Logistics Partner',
  'Technology Partner',
  'Other'
];

const countries = [
  'United States', 'Nigeria', 'Kenya', 'Ghana', 'South Africa',
  'United Kingdom', 'Netherlands', 'Germany', 'France', 'Canada',
  'Ethiopia', 'Tanzania', 'Uganda', 'Rwanda', 'Senegal',
  'Ivory Coast', 'Morocco', 'Egypt', 'Angola', 'Zambia',
  'Other'
];

// ─── COMPONENT ──────────────────────────────────────────────────────────────

export default function ContactPage() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    company: '',
    email: '',
    phone: '',
    country: '',
    orgType: '',
    subject: '',
    message: ''
  });
  const [agreedToPrivacy, setAgreedToPrivacy] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Please enter a valid email';
    if (!formData.phone.trim()) newErrors.phone = 'Phone is required';
    else if (!/^\+?[\d\s\-()]{7,15}$/.test(formData.phone)) newErrors.phone = 'Please enter a valid phone number';
    if (!formData.country) newErrors.country = 'Please select a country';
    if (!formData.subject.trim()) newErrors.subject = 'Subject is required';
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    else if (formData.message.trim().length < 10) newErrors.message = 'Message must be at least 10 characters';
    if (!agreedToPrivacy) newErrors.privacy = 'You must agree to the privacy policy';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors(prev => { const n = { ...prev }; delete n[field]; return n; });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    setLoading(false);
    setSubmitted(true);
    setFormData({
      firstName: '', lastName: '', company: '', email: '', phone: '',
      country: '', orgType: '', subject: '', message: ''
    });
    setAgreedToPrivacy(false);
  };

  return (
    <>
      <Header />
      <main className="min-h-screen bg-white">
        {/* ─── 1. HERO SECTION ─────────────────────────────────────────────── */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[#028014] via-[#026b11] to-[#014a0c] -mt-12">
          <div className="absolute inset-0 bg-[url('/images/hero.png')] bg-cover bg-center opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-24 sm:py-32 lg:py-40">
            <div className="max-w-3xl mx-auto text-center animate-fade-in">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm text-white text-xs font-semibold tracking-wide uppercase mb-6">
                <Building2 size={14} />
                Institutional Partnerships
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
                Contact Us
              </h1>
              <p className="text-lg sm:text-xl text-white/80 max-w-2xl mx-auto leading-relaxed">
                Driving continental adoption and integration across AfCFTA member states.
              </p>
            </div>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent" />
        </section>

        {/* ─── 2. WHO WE SERVE ────────────────────────────────────────────── */}
        <section className="py-20 sm:py-28 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                We Welcome Dialogue With
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                Midey Foods serves as a trusted marketplace and digital trade infrastructure 
                supporting governments, financial institutions, exporters, manufacturers, 
                logistics providers, and regional trade organisations across Africa.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {whoWeServe.map((item) => (
                <div
                  key={item.title}
                  className="group bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-lg hover:border-[#028014]/20 transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#028014]/10 flex items-center justify-center mb-4 group-hover:bg-[#028014] transition-colors duration-300">
                    <item.icon size={24} className="text-[#028014] group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── 3. CONTACT FORM + INFO ─────────────────────────────────────── */}
        <section className="py-20 sm:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
              {/* ── FORM ── */}
              <div>
                <div className="mb-8">
                  <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Get In Touch</h2>
                  <p className="text-lg text-gray-600">
                    We'd love to hear from you. Send us your enquiry and our team will respond 
                    as soon as possible.
                  </p>
                </div>

                {submitted ? (
                  <div className="bg-[#028014]/5 border border-[#028014]/20 rounded-2xl p-8 text-center">
                    <div className="w-16 h-16 rounded-full bg-[#028014] flex items-center justify-center mx-auto mb-6">
                      <Check size={32} className="text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">Message Sent!</h3>
                    <p className="text-gray-600 mb-6">
                      Thank you for reaching out. Our team will respond within 24 business hours.
                    </p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="inline-flex items-center gap-2 px-6 py-3 bg-[#028014] text-white rounded-xl font-semibold hover:bg-[#016612] transition-colors"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">First Name *</label>
                        <input
                          type="text"
                          value={formData.firstName}
                          onChange={e => handleChange('firstName', e.target.value)}
                          className={`w-full px-4 py-3 text-sm border rounded-xl bg-white focus:outline-none focus:ring-2 transition-colors ${
                            errors.firstName ? 'border-red-300 focus:ring-red-200' : 'border-gray-200 focus:ring-[#028014]/20 focus:border-[#028014]'
                          }`}
                          placeholder="John"
                        />
                        {errors.firstName && <p className="text-xs text-red-500 mt-1.5">{errors.firstName}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Last Name *</label>
                        <input
                          type="text"
                          value={formData.lastName}
                          onChange={e => handleChange('lastName', e.target.value)}
                          className={`w-full px-4 py-3 text-sm border rounded-xl bg-white focus:outline-none focus:ring-2 transition-colors ${
                            errors.lastName ? 'border-red-300 focus:ring-red-200' : 'border-gray-200 focus:ring-[#028014]/20 focus:border-[#028014]'
                          }`}
                          placeholder="Doe"
                        />
                        {errors.lastName && <p className="text-xs text-red-500 mt-1.5">{errors.lastName}</p>}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Company Name</label>
                      <input
                        type="text"
                        value={formData.company}
                        onChange={e => handleChange('company', e.target.value)}
                        className="w-full px-4 py-3 text-sm border border-gray-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-[#028014]/20 focus:border-[#028014] transition-colors"
                        placeholder="Your Company Ltd."
                      />
                    </div>

                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Email Address *</label>
                        <input
                          type="email"
                          value={formData.email}
                          onChange={e => handleChange('email', e.target.value)}
                          className={`w-full px-4 py-3 text-sm border rounded-xl bg-white focus:outline-none focus:ring-2 transition-colors ${
                            errors.email ? 'border-red-300 focus:ring-red-200' : 'border-gray-200 focus:ring-[#028014]/20 focus:border-[#028014]'
                          }`}
                          placeholder="you@example.com"
                        />
                        {errors.email && <p className="text-xs text-red-500 mt-1.5">{errors.email}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone Number *</label>
                        <input
                          type="tel"
                          value={formData.phone}
                          onChange={e => handleChange('phone', e.target.value)}
                          className={`w-full px-4 py-3 text-sm border rounded-xl bg-white focus:outline-none focus:ring-2 transition-colors ${
                            errors.phone ? 'border-red-300 focus:ring-red-200' : 'border-gray-200 focus:ring-[#028014]/20 focus:border-[#028014]'
                          }`}
                          placeholder="+1 (555) 000-0000"
                        />
                        {errors.phone && <p className="text-xs text-red-500 mt-1.5">{errors.phone}</p>}
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Country *</label>
                        <select
                          value={formData.country}
                          onChange={e => handleChange('country', e.target.value)}
                          className={`w-full px-4 py-3 text-sm border rounded-xl bg-white focus:outline-none focus:ring-2 transition-colors ${
                            errors.country ? 'border-red-300 focus:ring-red-200' : 'border-gray-200 focus:ring-[#028014]/20 focus:border-[#028014]'
                          }`}
                        >
                          <option value="">Select a country</option>
                          {countries.map(c => <option key={c} value={c}>{c}</option>)}
                        </select>
                        {errors.country && <p className="text-xs text-red-500 mt-1.5">{errors.country}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Organisation Type</label>
                        <select
                          value={formData.orgType}
                          onChange={e => handleChange('orgType', e.target.value)}
                          className="w-full px-4 py-3 text-sm border border-gray-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-[#028014]/20 focus:border-[#028014] transition-colors"
                        >
                          <option value="">Select type</option>
                          {orgTypes.map(t => <option key={t} value={t}>{t}</option>)}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Subject *</label>
                      <input
                        type="text"
                        value={formData.subject}
                        onChange={e => handleChange('subject', e.target.value)}
                        className={`w-full px-4 py-3 text-sm border rounded-xl bg-white focus:outline-none focus:ring-2 transition-colors ${
                          errors.subject ? 'border-red-300 focus:ring-red-200' : 'border-gray-200 focus:ring-[#028014]/20 focus:border-[#028014]'
                        }`}
                        placeholder="How can we help you?"
                      />
                      {errors.subject && <p className="text-xs text-red-500 mt-1.5">{errors.subject}</p>}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Message *</label>
                      <textarea
                        value={formData.message}
                        onChange={e => handleChange('message', e.target.value)}
                        rows={5}
                        className={`w-full px-4 py-3 text-sm border rounded-xl bg-white focus:outline-none focus:ring-2 transition-colors resize-none ${
                          errors.message ? 'border-red-300 focus:ring-red-200' : 'border-gray-200 focus:ring-[#028014]/20 focus:border-[#028014]'
                        }`}
                        placeholder="Tell us more about your enquiry..."
                      />
                      {errors.message && <p className="text-xs text-red-500 mt-1.5">{errors.message}</p>}
                    </div>

                    <div className="flex items-start gap-3">
                      <input
                        type="checkbox"
                        id="privacy"
                        checked={agreedToPrivacy}
                        onChange={e => setAgreedToPrivacy(e.target.checked)}
                        className="mt-1 h-4 w-4 rounded border-gray-300 text-[#028014] focus:ring-[#028014]"
                      />
                      <label htmlFor="privacy" className="text-sm text-gray-600">
                        I agree to the{' '}
                        <Link href="#" className="text-[#028014] font-medium hover:underline">
                          Privacy Policy
                        </Link>
                        . *
                      </label>
                    </div>
                    {errors.privacy && <p className="text-xs text-red-500 -mt-3">{errors.privacy}</p>}

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full inline-flex items-center justify-center gap-2 bg-[#028014] text-white px-6 py-3.5 rounded-xl font-semibold text-sm hover:bg-[#016612] transition-colors disabled:opacity-60 disabled:cursor-not-allowed shadow-sm"
                    >
                      {loading ? (
                        <>
                          <Loader2 size={18} className="animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send size={18} />
                          Send Message
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>

              {/* ── INFO ── */}
              <div className="space-y-10">
                {/* Corporate Offices */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                    <Building2 size={20} className="text-[#028014]" />
                    Corporate Offices
                  </h3>
                  <div className="space-y-4">
                    {offices.map(office => (
                      <div key={office.name} className="bg-gray-50 rounded-xl p-5 border border-gray-100">
                        <h4 className="font-semibold text-gray-900 mb-1">{office.name}</h4>
                        <p className="text-sm text-gray-500 leading-relaxed">
                          {office.address}<br />
                          {office.city}, {office.country}
                        </p>
                        <a
                          href={office.map}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs text-[#028014] font-medium mt-2 hover:underline"
                        >
                          <MapPin size={12} />
                          View on Google Maps
                        </a>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Email Addresses */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                    <Mail size={20} className="text-[#028014]" />
                    Email Addresses
                  </h3>
                  <div className="space-y-2">
                    {emails.map(item => (
                      <a
                        key={item.label}
                        href={`mailto:${item.address}`}
                        className="flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 transition-colors group"
                      >
                        <span className="text-sm text-gray-600">{item.label}</span>
                        <span className="text-sm font-medium text-[#028014] group-hover:underline">
                          {item.address}
                          <ExternalLink size={12} className="inline ml-1" />
                        </span>
                      </a>
                    ))}
                  </div>
                </div>

                {/* Phone Numbers */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                    <Phone size={20} className="text-[#028014]" />
                    Phone Numbers
                  </h3>
                  <div className="space-y-2">
                    {phones.map(item => (
                      <a
                        key={item.label}
                        href={`tel:${item.number.replace(/\s/g, '')}`}
                        className="flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 transition-colors group"
                      >
                        <span className="text-sm text-gray-600">{item.label}</span>
                        <span className="text-sm font-medium text-gray-900">{item.number}</span>
                      </a>
                    ))}
                  </div>
                </div>

                {/* Social Links */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                    <Globe size={20} className="text-[#028014]" />
                    Website & Social Links
                  </h3>
                  <div className="space-y-2">
                    {socialLinks.map(item => (
                      <a
                        key={item.label}
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 transition-colors group"
                      >
                        <span className="text-sm text-gray-600">{item.label}</span>
                        <ExternalLink size={14} className="text-gray-400 group-hover:text-[#028014] transition-colors" />
                      </a>
                    ))}
                  </div>
                </div>

                {/* Business Hours */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                    <Clock size={20} className="text-[#028014]" />
                    Business Hours
                  </h3>
                  <div className="bg-gray-50 rounded-xl p-5 border border-gray-100">
                    <div className="flex items-start gap-3">
                      <Clock size={18} className="text-[#028014] mt-0.5 shrink-0" />
                      <div>
                        <p className="font-semibold text-gray-900">Monday – Friday</p>
                        <p className="text-sm text-gray-500 mt-1">9:00 AM – 5:00 PM (WAT)</p>
                        <p className="font-semibold text-gray-900 mt-3">Saturday</p>
                        <p className="text-sm text-gray-500 mt-1">10:00 AM – 3:00 PM (WAT)</p>
                        <p className="font-semibold text-gray-900 mt-3">Sunday</p>
                        <p className="text-sm text-gray-500 mt-1">Closed</p>
                        <p className="text-xs text-gray-400 mt-3">Average response within 24 business hours.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ─── 4. INTERACTIVE MAP ─────────────────────────────────────────── */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Our Locations</h2>
              <p className="text-lg text-gray-600">Find us in major trade hubs across Africa and North America.</p>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-lg border border-gray-200">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.91477031382!2d-74.11976210448229!3d40.69740344246676!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2s!4v1!4m1!1e1"
                width="100%"
                height="450"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Office Locations"
                className="w-full"
              />
            </div>
          </div>
        </section>

        {/* ─── 5. TRUST SECTION ───────────────────────────────────────────── */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                Why Partner With Us
              </h2>
              <p className="text-lg text-gray-600">
                Enterprise-grade infrastructure built for African trade.
              </p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
              {trustIndicators.map((item) => (
                <div key={item.text} className="text-center p-6">
                  <div className="w-12 h-12 rounded-full bg-[#028014]/10 flex items-center justify-center mx-auto mb-4">
                    <item.icon size={24} className="text-[#028014]" />
                  </div>
                  <p className="text-sm font-medium text-gray-900">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── 7. CALL TO ACTION ──────────────────────────────────────────── */}
        <section className="py-24 sm:py-32 bg-gradient-to-br from-[#028014] to-[#014a0c] relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('/images/hero.png')] bg-cover bg-center opacity-10" />
          <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-6">
              Let's Build Africa's Digital Trade Future Together
            </h2>
            <p className="text-lg sm:text-xl text-white/80 max-w-2xl mx-auto mb-10 leading-relaxed">
              Whether you're a buyer, supplier, government agency, financial institution, 
              or strategic partner, our team is ready to help you connect, grow, and trade with confidence.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="#"
                onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-[#028014] rounded-xl font-semibold hover:bg-gray-100 transition-colors shadow-lg"
              >
                Contact Sales
                <ArrowRight size={18} />
              </a>
              <a
                href="mailto:mideyfoods222@gmail.com"
                className="inline-flex items-center gap-2 px-8 py-4 border-2 border-white/30 text-white rounded-xl font-semibold hover:bg-white/10 transition-colors"
              >
                Become a Partner
                <ExternalLink size={18} />
              </a>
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