'use client';

import React from 'react';
import { motion } from 'motion/react';
import { Target, Zap, Cpu, Lock } from 'lucide-react';

const stats = [
  { label: 'Detection Accuracy', value: '98%', icon: Target, color: 'text-brand-600' },
  { label: 'Analysis Time', value: '<2s', icon: Zap, color: 'text-amber-500' },
  { label: 'AI + OCR Engine', value: 'v4.0', icon: Cpu, color: 'text-purple-600' },
  { label: 'Verified Checks', value: '1.2M+', icon: Lock, color: 'text-emerald-500' },
];

export default function Stats() {
  return (
    <section className="py-20 relative z-20 -mt-10 px-6">
      <div className="container mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass p-8 rounded-3xl flex flex-col items-center text-center gap-4 hover:scale-105 transition-transform duration-300 border-white/80"
            >
              <div className={`p-4 rounded-2xl bg-white/50 shadow-inner ${stat.color}`}>
                <stat.icon className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-3xl font-extrabold text-slate-900 font-jakarta">{stat.value}</h3>
                <p className="text-sm font-medium text-slate-500 uppercase tracking-widest mt-1">{stat.label}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
