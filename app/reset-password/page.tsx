'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShieldCheck, 
  Lock, 
  Eye, 
  EyeOff, 
  Check, 
  AlertCircle, 
  Loader2, 
  ArrowRight,
  Shield,
  Sparkles,
  Award
} from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

const PasswordStrength = ({ password }: { password: string }) => {
  const checks = [
    { label: '8+ Characters', met: password.length >= 8 },
    { label: 'Unique Pattern', met: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(password) },
    { label: 'Special Security', met: /[^A-Za-z0-9]/.test(password) },
  ];

  const strength = checks.filter(c => c.met).length;
  const labels = ['UNSAFE', 'BASIC', 'GOOD', 'HIGH INTEGRITY'];
  const colors = ['bg-slate-200', 'bg-red-400', 'bg-orange-400', 'bg-brand-500'];

  return (
    <div className="space-y-3">
      <div className="flex justify-between items-center px-1">
        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Strength Score</span>
        <span className={`text-[10px] font-black uppercase tracking-widest ${strength === 3 ? 'text-brand-600' : 'text-slate-500'}`}>
          {labels[strength]}
        </span>
      </div>
      <div className="flex gap-1.5 h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
        {[1, 2, 3].map((i) => (
          <div 
            key={i} 
            className={`flex-1 transition-all duration-700 ${i <= strength ? colors[strength] : 'bg-slate-100'}`} 
          />
        ))}
      </div>
    </div>
  );
};

export default function ResetPasswordPage() {
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate reset call
    setTimeout(() => {
      setIsLoading(false);
      setIsSuccess(true);
      setTimeout(() => router.push('/login'), 3000);
    }, 2000);
  };

  return (
    <main className="min-h-screen bg-white flex items-center justify-center p-8 font-jakarta">
      <AnimatePresence mode="wait">
        {isSuccess ? (
          <motion.div
            key="success"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-center max-w-lg"
          >
            <div className="w-24 h-24 bg-brand-50 rounded-[2.5rem] flex items-center justify-center mx-auto mb-10 text-brand-600 border border-brand-100 shadow-2xl shadow-brand-500/20">
              <ShieldCheck className="w-12 h-12" />
            </div>
            <h2 className="text-4xl font-black text-slate-900 mb-4 tracking-tight">Security Updated</h2>
            <p className="text-slate-500 mb-10 leading-relaxed text-lg">
              Your password has been updated successfully. CertiGuard AI core has re-synced your identity.
            </p>
            <div className="w-full bg-slate-50 h-2 rounded-full overflow-hidden mb-6">
              <motion.div initial={{ width: 0 }} animate={{ width: '100%' }} transition={{ duration: 3 }} className="h-full bg-brand-500" />
            </div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Redirecting to Login...</p>
          </motion.div>
        ) : (
          <motion.div
            key="form"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="w-full max-w-lg"
          >
            <div className="mb-12 text-center">
               <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-8">
                 <Shield className="w-8 h-8 text-slate-400" />
               </div>
               <h1 className="text-4xl font-extrabold text-slate-900 mb-3 tracking-tight">Set New Identity</h1>
               <p className="text-slate-500">Provide a high-integrity password to secure your account.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="space-y-4">
                <div className="space-y-2 group">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">New Password</label>
                  <div className="relative">
                    <Lock className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-brand-500 transition-colors" />
                    <input 
                      required
                      type={showPassword ? 'text' : 'password'}
                      placeholder="••••••••"
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                      className="w-full pl-16 pr-14 py-5 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 transition-all font-medium text-slate-900 group-hover:bg-white shadow-sm" 
                    />
                    <button 
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-400 hover:text-brand-600 transition-colors"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                  <PasswordStrength password={password} />
                </div>

                <div className="space-y-2 group">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Confirm Identity</label>
                  <div className="relative">
                    <Lock className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-brand-500 transition-colors" />
                    <input 
                      required
                      type="password"
                      placeholder="••••••••"
                      value={confirmPassword}
                      onChange={e => setConfirmPassword(e.target.value)}
                      className="w-full pl-16 pr-14 py-5 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 transition-all font-medium text-slate-900 group-hover:bg-white shadow-sm" 
                    />
                    {confirmPassword && password === confirmPassword && (
                      <div className="absolute right-6 top-1/2 -translate-y-1/2 text-brand-600">
                        <Check className="w-5 h-5" />
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {password && password.length >= 8 && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-5 bg-brand-50 border border-brand-100 rounded-3xl flex items-start gap-4"
                >
                  <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shrink-0 shadow-sm text-brand-600">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-[11px] font-black text-brand-700 uppercase tracking-widest mb-1">AI Recommendation</h4>
                    <p className="text-xs text-brand-800 leading-relaxed font-medium">
                      Your password meets the Gold Standard of security protocols. It is highly resistant to unauthorized entry.
                    </p>
                  </div>
                </motion.div>
              )}

              <button
                disabled={isLoading || !password || password !== confirmPassword}
                type="submit"
                className="w-full py-5 bg-brand-600 text-white font-black rounded-2xl hover:bg-brand-700 hover:shadow-2xl hover:shadow-brand-500/30 transition-all flex items-center justify-center gap-3 active:scale-[0.98] disabled:opacity-50"
              >
                {isLoading ? <Loader2 className="w-6 h-6 animate-spin" /> : (
                  <>
                    Finalize Identity
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
