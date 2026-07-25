'use client';

import { useState } from 'react';
import Link from 'next/link';
import { 
  Globe, Lightbulb, TrendingUp, Users, Shield, Target,
  Search, ArrowRight, MapPin, Briefcase, Clock, CheckCircle,
  HeartHandshake, BookOpen, Sparkles, Star
} from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

// ─── DATA ───────────────────────────────────────────────────────────────────

const values = [
  { icon: Shield, title: 'Integrity', desc: 'We uphold the highest standards of honesty and transparency in every interaction.' },
  { icon: Target, title: 'Transparency', desc: 'Clear, open communication with our team, suppliers, and partners.' },
  { icon: Lightbulb, title: 'Innovation', desc: 'We build technology that solves real-world trade challenges.' },
  { icon: Star, title: 'Customer Success', desc: 'Our customers\' success is the measure of our own.' },
  { icon: HeartHandshake, title: 'Collaboration', desc: 'Great things happen when diverse minds work together.' },
  { icon: TrendingUp, title: 'Excellence', desc: 'We strive for the highest quality in everything we do.' }
];

const benefits = [
  { icon: Briefcase, label: 'Competitive Salary' },
  { icon: Globe, label: 'Flexible Work' },
  { icon: Shield, label: 'Health Insurance' },
  { icon: BookOpen, label: 'Learning Budget' },
  { icon: Star, label: 'Certifications' },
  { icon: Clock, label: 'Annual Leave' },
  { icon: HeartHandshake, label: 'Wellness Initiatives' },
  { icon: Globe, label: 'Remote-Friendly' },
  { icon: Users, label: 'Team Retreats' },
  { icon: TrendingUp, label: 'Career Progression' }
];

const jobs = [
  {
    title: 'Senior Full Stack Developer',
    department: 'Engineering',
    location: 'Remote',
    type: 'Full-Time',
    description: 'Build and maintain the platform powering African cross-border trade.'
  },
  {
    title: 'Product Manager',
    department: 'Product',
    location: 'Lagos',
    type: 'Full-Time',
    description: 'Drive product strategy for Africa\'s leading trade infrastructure.'
  },
  {
    title: 'Supply Chain Operations Specialist',
    department: 'Operations',
    location: 'Abuja',
    type: 'Full-Time',
    description: 'Coordinate logistics and quality assurance for export shipments.'
  },
  {
    title: 'Export Compliance Officer',
    department: 'Compliance',
    location: 'London',
    type: 'Full-Time',
    description: 'Ensure regulatory compliance across international trade operations.'
  },
  {
    title: 'Customer Success Manager',
    department: 'Success',
    location: 'Remote',
    type: 'Full-Time',
    description: 'Help buyers and suppliers succeed on the Midey Foods platform.'
  }
];

const whyUs = [
  { icon: Globe, title: 'Global Impact', desc: 'Help African businesses compete and succeed in international markets.' },
  { icon: Lightbulb, title: 'Innovation', desc: 'Build cutting-edge technology powering cross-border commerce.' },
  { icon: TrendingUp, title: 'Professional Growth', desc: 'Continuous learning, mentorship, and career development opportunities.' },
  { icon: Users, title: 'Collaborative Culture', desc: 'Work alongside passionate experts transforming African trade.' }
];

const processSteps = [
  { step: '1', title: 'Application Submission' },
  { step: '2', title: 'Initial Screening' },
  { step: '3', title: 'Technical Assessment' },
  { step: '4', title: 'Interview' },
  { step: '5', title: 'Offer' },
  { step: '6', title: 'Onboarding' }
];

// ─── COMPONENT ──────────────────────────────────────────────────────────────

