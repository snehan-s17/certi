'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Image from 'next/image';
import { 
  Shield, 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  Github, 
  ArrowLeft,
  Loader2,
  ChevronRight,
  Sparkles,
  Fingerprint,
  Zap
} from 'lucide-react';
import Link from 'next/link';
import { useAuth } from '@/lib/AuthContext';

export default function LoginPage() {
  const { login, isLoading: isAuthLoading } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [internalLoading, setInternalLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const isLoading = internalLoading || isAuthLoading;

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setInternalLoading(true);
    try {
      await login(email, password);
    } catch (error) {
      console.error(error);
    } finally {
      setInternalLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-white flex overflow-hidden font-jakarta">
      {/* Left Side: Animated Illustration (Hidden on Mobile) */}
      <div className="hidden lg:flex lg:w-3/5 bg-slate-900 relative items-center justify-center overflow-hidden">
        {/* Background Visuals */}
        <div className="absolute inset-0 opacity-20 mask-gradient" style={{ backgroundImage: 'radial-gradient(#8b5cf6 0.5px, transparent 0.5px)', backgroundSize: '20px 20px' }} />
        
        <div className="absolute top-0 left-0 w-full h-full">
          <motion.div 
            animate={{ 
              scale: [1, 1.2, 1],
              opacity: [0.1, 0.2, 0.1],
              rotate: [0, 90, 0]
            }}
            transition={{ duration: 15, repeat: Infinity }}
            className="absolute -top-[20%] -left-[10%] w-[60%] h-[60%] bg-brand-500 blur-[120px] rounded-full"
          />
          <motion.div 
            animate={{ 
              scale: [1.2, 1, 1.2],
              opacity: [0.1, 0.15, 0.1],
              rotate: [90, 0, 90]
            }}
            transition={{ duration: 18, repeat: Infinity }}
            className="absolute -bottom-[20%] -right-[10%] w-[50%] h-[50%] bg-purple-500 blur-[100px] rounded-full"
          />
        </div>

        <div className="relative z-10 text-center max-w-xl px-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="w-32 h-32 bg-white/10 backdrop-blur-2xl rounded-[2.5rem] border border-white/20 flex items-center justify-center mb-12 mx-auto relative group"
          >
            <Shield className="w-16 h-16 text-brand-400 group-hover:scale-110 transition-transform duration-500" />
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-4 border-2 border-dashed border-brand-400/30 rounded-full"
            />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl font-black text-white leading-tight mb-8"
          >
            The Gold Standard in <br />
            <span className="text-brand-400">Credential Integrity</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid grid-cols-2 gap-4"
          >
            {[
              { icon: Fingerprint, text: 'Biometric Check' },
              { icon: Zap, text: 'Instant Analysis' },
              { icon: Shield, text: 'Deep Forensic' },
              { icon: Sparkles, text: 'AI Reasoning' },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 bg-white/5 backdrop-blur-lg border border-white/10 p-4 rounded-2xl">
                 <item.icon className="w-5 h-5 text-brand-400" />
                 <span className="text-xs font-bold text-white uppercase tracking-widest">{item.text}</span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Floating elements */}
        <motion.div 
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 6, repeat: Infinity }}
          className="absolute top-1/4 right-[15%] glass-dark p-6 rounded-3xl border-white/10 hidden xl:block"
        >
          <div className="flex items-center gap-3 mb-4">
             <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
             <span className="text-[10px] font-black text-white uppercase">System Active</span>
          </div>
          <div className="w-32 h-1 bg-white/10 rounded-full overflow-hidden">
             <motion.div animate={{ width: '70%' }} className="h-full bg-brand-400" />
          </div>
        </motion.div>
      </div>

      {/* Right Side: Login Form */}
      <div className="w-full lg:w-2/5 flex flex-col px-8 md:px-16 py-12 relative overflow-y-auto">
        <Link 
          href="/" 
          prefetch={false}
          className="inline-flex items-center gap-2 text-slate-500 hover:text-brand-600 font-bold transition-all mb-12 self-start group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Site
        </Link>

        <div className="flex-grow flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-10">
              <h2 className="text-4xl font-extrabold text-slate-900 leading-tight mb-3">Welcome Back</h2>
              <p className="text-slate-500">Sign in to your CertiGuard AI dashboard.</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Work Email</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none text-slate-400 group-focus-within:text-brand-600 transition-colors">
                    <Mail className="w-5 h-5" />
                  </div>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full pl-14 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all font-medium text-slate-900 group-hover:bg-white"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center px-1">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Password</label>
                  <Link href="/forgot-password" prefetch={false} className="text-xs font-bold text-brand-600 hover:underline">Forgot password?</Link>
                </div>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none text-slate-400 group-focus-within:text-brand-600 transition-colors">
                    <Lock className="w-5 h-5" />
                  </div>
                  <input
                    required
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-14 pr-14 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all font-medium text-slate-900 group-hover:bg-white"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-5 flex items-center text-slate-400 hover:text-slate-600 transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-2 px-1">
                <input
                  id="remember"
                  type="checkbox"
                  className="w-4 h-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500 accent-brand-600"
                />
                <label htmlFor="remember" className="text-xs font-bold text-slate-500 cursor-pointer select-none">Remember me for 30 days</label>
              </div>

              <button
                disabled={isLoading}
                type="submit"
                className="w-full py-5 bg-brand-600 text-white font-bold rounded-2xl hover:bg-brand-700 hover:shadow-2xl hover:shadow-brand-500/30 transition-all flex items-center justify-center gap-3 active:scale-[0.98] disabled:opacity-70 disabled:pointer-events-none"
              >
                {isLoading ? (
                  <Loader2 className="w-6 h-6 animate-spin" />
                ) : (
                  <>
                    Sign In
                    <ChevronRight className="w-5 h-5" />
                  </>
                )}
              </button>
            </form>

            <div className="relative my-10">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-100"></div>
              </div>
              <div className="relative flex justify-center text-xs uppercase tracking-widest font-black text-slate-400">
                <span className="bg-white px-4">Or continue with</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button className="flex items-center justify-center gap-3 px-6 py-4 border border-slate-100 rounded-2xl hover:bg-slate-50 transition-all font-bold text-slate-700 active:scale-[0.98]">
                <div className="relative w-5 h-5">
                  <Image 
                    src="https://www.gstatic.com/images/branding/product/1x/gsa_512dp.png"
                    alt="Google"
                    fill
                    className="object-contain"
                    unoptimized
                    referrerPolicy="no-referrer"
                  />
                </div>
                Google
              </button>
              <button className="flex items-center justify-center gap-3 px-6 py-4 border border-slate-100 rounded-2xl hover:bg-slate-50 transition-all font-bold text-slate-700 active:scale-[0.98]">
                <Github className="w-5 h-5" />
                GitHub
              </button>
            </div>
          </motion.div>
        </div>

        <div className="mt-12 text-center">
          <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">
            Don&apos;t have an account? <Link href="/register" prefetch={false} className="text-brand-600 hover:underline font-extrabold">Create Account</Link>
          </p>
        </div>
      </div>
    </main>
  );
}
