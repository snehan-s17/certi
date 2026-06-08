'use client';

import React from 'react';
import { motion } from 'motion/react';
import { 
  Scan, 
  ShieldAlert, 
  QrCode, 
  ImageIcon, 
  Database, 
  BrainCircuit, 
  Timer, 
  Network 
} from 'lucide-react';

const features = [
  {
    title: 'OCR Text Extraction',
    description: 'Proprietary OCR engine capable of detecting semantic inconsistencies in text alignment and fonts.',
    icon: Scan,
    color: 'bg-blue-500',
  },
  {
    title: 'AI Fake Detection',
    description: 'Neural networks trained on over 500k genuine and forged certificate samples from across the globe.',
    icon: ShieldAlert,
    color: 'bg-purple-500',
  },
  {
    title: 'QR Verification',
    description: 'Cross-references encrypted QR payload with issuing institution databases for absolute certainty.',
    icon: QrCode,
    color: 'bg-indigo-500',
  },
  {
    title: 'Tampering Detection',
    description: 'Detects pixel-level modifications, cloning, and digital artifact manipulation in high resolution.',
    icon: ImageIcon,
    color: 'bg-cyan-500',
  },
  {
    title: 'Metadata Analysis',
    description: 'Deep-dives into EXIF and file structure metadata to find traces of editing software or unusual origins.',
    icon: Database,
    color: 'bg-brand-600',
  },
  {
    title: 'Explainable AI',
    description: 'Transparent reasoning behind every decision, highlighting suspicious areas with detailed heatmaps.',
    icon: BrainCircuit,
    color: 'bg-violet-600',
  },
  {
    title: 'Real-Time Verification',
    description: 'Optimized inference engines deliver results in under 2 seconds, no matter the file size.',
    icon: Timer,
    color: 'bg-amber-600',
  },
  {
    title: 'Institutional Support',
    description: 'Seamlessly handles certificates from over 1,500 universities, professional boards, and companies.',
    icon: Network,
    color: 'bg-emerald-600',
  }
];

export default function Features() {
  return (
    <section id="features" className="py-24 bg-slate-50/50">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-brand-600 font-bold text-xs uppercase tracking-widest mb-4 px-3 py-1 bg-brand-50 rounded-full"
          >
            Capabilities
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-extrabold text-slate-900 font-jakarta mb-6"
          >
            Multi-Layer Intelligence
          </motion.h2>
          <p className="text-slate-600 text-lg">
            Our platform combines eight specialized security layers to ensure your verification process 
            is resilient against any attempt at forgery.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ scale: 1.02 }}
              className="group glass p-8 rounded-[2rem] border-white/50 hover:bg-white hover:border-brand-300 transition-all duration-500 shadow-sm hover:shadow-xl hover:shadow-brand-500/5 cursor-default h-[300px] flex flex-col"
            >
              <div className={`w-14 h-14 ${feature.color} rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-brand-500/10 text-white`}>
                <feature.icon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3 font-jakarta group-hover:text-brand-600 transition-colors">
                {feature.title}
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed flex-grow">
                {feature.description}
              </p>
              
              <div className="mt-4 w-full h-1 bg-slate-100 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: '40%' }}
                  transition={{ duration: 1.5, delay: index * 0.1 }}
                  className={`h-full ${feature.color}`}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
