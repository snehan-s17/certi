'use client';

import React, { createContext, useContext, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, XCircle, Info, AlertTriangle, Sparkles, X } from 'lucide-react';

interface Toast {
  id: string;
  type: 'success' | 'error' | 'info' | 'warn';
  message: string;
  duration?: number;
}

interface ToastContextType {
  toast: {
    success: (message: string, duration?: number) => void;
    error: (message: string, duration?: number) => void;
    info: (message: string, duration?: number) => void;
    warn: (message: string, duration?: number) => void;
  };
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const addToast = useCallback((type: Toast['type'], message: string, duration = 4000) => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, type, message, duration }]);

    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, duration);
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const toast = React.useMemo(() => ({
    success: (msg: string, dur?: number) => addToast('success', msg, dur),
    error: (msg: string, dur?: number) => addToast('error', msg, dur),
    info: (msg: string, dur?: number) => addToast('info', msg, dur),
    warn: (msg: string, dur?: number) => addToast('warn', msg, dur),
  }), [addToast]);

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      
      {/* Toast Portal Area */}
      <div className="fixed bottom-6 right-6 z-[9999] flex flex-col gap-3.5 max-w-sm w-full pointer-events-none">
        <AnimatePresence mode="popLayout">
          {toasts.map((t) => {
            let Icon = Info;
            let themeClass = '';
            let glowColor = '';

            if (t.type === 'success') {
              Icon = CheckCircle2;
              themeClass = 'border-emerald-500/20 bg-white/80 text-emerald-900';
              glowColor = 'shadow-[0_4px_30px_rgba(16,185,129,0.12)]';
            } else if (t.type === 'error') {
              Icon = XCircle;
              themeClass = 'border-rose-500/20 bg-white/80 text-rose-900';
              glowColor = 'shadow-[0_4px_30px_rgba(244,63,94,0.12)]';
            } else if (t.type === 'warn') {
              Icon = AlertTriangle;
              themeClass = 'border-amber-500/20 bg-white/80 text-amber-900';
              glowColor = 'shadow-[0_4px_30px_rgba(245,158,11,0.12)]';
            } else {
              Icon = Sparkles;
              themeClass = 'border-purple-500/20 bg-white/80 text-[#5c16c5]';
              glowColor = 'shadow-[0_4px_30px_rgba(139,92,246,0.12)]';
            }

            return (
              <motion.div
                key={t.id}
                layout
                initial={{ opacity: 0, y: 50, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.9, transition: { duration: 0.2 } }}
                transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                className={`pointer-events-auto w-full glass p-4.5 rounded-2xl border flex items-start gap-3.5 backdrop-blur-xl relative overflow-hidden ${themeClass} ${glowColor}`}
              >
                {/* Visual left neon edge indicator */}
                <div className={`absolute left-0 inset-y-0 w-1.5 ${
                  t.type === 'success' ? 'bg-emerald-500' :
                  t.type === 'error' ? 'bg-rose-500' :
                  t.type === 'warn' ? 'bg-amber-500' : 'bg-brand-500'
                }`} />

                <div className={`p-1 rounded-xl shrink-0 ${
                  t.type === 'success' ? 'bg-green-100 text-green-600' :
                  t.type === 'error' ? 'bg-rose-100 text-rose-600' :
                  t.type === 'warn' ? 'bg-amber-100 text-amber-600' : 'bg-brand-100 text-brand-600'
                }`}>
                  <Icon className="w-4 h-4" />
                </div>

                <div className="flex-1 min-w-0 pr-4">
                  <p className="text-xs font-bold leading-normal font-sans">
                    {t.message}
                  </p>
                </div>

                <button
                  onClick={() => removeToast(t.id)}
                  className="absolute top-3.5 right-3.5 text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (context === undefined) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
}
