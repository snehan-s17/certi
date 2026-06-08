'use client';

import React from 'react';
import { motion } from 'motion/react';
import { ChevronRight, Play, ShieldCheck, Zap, Activity, Award, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { useAuth } from '@/lib/AuthContext';
import { useRouter } from 'next/navigation';

export default function Hero() {
  const { user, requireAuth, isLoading } = useAuth();
  const router = useRouter();

  const handleGetStarted = () => {
    requireAuth(() => {
      router.push('/verify');
    });
  };

  return (
    <section id="home" className="relative min-h-screen pt-32 pb-20 flex flex-col items-center justify-center overflow-hidden bg-gradient-premium">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
        <motion.div
          animate={{
            rotate: [0, 360],
            scale: [1, 1.2, 1],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-purple-200/20 blur-[100px] rounded-full"
        />
        <motion.div
          animate={{
            rotate: [360, 0],
            scale: [1, 1.3, 1],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
          className="absolute -bottom-[10%] -right-[10%] w-[50%] h-[50%] bg-brand-200/20 blur-[120px] rounded-full"
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-brand-100/50 border border-brand-200 text-brand-700 rounded-full text-xs font-bold uppercase tracking-widest mb-8"
          >
            <ShieldCheck className="w-4 h-4" />
            Next Gen Security
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-jakarta text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 leading-[1.1] mb-8"
          >
            AI-Powered Universal <br />
            <span className="text-gradient">Certificate Forgery</span> Detection
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl text-slate-600 max-w-2xl mb-12 leading-relaxed"
          >
            Advanced OCR, Computer Vision, and Machine Learning system architected for
            intelligent real-time certificate verification and risk assessment.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center gap-4"
          >
            <button
              onClick={handleGetStarted}
              disabled={isLoading}
              className="group px-8 py-4 bg-brand-600 text-white font-bold rounded-2xl hover:bg-brand-700 hover:shadow-2xl hover:shadow-brand-500/40 transition-all flex items-center gap-2 text-lg active:scale-95 disabled:opacity-70"
            >
              {isLoading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  Get Started
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
            <Link
              href="/how-to-use"
              prefetch={false}
              className="px-8 py-4 bg-white text-brand-600 font-bold rounded-2xl border border-brand-200 hover:bg-brand-50 transition-all flex items-center gap-2 text-lg active:scale-95 shadow-sm"
            >
              <Play className="w-5 h-5 fill-brand-600 text-brand-600" />
              Watch Demo
            </Link>
          </motion.div>
        </div>

        {/* Floating Certificates Visualizer */}
        <div className="relative mt-24 h-[400px] w-full flex justify-center items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="relative z-20 w-[300px] md:w-[450px] aspect-[4/3] glass rounded-3xl p-8 flex flex-col justify-between shadow-2xl shadow-slate-200 border-white/50 animate-float"
          >
            <div className="flex justify-between items-start">
              <div className="w-12 h-12 bg-brand-100 rounded-xl flex items-center justify-center">
                <Award className="w-8 h-8 text-brand-600" />
              </div>
              <div className="px-3 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full flex items-center gap-1">
                <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse-slow" />
                VERIFIED
              </div>
            </div>
            <div className="space-y-4">
              <div className="h-6 w-3/4 bg-slate-100 rounded-lg animate-pulse" />
              <div className="h-4 w-1/2 bg-slate-50 rounded-lg animate-pulse" />
              <div className="pt-4 flex gap-4">
                <div className="h-2 flex-1 bg-slate-100 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '98%' }}
                    transition={{ duration: 1.5, delay: 1 }}
                    className="h-full bg-brand-500"
                  />
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 pt-4">
              <div className="w-8 h-8 bg-brand-50 rounded-full" />
              <div className="h-3 w-24 bg-slate-50 rounded-lg" />
            </div>
          </motion.div>

          {/* Accessory Floating Cards */}
          <motion.div
            animate={{ y: [0, -15, 0], rotate: [0, -5, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-10 left-[10%] md:left-[20%] w-48 aspect-[3/2] glass rounded-2xl p-4 hidden sm:block opacity-60"
          >
            <Zap className="w-5 h-5 text-purple-600 mb-2" />
            <div className="space-y-2">
              <div className="h-2 w-full bg-slate-100 rounded" />
              <div className="h-2 w-2/3 bg-slate-100 rounded" />
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, 15, 0], rotate: [0, 5, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute bottom-10 right-[10%] md:right-[20%] w-48 aspect-[3/2] glass rounded-2xl p-4 hidden sm:block opacity-60"
          >
            <Activity className="w-5 h-5 text-blue-600 mb-2" />
            <div className="space-y-2">
              <div className="h-2 w-full bg-slate-100 rounded" />
              <div className="h-2 w-2/3 bg-slate-100 rounded" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