export default function CareersPage() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredJobs = jobs.filter(job =>
    job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    job.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
    job.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      <Header />
      <main className="min-h-screen bg-white">
        {/* ─── HERO ────────────────────────────────────────────────────────── */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[#028014] via-[#026b11] to-[#014a0c] min-h-[60vh] flex items-center -mt-12">
          <div className="absolute inset-0 bg-[url('/images/hero.png')] bg-cover bg-center opacity-15" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-black/20 to-transparent" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 sm:py-28 w-full">
            <div className="max-w-2xl animate-fade-in">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm text-white text-xs font-semibold tracking-wide uppercase mb-6">
                Careers
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white leading-tight mb-4">
                Build the Future of{' '}
                <span className="text-[#F44235]">African Trade</span>
              </h1>
              <p className="text-lg sm:text-xl text-white/80 leading-relaxed max-w-xl">
                Join a mission-driven team transforming how African products reach global markets 
                through technology, transparency, and trusted trade infrastructure.
              </p>
              <div className="flex gap-4 mt-10">
                <a
                  href="#positions"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-[#F44235] text-white rounded-xl font-semibold hover:bg-[#E53935] transition-colors shadow-lg"
                >
                  View Open Positions
                  <ArrowRight size={18} />
                </a>
                <a
                  href="#culture"
                  className="inline-flex items-center gap-2 px-8 py-4 border-2 border-white/30 text-white rounded-xl font-semibold hover:bg-white/10 transition-colors"
                >
                  Our Culture
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ─── WHY WORK WITH US ────────────────────────────────────────────── */}
        <section id="culture" className="py-20 sm:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                More Than a Job—A Mission
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                At Midey Foods, you'll work with passionate professionals solving real-world 
                challenges in international trade, logistics, digital commerce, and supply chain innovation.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {whyUs.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="group bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-lg hover:border-[#028014]/20 transition-all duration-300 hover:-translate-y-1">
                    <div className="w-12 h-12 rounded-xl bg-[#028014]/10 flex items-center justify-center mb-4 group-hover:bg-[#028014] transition-colors duration-300">
                      <Icon size={24} className="text-[#028014] group-hover:text-white transition-colors duration-300" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h3>
                    <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ─── VALUES ──────────────────────────────────────────────────────── */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Our Values</h2>
              <p className="text-lg text-gray-600">The principles that guide everything we do.</p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
              {values.map((v) => {
                const Icon = v.icon;
                return (
                  <div key={v.title} className="text-center p-6">
                    <div className="w-12 h-12 rounded-full bg-[#028014]/10 flex items-center justify-center mx-auto mb-3">
                      <Icon size={22} className="text-[#028014]" />
                    </div>
                    <h4 className="text-sm font-bold text-gray-900 mb-1">{v.title}</h4>
                    <p className="text-xs text-gray-500">{v.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ─── BENEFITS ────────────────────────────────────────────────────── */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Benefits & Perks</h2>
              <p className="text-lg text-gray-600">We invest in our team's growth, wellbeing, and success.</p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
              {benefits.map((b) => {
                const Icon = b.icon;
                return (
                  <div key={b.label} className="bg-white rounded-xl p-5 border border-gray-100 text-center hover:shadow-md transition-shadow">
                    <Icon size={22} className="text-[#028014] mx-auto mb-2" />
                    <p className="text-xs font-medium text-gray-700">{b.label}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ─── OPEN POSITIONS ──────────────────────────────────────────────── */}
        <section id="positions" className="py-20 bg-gray-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Open Positions</h2>
              <p className="text-lg text-gray-600">Join us in building Africa's leading trade infrastructure.</p>
            </div>

            <div className="relative mb-8">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search by role, department, or location..."
                className="w-full pl-11 pr-4 py-3.5 text-sm border border-gray-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-[#028014]/20 focus:border-[#028014] transition-colors"
              />
            </div>

            <div className="space-y-4">
              {filteredJobs.length > 0 ? (
                filteredJobs.map((job, i) => (
                  <div key={i} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-lg transition-all group">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                      <div className="flex-1">
                        <h3 className="text-lg font-bold text-gray-900 mb-1">{job.title}</h3>
                        <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500">
                          <span className="flex items-center gap-1"><Briefcase size={14} /> {job.department}</span>
                          <span className="flex items-center gap-1"><MapPin size={14} /> {job.location}</span>
                          <span className="flex items-center gap-1"><Clock size={14} /> {job.type}</span>
                        </div>
                        <p className="text-sm text-gray-500 mt-2">{job.description}</p>
                      </div>
                      <button className="inline-flex items-center gap-2 px-6 py-3 bg-[#028014] text-white rounded-xl font-semibold text-sm hover:bg-[#016612] transition-colors whitespace-nowrap">
                        Apply Now
                        <ArrowRight size={16} />
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-12">
                  <p className="text-gray-500">No positions match your search. Try different keywords.</p>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* ─── RECRUITMENT PROCESS ─────────────────────────────────────────── */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Our Recruitment Process</h2>
              <p className="text-lg text-gray-600">A transparent journey from application to onboarding.</p>
            </div>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-0 overflow-x-auto pb-4">
              {processSteps.map((step, i) => (
                <div key={step.step} className="flex items-center gap-4 sm:gap-0">
                  <div className="flex items-center gap-4 bg-white rounded-xl border border-gray-100 shadow-sm px-5 py-4 min-w-[180px]">
                    <div className="w-10 h-10 rounded-full bg-[#028014] flex items-center justify-center text-white font-bold text-sm shrink-0">
                      {step.step}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">{step.title}</p>
                    </div>
                  </div>
                  {i < processSteps.length - 1 && (
                    <div className="hidden sm:block w-8 h-0.5 bg-[#028014]/30 mx-2" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── DIVERSITY ───────────────────────────────────────────────────── */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Building an Inclusive Workplace</h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              We believe diverse perspectives drive innovation. Midey Foods welcomes talented individuals 
              from all backgrounds and is committed to creating an inclusive environment where everyone can thrive.
            </p>
          </div>
        </section>

        {/* ─── CTA ────────────────────────────────────────────────────────── */}
        <section className="py-24 sm:py-32 bg-gradient-to-br from-[#028014] to-[#014a0c] relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('/images/hero.png')] bg-cover bg-center opacity-10" />
          <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-6">
              Ready to Shape the Future of African Commerce?
            </h2>
            <p className="text-lg sm:text-xl text-white/80 max-w-2xl mx-auto mb-10">
              Explore career opportunities and become part of the team building Africa's leading 
              trade infrastructure platform.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="#positions"
                className="inline-flex items-center gap-2 px-8 py-4 bg-[#F44235] text-white rounded-xl font-semibold hover:bg-[#E53935] transition-colors shadow-lg"
              >
                View Open Roles
                <ArrowRight size={18} />
              </a>
              <a
                href="mailto:mideyfoods222@gmail.com"
                className="inline-flex items-center gap-2 px-8 py-4 border-2 border-white/30 text-white rounded-xl font-semibold hover:bg-white/10 transition-colors"
              >
                Submit Your CV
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
        .animate-fade-in { animation: fade-in 0.8s ease-out forwards; }
      `}</style>
    </>
  );
}