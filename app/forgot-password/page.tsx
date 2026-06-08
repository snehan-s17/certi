'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, ArrowLeft, Loader2, Send, Rocket, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function ForgotPasswordPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate OTP sending
    setTimeout(() => {
      setIsLoading(false);
      router.push('/verify-otp');
    }, 2000);
  };

  return (
    <main className="min-h-screen bg-white flex flex-col items-center justify-center p-8 font-jakarta overflow-hidden">
      {/* Decorative Aura */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <motion.div 
          animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute -top-1/4 -left-1/4 w-full h-full bg-brand-500 blur-[150px] rounded-full"
        />
        <motion.div 
          animate={{ scale: [1.2, 1, 1.2], opacity: [0.1, 0.15, 0.1] }}
          transition={{ duration: 12, repeat: Infinity }}
          className="absolute -bottom-1/4 -right-1/4 w-full h-full bg-purple-500 blur-[150px] rounded-full"
        />
      </div>

      <div className="w-full max-w-lg relative z-10">
        <Link 
          href="/login" 
          className="inline-flex items-center gap-2 text-slate-500 hover:text-brand-600 font-bold transition-all mb-12 self-start group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Login
        </Link>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="bg-white/80 backdrop-blur-2xl border border-white p-10 md:p-14 rounded-[3rem] shadow-2xl shadow-brand-500/10"
        >
          <div className="w-20 h-20 bg-brand-50 rounded-3xl flex items-center justify-center mb-10 text-brand-600 border border-brand-100 shadow-inner">
            <Rocket className="w-10 h-10" />
          </div>

          <h1 className="text-4xl font-extrabold text-slate-900 mb-4">Reset Password</h1>
          <p className="text-slate-500 mb-10 leading-relaxed">
            Enter your registered email address and we&apos;ll send you a high-integrity verification code.
          </p>

          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Email Identity</label>
              <div className="relative group">
                <Mail className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-brand-500 transition-colors" />
                <input 
                  required
                  type="email"
                  placeholder="name@company.com"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="w-full pl-16 pr-6 py-5 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 transition-all font-medium text-slate-900 group-hover:bg-white" 
                />
              </div>
            </div>

            <button
              disabled={isLoading || !email}
              type="submit"
              className="w-full py-5 bg-brand-600 text-white font-black rounded-2xl hover:bg-brand-700 hover:shadow-2xl hover:shadow-brand-500/30 transition-all flex items-center justify-center gap-3 active:scale-[0.98] disabled:opacity-70 group"
            >
              {isLoading ? <Loader2 className="w-6 h-6 animate-spin" /> : (
                <>
                  Send Verification Code
                  <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          <div className="mt-12 flex items-center gap-3 p-5 bg-brand-50/50 border border-brand-100/50 rounded-2xl">
            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-brand-500 shadow-sm">
              <Sparkles className="w-5 h-5 animate-pulse" />
            </div>
            <p className="text-[11px] font-bold text-brand-800 leading-tight">
              AI SECURITY CHECK:<br />
              Ensure you have access to this email for instant recovery.
            </p>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
