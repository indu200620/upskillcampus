'use client';

import { useState } from 'react';
import { Zap, ArrowRight, Smartphone } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const [phone, setPhone] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');
  const router = useRouter();

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.length === 10) setOtpSent(true);
  };

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate successful login
    if (otp.length === 4) {
      router.push('/home');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center">
          <span className="text-4xl font-extrabold text-gray-900 tracking-tight flex items-center gap-2">
            <Zap className="w-8 h-8 fill-red-500 text-red-500" />
            FoodRush
          </span>
        </div>
        <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
          {otpSent ? 'Verify your number' : 'Log in or sign up'}
        </h2>
        <p className="mt-2 text-center text-sm text-gray-600">
          Join the zero-commission food revolution
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10 border border-gray-100">
          {!otpSent ? (
            <form onSubmit={handleSendOtp} className="space-y-6">
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700">
                  Phone Number
                </label>
                <div className="mt-1 relative rounded-md shadow-sm">
                  <div className="absolute inset-y-0 left-0 flex items-center pl-3">
                    <span className="text-gray-500 sm:text-sm font-bold">+91</span>
                  </div>
                  <input
                    type="tel"
                    id="phone"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                    className="focus:ring-red-500 focus:border-red-500 block w-full pl-12 pr-12 sm:text-sm border-gray-300 rounded-lg py-3 bg-gray-50"
                    placeholder="Enter your mobile number"
                  />
                  <div className="absolute inset-y-0 right-0 flex items-center pr-3">
                    <Smartphone className="h-5 w-5 text-gray-400" />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={phone.length !== 10}
                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-bold text-white bg-black hover:bg-gray-800 disabled:bg-gray-300 transition-colors gap-2 items-center"
              >
                Send OTP <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerify} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 text-center mb-4">
                  Enter the 4-digit code sent to +91 {phone}
                </label>
                <div className="flex justify-center gap-4">
                  <input
                    type="text"
                    maxLength={4}
                    value={otp}
                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                    className="w-40 text-center text-3xl tracking-[1em] focus:ring-red-500 focus:border-red-500 block border-gray-300 rounded-lg py-3 bg-gray-50 font-mono"
                    placeholder="••••"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={otp.length !== 4}
                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-bold text-white bg-red-500 hover:bg-red-600 disabled:bg-red-300 transition-colors"
              >
                Verify & Continue
              </button>
              
              <div className="text-center">
                <button type="button" onClick={() => setOtpSent(false)} className="text-sm font-medium text-red-600 hover:text-red-500">
                  Change Number
                </button>
              </div>
            </form>
          )}

          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">By continuing, you agree to our</span>
              </div>
            </div>
            <div className="mt-2 text-center text-xs text-gray-500 space-x-2">
              <Link href="/terms" className="hover:text-gray-900 underline">Terms of Service</Link>
              <span>&</span>
              <Link href="/privacy" className="hover:text-gray-900 underline">Privacy Policy</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
