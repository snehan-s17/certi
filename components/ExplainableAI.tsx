'use client';

import React from 'react';
import { motion } from 'motion/react';
import { MapPin, AlertCircle, FileWarning, Eye, Search } from 'lucide-react';

const cases = [
  {
    id: 1,
    title: 'Anomalous Text Kerning',
    description: 'AI detected uneven spacing between characters in the "University Name" field, indicating an overlay edit.',
    confidence: 94,
    impact: 'Critical',
    area: [20, 15, 35, 10], // Mock coordinates
  },
  {
    id: 2,
    title: 'Compression Artifacts',
    description: 'High-frequency noise found around the signature region, typical of digital copy-pasting.',
    confidence: 87,
    impact: 'High',
    area: [60, 40, 20, 20],
  },
  {
    id: 3,
    title: 'Font Mismatch',
    description: 'The serial number uses a slightly different version of the standard typeface used in the template.',
    confidence: 91,
    impact: 'Medium',
    area: [80, 70, 15, 5],
  }
];

export default function ExplainableAI() {
  return (
    <section className="py-24 bg-slate-900 text-white overflow-hidden relative">
      {/* Decorative BG */}
      <div className="absolute inset-0 opacity-20 mask-gradient" style={{ backgroundImage: 'radial-gradient(#8b5cf6 0.5px, transparent 0.5px)', backgroundSize: '10px 10px' }} />

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          {/* Left Side: Text */}
          <div className="lg:w-1/2">
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-brand-400 font-bold text-xs uppercase tracking-widest mb-4 px-3 py-1 bg-brand-500/10 border border-brand-500/20 rounded-full inline-block"
            >
              Transparency First
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-extrabold font-jakarta mb-8 leading-tight"
            >
              Explainable AI: <br />
              <span className="text-brand-400 text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-purple-400">Seeing Behind the Decisions</span>
            </motion.h2>
            <p className="text-slate-400 text-lg mb-12 leading-relaxed">
              We don&apos;t just give you a &quot;Genuine&quot; or &quot;Fake&quot; result. Our XAI (Explainable AI) engine 
              physically highlights every suspicious pixel and explains why it was flagged.
            </p>

            <div className="space-y-4">
              {cases.map((c, i) => (
                <motion.div
                  key={c.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ x: 10 }}
                  className="group p-6 glass-dark rounded-2xl border border-slate-800 hover:border-brand-500/50 transition-all cursor-pointer"
                >
                  <div className="flex items-start gap-4">
                    <div className="mt-1 w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center text-brand-400 group-hover:scale-110 transition-transform">
                      <AlertCircle className="w-6 h-6" />
                    </div>
                    <div className="flex-grow">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="font-bold font-jakarta text-slate-100">{c.title}</h4>
                        <span className="text-[10px] font-black bg-brand-500/10 text-brand-400 px-2 py-0.5 rounded uppercase">{c.confidence}% Conf.</span>
                      </div>
                      <p className="text-slate-500 text-sm">{c.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Side: Visual Heatmap Simulation */}
          <div className="lg:w-1/2 relative">
             <motion.div 
               initial={{ opacity: 0, scale: 0.9 }}
               whileInView={{ opacity: 1, scale: 1 }}
               className="relative glass-dark p-4 rounded-3xl overflow-hidden aspect-[3/4]"
             >
                {/* Mock Certificate with Heatmap */}
                <div className="w-full h-full bg-slate-800 rounded-2xl relative overflow-hidden">
                  <div className="absolute inset-0 p-8 opacity-20 pointer-events-none">
                    <div className="w-20 h-2 bg-slate-700 rounded mb-4" />
                    <div className="w-full h-40 bg-slate-700/50 rounded-lg mb-8" />
                    <div className="space-y-4">
                       <div className="w-1/2 h-3 bg-slate-700 rounded" />
                       <div className="w-3/4 h-3 bg-slate-700 rounded" />
                    </div>
                  </div>

                  {/* Heatmap Overlays */}
                  <div className="absolute inset-0 bg-brand-500/5 mix-blend-overlay" />
                  
                  {/* Highlighted regions */}
                  <motion.div 
                    animate={{ opacity: [0.2, 0.6, 0.2] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute top-[15%] left-[20%] w-[40%] h-[15%] border-2 border-brand-500 bg-brand-500/10 rounded-lg shadow-[0_0_20px_rgba(139,92,246,0.3)] flex items-center justify-center"
                  >
                    <Search className="w-5 h-5 text-brand-500" />
                  </motion.div>

                  <motion.div 
                    animate={{ opacity: [0.1, 0.4, 0.1] }}
                    transition={{ duration: 3, repeat: Infinity }}
                    className="absolute bottom-[30%] right-[15%] w-[30%] h-[20%] border-2 border-amber-500 bg-amber-500/10 rounded-lg shadow-[0_0_20px_rgba(245,158,11,0.2)]"
                  />
                  
                  {/* Scanning Bar */}
                  <motion.div 
                    animate={{ top: ['0%', '100%', '0%'] }}
                    transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
                    className="absolute left-0 right-0 h-0.5 bg-brand-400 opacity-30 shadow-[0_0_15px_rgba(139,92,246,0.5)]"
                  />
                </div>

                {/* Legend */}
                <div className="absolute bottom-10 left-10 right-10 flex justify-between gap-4">
                  <div className="glass-dark px-4 py-2 rounded-xl flex items-center gap-2">
                    <div className="w-3 h-3 bg-brand-500 rounded-full" />
                    <span className="text-[10px] font-bold tracking-widest text-slate-300">CRITICAL TAMPER</span>
                  </div>
                  <div className="glass-dark px-4 py-2 rounded-xl flex items-center gap-2">
                    <div className="w-3 h-3 bg-amber-500 rounded-full" />
                    <span className="text-[10px] font-bold tracking-widest text-slate-300">SUSPICIOUS</span>
                  </div>
                </div>
             </motion.div>

             {/* Floating Info Cards */}
             <motion.div 
               whileHover={{ scale: 1.05 }}
               className="absolute -top-10 -right-10 glass-dark p-4 rounded-2xl border border-brand-500/30 hidden md:block"
             >
                <div className="flex items-center gap-2 mb-2">
                  <Eye className="w-4 h-4 text-brand-400" />
                  <span className="text-xs font-bold text-slate-200">Pixel Analysis</span>
                </div>
                <div className="h-1 lg:w-32 bg-slate-800 rounded-full overflow-hidden">
                  <motion.div animate={{ width: '88%' }} className="h-full bg-brand-400" />
                </div>
             </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
