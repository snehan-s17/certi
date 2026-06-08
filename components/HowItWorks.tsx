'use client';

import React from 'react';
import { motion } from 'motion/react';
import { Upload, Cpu, Search, Brain, ShieldX, CheckCircle } from 'lucide-react';

const steps = [
  { title: 'Upload', desc: 'Securely upload certificate (PDF, JPG, PNG)', icon: Upload, color: 'text-blue-500' },
  { title: 'Process', desc: 'Auto-enhancement & Image Processing', icon: Cpu, color: 'text-purple-500' },
  { title: 'OCR', desc: 'Deep-text extraction & Semantic parsing', icon: Search, color: 'text-brand-600' },
  { title: 'Analyze', desc: 'Ensemble AI forgery detection models', icon: Brain, color: 'text-indigo-500' },
  { title: 'Detect', desc: 'Identifying tampering & pixel anomalies', icon: ShieldX, color: 'text-rose-500' },
  { title: 'Result', desc: 'Instant verification with confidence score', icon: CheckCircle, color: 'text-emerald-500' },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-brand-600 font-bold text-xs uppercase tracking-widest mb-4 px-3 py-1 bg-brand-50 rounded-full"
          >
            The Workflow
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-extrabold text-slate-900 font-jakarta mb-6"
          >
            Seamless Intelligence
          </motion.h2>
          <p className="text-slate-600 text-lg">
            Our pipeline is engineered for precision and speed. Here is how your data travels 
            through our multi-layer detection engine.
          </p>
        </div>

        <div className="relative">
          {/* Connecting Line - Desktop Only */}
          <div className="absolute top-1/2 left-0 w-full h-0.5 bg-brand-100 hidden lg:block -translate-y-1/2" />
          
          <div className="flex flex-col lg:flex-row justify-between items-center relative gap-10 lg:gap-0">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative z-10 flex flex-col items-center text-center group w-full lg:w-48"
              >
                <div className={`w-20 h-20 bg-white border-2 border-brand-100 rounded-3xl flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:border-brand-500 group-hover:shadow-2xl group-hover:shadow-brand-500/20 shadow-lg shadow-slate-100 mb-6 ${step.color}`}>
                  <step.icon className="w-10 h-10" />
                  
                  {/* Sequence Number Bubble */}
                  <div className="absolute -top-3 -right-3 w-8 h-8 bg-slate-900 text-white text-xs font-black rounded-full flex items-center justify-center border-4 border-white">
                    {index + 1}
                  </div>
                </div>
                
                <h3 className="font-jakarta font-bold text-lg text-slate-900 mb-2 group-hover:text-brand-600 transition-colors">
                  {step.title}
                </h3>
                <p className="text-slate-500 text-sm max-w-[160px] leading-snug">
                  {step.desc}
                </p>

                {/* Animated Arrow - Desktop Only */}
                {index < steps.length - 1 && (
                  <motion.div
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="hidden lg:block absolute top-1/2 -right-4 -translate-y-1/2 text-brand-200"
                  >
                    <div className="w-8 h-0.5 bg-current rounded-full" />
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
