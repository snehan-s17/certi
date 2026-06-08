'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, Loader2, ArrowLeft, RefreshCw, Smartphone, Zap } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function VerifyOtpPage() {
  const router = useRouter();
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [isLoading, setIsLoading] = useState(false);
  const [timer, setTimer] = useState(59);
  const [isVerifying, setIsVerifying] = useState(false);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleChange = (index: number, value: string) => {
    if (value.length > 1) return; // Only one digit
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto focus next
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    setIsVerifying(true);
    // Simulate AI scan and verification
    setTimeout(() => {
      setIsVerifying(false);
      router.push('/reset-password');
    }, 2500);
  };

  return (
    <main className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-8 font-jakarta">
      <div className="w-full max-w-lg relative">
        {/* Scanning Effect Animation */}
        <AnimatePresence>
          {isVerifying && (
            <motion.div 
              initial={{ height: 0 }}
              animate={{ height: '100%' }}
              exit={{ height: 0 }}
              className="absolute inset-x-0 top-0 bg-brand-500/10 z-20 border-b-2 border-brand-500 pointer-events-none"
              style={{ boxShadow: '0 0 50px rgba(0,225,171,0.3)' }}
            />
          )}
        </AnimatePresence>

        <Link 
          href="/forgot-password" 
          className="inline-flex items-center gap-2 text-slate-500 hover:text-brand-600 font-bold transition-all mb-8 group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1" />
          Edit Email
        </Link>

        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white border border-slate-100 p-10 md:p-14 rounded-[3rem] shadow-2xl shadow-brand-500/5 relative overflow-hidden"
        >
          <div className="w-20 h-20 bg-brand-600 rounded-3xl flex items-center justify-center mb-10 text-white shadow-xl shadow-brand-500/30">
            <Smartphone className="w-10 h-10" />
          </div>

          <h1 className="text-4xl font-extrabold text-slate-900 mb-4">Neural Verify</h1>
          <p className="text-slate-500 mb-12">
            A 6-digit code was sent to your secure device. Enter it below to authorize reset.
          </p>

          <form onSubmit={handleVerify} className="space-y-10">
            <div className="flex justify-between gap-3">
              {otp.map((digit, i) => (
                <input
                  key={i}
                  required
                  ref={(el) => { inputRefs.current[i] = el; }}
                  type="text"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleChange(i, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(i, e)}
                  className="w-12 h-16 md:w-16 md:h-20 text-center text-3xl font-black bg-slate-50 border-2 border-slate-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 focus:bg-white transition-all text-brand-600"
                />
              ))}
            </div>

            <button
              disabled={isVerifying || otp.some(d => !d)}
              type="submit"
              className="w-full py-5 bg-slate-900 text-white font-black rounded-2xl hover:bg-slate-800 hover:shadow-2xl transition-all flex items-center justify-center gap-3 active:scale-[0.98] disabled:opacity-50"
            >
              {isVerifying ? (
                <>
                  <RefreshCw className="w-6 h-6 animate-spin" />
                  Analyzing Identity...
                </>
              ) : (
                <>
                  Verify & Proceed
                  <Zap className="w-5 h-5 fill-brand-400 text-brand-400" />
                </>
              )}
            </button>
          </form>

          <div className="mt-12 text-center flex flex-col items-center gap-4">
             <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest">
               Expires in <span className="text-brand-600 font-black tabular-nums">{`00:${timer.toString().padStart(2, '0')}`}</span>
             </div>
             
             <button 
              disabled={timer > 0}
              className="text-xs font-black text-brand-600 hover:underline uppercase tracking-widest disabled:opacity-30 disabled:no-underline"
             >
               Resend Secure Code
             </button>
          </div>
        </motion.div>

        {/* Dynamic Background Particles */}
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand-500/5 blur-3xl rounded-full" />
        <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-purple-500/5 blur-3xl rounded-full" />
      </div>
    </main>
  );
}
