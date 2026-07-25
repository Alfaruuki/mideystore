'use client';

import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { CheckCircle, XCircle, Loader2 } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Suspense } from 'react';

function VerifyContent() {
  const searchParams = useSearchParams();
  const success = searchParams.get('success');
  const error = searchParams.get('error');

  return (
    <div className="min-h-screen bg-gray-50 -mt-[4.5rem] flex items-center justify-center">
      <div className="max-w-md mx-auto px-4 text-center">
        {success === 'true' && (
          <div className="bg-white rounded-2xl shadow-sm border p-10">
            <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
              <CheckCircle size={36} className="text-[#028014]" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Email Verified!</h1>
            <p className="text-gray-500 mb-6">Your email has been successfully verified. You can now log in to your account.</p>
            <Link
              href="/login"
              className="inline-flex items-center gap-2 bg-[#028014] text-white px-8 py-3.5 rounded-xl font-semibold hover:bg-[#016612] transition-colors"
            >
              Go to Login
            </Link>
          </div>
        )}

        {error && (
          <div className="bg-white rounded-2xl shadow-sm border p-10">
            <div className="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-6">
              <XCircle size={36} className="text-red-500" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Verification Failed</h1>
            <p className="text-gray-500 mb-6">
              {error === 'expired-token' && 'This verification link has expired. Please sign up again to receive a new link.'}
              {error === 'invalid-token' && 'This verification link is invalid. Please check the link or sign up again.'}
              {error === 'missing-token' && 'No verification token provided. Please check the link in your email.'}
              {error === 'server-error' && 'An unexpected error occurred. Please try again later.'}
            </p>
            <Link
              href="/signup"
              className="inline-flex items-center gap-2 bg-[#028014] text-white px-8 py-3.5 rounded-xl font-semibold hover:bg-[#016612] transition-colors"
            >
              Sign Up Again
            </Link>
          </div>
        )}

        {!success && !error && (
          <div className="bg-white rounded-2xl shadow-sm border p-10">
            <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-6">
              <Loader2 size={36} className="text-gray-400 animate-spin" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Verifying...</h1>
            <p className="text-gray-500">Please wait while we verify your email address.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default function VerifyPage() {
  return (
    <>
      <Header />
      <Suspense fallback={
        <div className="min-h-screen bg-gray-50 -mt-[4.5rem] flex items-center justify-center">
          <Loader2 size={32} className="animate-spin text-gray-400" />
        </div>
      }>
        <VerifyContent />
      </Suspense>
      <Footer />
    </>
  );
}