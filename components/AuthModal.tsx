'use client';

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, X, Lock, Sparkles, ChevronRight } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/AuthContext';

export default function AuthModal() {
  const { showAuthModal, setShowAuthModal } = useAuth();
  const router = useRouter();

  const handleLoginRedirect = () => {
    setShowAuthModal(false);
    router.push('/login');
  };

  const handleRegisterRedirect = () => {
    setShowAuthModal(false);
    router.push('/register');
  };

  return (
    <AnimatePresence>
      {showAuthModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowAuthModal(false)}
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-md"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-lg bg-white rounded-[2.5rem] shadow-2xl overflow-hidden font-jakarta"
          >
            <div className="absolute top-0 right-0 p-6">
              <button 
                onClick={() => setShowAuthModal(false)}
                className="w-10 h-10 bg-slate-50 text-slate-400 rounded-full flex items-center justify-center hover:bg-slate-100 hover:text-slate-900 transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-10 md:p-12 text-center">
              <div className="w-20 h-20 bg-brand-50 rounded-3xl flex items-center justify-center mb-8 mx-auto relative">
                <Shield className="w-10 h-10 text-brand-600" />
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                  className="absolute -inset-2 border border-dashed border-brand-200 rounded-full"
                />
                <Sparkles className="absolute -top-1 -right-1 w-6 h-6 text-brand-400" />
              </div>

              <h2 className="text-3xl font-black text-slate-900 mb-4 tracking-tight leading-tight">
                Authentication Required
              </h2>
              <p className="text-slate-500 font-medium leading-relaxed mb-10 px-4">
                Please login or create an account to access our premium CertiGuard AI certificate verification tools.
              </p>

              <div className="space-y-4">
                <button
                  onClick={handleLoginRedirect}
                  className="w-full py-5 bg-brand-600 text-white font-black rounded-2xl hover:bg-brand-700 hover:shadow-2xl hover:shadow-brand-500/30 transition-all flex items-center justify-center gap-3 group active:scale-[0.98]"
                >
                  <Lock className="w-5 h-5" />
                  Sign In to Continue
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                
                <button
                  onClick={handleRegisterRedirect}
                  className="w-full py-5 bg-white text-slate-700 border border-slate-200 font-bold rounded-2xl hover:bg-slate-50 transition-all flex items-center justify-center gap-3 active:scale-[0.98]"
                >
                  Create New Account
                </button>
              </div>

              <div className="mt-10 pt-8 border-t border-slate-100">
                <div className="flex items-center justify-center gap-6 saturate-0 opacity-50">
                  <div className="h-4 w-16 bg-slate-200 rounded-full" />
                  <div className="h-4 w-12 bg-slate-200 rounded-full" />
                  <div className="h-4 w-20 bg-slate-200 rounded-full" />
                </div>
                <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest mt-4">
                  Trusted by Global Institutions
                </p>
              </div>
            </div>
            
            {/* Background Glow */}
            <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-brand-500/5 blur-[100px] -z-10 rounded-full" />
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
