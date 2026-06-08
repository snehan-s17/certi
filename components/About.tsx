'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  ArrowRight, 
  ShieldAlert, 
  FileWarning, 
  Zap, 
  CheckCircle2, 
  Layers, 
  Scan,
  Cpu,
  Database,
  SearchX,
  ShieldCheck,
  TrendingUp,
  Hash,
  Activity,
  AlertTriangle,
  Fingerprint,
  ExternalLink,
  ChevronRight,
  Sparkles
} from 'lucide-react';

interface CardData {
  id: string;
  title: string;
  shortDesc: string;
  icon: any;
  color: string;
  glowColor: string;
  detailedContent: {
    overview: string;
    sections: {
      title: string;
      items: string[];
      icon: any;
    }[];
    highlights: {
      label: string;
      value: string;
    }[];
    visualNote: string;
  };
}

const cards: CardData[] = [
  {
    id: 'problem',
    title: 'The Certificate Forgery Crisis',
    shortDesc: 'Fake and manipulated certificates are rapidly increasing due to advanced digital editing tools and weak manual verification systems.',
    icon: ShieldAlert,
    color: 'bg-rose-50 text-rose-600',
    glowColor: 'rgba(225, 29, 72, 0.15)',
    detailedContent: {
      overview: 'The rise of professional-grade editing software has enabled malicious actors to create near-perfect replicas of academic and professional credentials, leading to a global trust breakdown.',
      sections: [
        {
          title: 'Sectors At Risk',
          icon: ShieldAlert,
          items: [
            'Education: Admission fraud using forged marksheets.',
            'Recruitment: HR departments failing to detect fake candidate skills.',
            'Organizations: Loss of brand reputation and legal liabilities.'
          ]
        },
        {
          title: 'Common Forgery Techniques',
          icon: FileWarning,
          items: [
            'Photoshop Editing: Pixel-level modification of names and grades.',
            'QR Manipulation: Creating fake codes pointing to malicious clones.',
            'Serial Number Forgery: Using legitimate IDs for duplicate certificates.'
          ]
        }
      ],
      highlights: [
        { label: 'Market Growth', value: 'Fake Certs in 2024 up 40%' },
        { label: 'Verification Delay', value: 'Manual check takes 7-15 days' }
      ],
      visualNote: 'Fraud detection requires more than a human eye; it requires intelligent spectral and metadata analysis.'
    }
  },
  {
    id: 'limitations',
    title: 'Traditional Verification Failures',
    shortDesc: 'Most existing verification systems rely only on QR checks or manual database validation without intelligent forgery analysis.',
    icon: SearchX,
    color: 'bg-amber-50 text-amber-600',
    glowColor: 'rgba(245, 158, 11, 0.15)',
    detailedContent: {
      overview: 'Current methods are static and reactive. They confirm if a record exists but fail to verify if the document in hand is the original untampered version.',
      sections: [
        {
          title: 'Inherent Flaws',
          icon: TrendingUp,
          items: [
            'Manual Delay: Verification backlogs slow down critical hiring.',
            'No Tamper Detection: Traditional portals cannot detect image edits.',
            'Static QR Weakness: QR codes can be easily swapped on printed copies.'
          ]
        },
        {
          title: 'The Impact Areas',
          icon: Database,
          items: [
            'University Portals: Overloaded with slow manual verification requests.',
            'Recruiter Portals: High bounce rate due to verification complexities.',
            'Global Mobility: Border/Visa controls relying on faked physical seals.'
          ]
        }
      ],
      highlights: [
        { label: 'Accuracy Gap', value: 'Manual check misses 30% of fakes' },
        { label: 'Technical Debt', value: 'Legacy systems lack AI integration' }
      ],
      visualNote: 'Traditional systems verify identity, but NOT document integrity. CertiGuard AI bridges this critical gap.'
    }
  },
  {
    id: 'solution',
    title: 'The CertiGuard AI Solution',
    shortDesc: 'CertiGuard AI uses OCR, Computer Vision, and Machine Learning to intelligently verify certificate authenticity in real time.',
    icon: ShieldCheck,
    color: 'bg-brand-50 text-brand-600',
    glowColor: 'rgba(0, 225, 171, 0.15)',
    detailedContent: {
      overview: 'Our multi-layered AI architecture analyzes every pixel, font structure, and metadata bit to provide a definitive confidence score of authenticity.',
      sections: [
        {
          title: 'Advanced AI Pipeline',
          icon: Zap,
          items: [
            'OCR Extraction: Automated data parsing with cross-validation.',
            'Forgery Analysis: Deep learning models detect edited layers.',
            'Metadata Validation: Checking hidden file history for tampering.'
          ]
        },
        {
          title: 'Verification Workflow',
          icon: Layers,
          items: [
            'Upload: High-speed intake of digital or scanned documents.',
            'AI Neural Check: Parallel processing of forensic features.',
            'Confidence Score: Instant result with explainable AI insights.'
          ]
        }
      ],
      highlights: [
        { label: 'Verification Speed', value: 'Result in < 200 milliseconds' },
        { label: 'AI Accuracy', value: '99.9% detection rate for fakes' }
      ],
      visualNote: 'Powered by state-of-the-art Computer Vision to ensure ultimate credential integrity.'
    }
  }
];

export default function About() {
  const [selectedCard, setSelectedCard] = useState<CardData | null>(null);

  return (
    <section id="about" className="bg-white relative overflow-hidden font-jakarta">
      {/* Redesigned Hero Section: Asymmetrical Layout */}
      <div className="pt-20 pb-24 md:pt-32 md:pb-40 container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          {/* Left Side: Content */}
          <div className="w-full lg:w-[55%] text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 bg-brand-50 text-brand-600 rounded-full border border-brand-100 text-[10px] font-black uppercase tracking-[0.2em] mb-8"
            >
              <Sparkles className="w-3.5 h-3.5" />
              ABOUT CERTIGUARD AI
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-7xl font-black text-slate-900 mb-8 leading-[1.1] tracking-tight"
            >
              Smart <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 to-blue-600">AI-Powered</span> <br /> Certificate Verification
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-slate-500 text-lg md:text-xl leading-relaxed mb-12 max-w-xl font-medium"
            >
              CertiGuard AI helps detect fake and manipulated certificates using OCR, image processing, and machine learning technologies. Our system provides fast, secure, and intelligent certificate verification in real time.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-wrap gap-4"
            >
              <Link href="/features" prefetch={false} className="px-8 py-5 bg-brand-600 text-white font-black rounded-2xl hover:bg-brand-700 hover:shadow-2xl hover:shadow-brand-500/30 transition-all flex items-center gap-3 group active:scale-95">
                Explore Features
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link href="/how-it-works" prefetch={false} className="px-8 py-5 bg-white text-slate-700 border border-slate-200 font-bold rounded-2xl hover:bg-slate-50 transition-all flex items-center gap-3 active:scale-95">
                Learn How It Works
                <ExternalLink className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>

          {/* Right Side: Advanced Visual Section (Dashboard Preview) */}
          <div className="w-full lg:w-[45%] relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10"
            >
              {/* Dashboard Base Mockup */}
              <div className="bg-white rounded-[3rem] p-4 shadow-2xl border border-slate-100 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-brand-500/5 to-purple-500/5" />
                <div className="bg-slate-50 rounded-[2.5rem] p-6 border border-slate-100 overflow-hidden relative">
                   {/* Verification Scan Line Animation */}
                   <motion.div 
                     animate={{ y: [0, 200, 0] }}
                     transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                     className="absolute left-0 right-0 top-0 h-1 bg-brand-400/30 blur-sm z-20"
                   />
                   
                   <div className="flex items-center justify-between mb-6">
                      <div className="flex gap-1.5">
                         <div className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                         <div className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                         <div className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                      </div>
                      <div className="px-3 py-1 bg-white rounded-full border border-slate-200 text-[8px] font-black uppercase text-slate-400 tracking-widest">
                        AI MONITOR: ACTIVE
                      </div>
                   </div>

                   <div className="space-y-4">
                      <div className="h-4 w-3/4 bg-slate-200/50 rounded-full" />
                      <div className="h-4 w-1/2 bg-slate-200/50 rounded-full" />
                      <div className="h-24 bg-white rounded-2xl border border-dashed border-slate-200 flex items-center justify-center">
                         <div className="flex flex-col items-center gap-2">
                            <Scan className="w-8 h-8 text-brand-400 opacity-50" />
                            <span className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">Analyzing Certificate...</span>
                         </div>
                      </div>
                   </div>
                </div>
              </div>

              {/* Floating Widgets Section */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
                className="absolute -right-8 top-12 z-20"
              >
                <div className="bg-white/80 backdrop-blur-xl p-4 rounded-2xl shadow-xl border border-rose-100 flex items-center gap-3 animate-bounce-slow">
                  <div className="w-10 h-10 bg-rose-50 rounded-xl flex items-center justify-center">
                    <AlertTriangle className="w-5 h-5 text-rose-500" />
                  </div>
                  <div>
                    <div className="text-[10px] font-black text-rose-400 uppercase tracking-widest">Security Alert</div>
                    <div className="text-xs font-bold text-slate-800">Forgery Risk Detected</div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 }}
                className="absolute -left-12 bottom-20 z-20"
              >
                <div className="bg-white/80 backdrop-blur-xl p-5 rounded-3xl shadow-xl border border-brand-100 flex flex-col gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-brand-50 rounded-lg flex items-center justify-center">
                      <Zap className="w-4 h-4 text-brand-500" />
                    </div>
                    <div className="text-xl font-black text-slate-900">98%</div>
                  </div>
                  <div className="text-[9px] font-black text-slate-400 uppercase tracking-widest">AI Confidence Score</div>
                  <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <motion.div initial={{ width: 0 }} animate={{ width: '98%' }} className="h-full bg-brand-500" />
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 }}
                className="absolute right-0 bottom-4 z-20"
              >
                <div className="bg-slate-900 p-4 rounded-2xl shadow-2xl flex items-center gap-3 group">
                   <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center">
                      <Hash className="w-4 h-4 text-brand-400" />
                   </div>
                   <div className="text-white">
                      <div className="text-[8px] font-black text-white/30 uppercase tracking-[0.2em] mb-0.5">Extraction Pipeline</div>
                      <div className="text-[10px] font-bold text-white">OCR Validated</div>
                   </div>
                   <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                </div>
              </motion.div>
            </motion.div>

            {/* Glowing Background Decorative Elements */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-brand-500/10 blur-[100px] -z-10 rounded-full" />
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 blur-[60px] -z-10 rounded-full animate-pulse" />
          </div>
        </div>
      </div>

      {/* Horizontal Feature Section: Why CertiGuard AI? */}
      <div className="py-24 bg-slate-50/50 border-y border-slate-100">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-12">
             <div className="max-w-xs text-left">
                <span className="text-[10px] font-black text-brand-600 uppercase tracking-widest mb-3 block">EFFICIENCY</span>
                <h3 className="text-3xl font-black text-slate-900 tracking-tight">Why CertiGuard AI?</h3>
                <p className="text-slate-500 text-sm font-medium mt-4">Pioneering the benchmark for verified document ecosystems.</p>
             </div>
             
             <div className="flex-grow grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { 
                    icon: Fingerprint, 
                    title: 'AI-Powered Detection', 
                    desc: 'Neural verification of paper texture and pixel patterns.' 
                  },
                  { 
                    icon: Scan, 
                    title: 'OCR & QR Verification', 
                    desc: 'Cross-verifying extracted text with encrypted QR payloads.' 
                  },
                  { 
                    icon: Activity, 
                    title: 'Real-Time Analysis', 
                    desc: 'Get authenticity results with confidence in milliseconds.' 
                  }
                ].map((feat, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ y: -8 }}
                    className="p-8 bg-white rounded-3xl border border-slate-100 shadow-sm flex flex-col gap-4 hover:shadow-xl hover:shadow-brand-500/5 transition-all duration-500 group"
                  >
                    <div className="w-12 h-12 bg-brand-50 rounded-2xl flex items-center justify-center group-hover:bg-brand-600 transition-colors duration-500">
                      <feat.icon className="w-6 h-6 text-brand-600 group-hover:text-white" />
                    </div>
                    <div>
                      <h4 className="font-black text-slate-900 text-sm mb-2">{feat.title}</h4>
                      <p className="text-xs text-slate-500 font-medium leading-relaxed">{feat.desc}</p>
                    </div>
                  </motion.div>
                ))}
             </div>
          </div>
        </div>
      </div>

      {/* Main Info Blocks Section (Previous work maintained) */}
      <div className="container mx-auto px-6 py-24 relative z-10">
        <div className="flex flex-col items-center text-center mb-20">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-brand-600 font-bold text-xs uppercase tracking-[0.2em] mb-4 px-4 py-1.5 bg-brand-50 rounded-full border border-brand-100"
          >
            THE ARCHITECTURE
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-black text-slate-900 mb-6 tracking-tight leading-tight"
          >
            Decoding <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 to-purple-600">Document Integrity</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-slate-500 max-w-2xl text-lg leading-relaxed"
          >
            CertiGuard AI represents a paradigm shift in how we trust digital and physical records, 
            moving from manual inspection to AI-driven forensic verification.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((card, index) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10, boxShadow: `0 20px 40px ${card.glowColor}` }}
              className="group p-10 glass rounded-[2.5rem] border border-slate-100 transition-all duration-500 flex flex-col items-start text-left relative overflow-hidden h-full"
            >
              {/* Background Glow */}
              <div 
                className="absolute -right-20 -top-20 w-40 h-40 rounded-full blur-[80px] opacity-0 group-hover:opacity-100 transition-opacity duration-700" 
                style={{ backgroundColor: card.glowColor }}
              />

              <div className={`w-16 h-16 ${card.color} rounded-2xl flex items-center justify-center mb-8 shadow-sm group-hover:scale-110 transition-transform duration-500`}>
                <card.icon className="w-8 h-8" />
              </div>

              <h3 className="text-2xl font-black text-slate-900 mb-4 tracking-tight">{card.title}</h3>
              <p className="text-slate-500 leading-relaxed font-medium mb-8 flex-grow">
                {card.shortDesc}
              </p>

              <button 
                onClick={() => setSelectedCard(card)}
                className="inline-flex items-center gap-2 text-brand-600 font-bold text-sm tracking-widest uppercase group/btn"
              >
                Understand more
                <div className="w-8 h-8 rounded-full bg-brand-50 flex items-center justify-center group-hover/btn:bg-brand-600 group-hover/btn:text-white transition-all">
                  <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-0.5" />
                </div>
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Interactive Detail Modal (Previous work maintained) */}
      <AnimatePresence>
        {selectedCard && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8"
          >
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCard(null)}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-md" 
            />
            
            <motion.div
              layoutId={selectedCard.id}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-5xl bg-white rounded-[3rem] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
            >
              <button 
                onClick={() => setSelectedCard(null)}
                className="absolute right-8 top-8 z-20 w-12 h-12 bg-slate-50 text-slate-400 rounded-full flex items-center justify-center hover:bg-slate-100 hover:text-slate-900 transition-all"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="flex flex-col lg:flex-row h-full overflow-y-auto lg:overflow-hidden">
                {/* Left Side: Overview & Visuals */}
                <div className="w-full lg:w-2/5 p-10 lg:p-14 bg-slate-50 flex flex-col justify-between border-r border-slate-100 overflow-y-auto">
                  <div>
                    <div className={`w-20 h-20 ${selectedCard.color} rounded-[2rem] flex items-center justify-center mb-10 shadow-xl shadow-brand-500/10`}>
                      <selectedCard.icon className="w-10 h-10" />
                    </div>
                    <h2 className="text-4xl font-black text-slate-900 mb-6 tracking-tight leading-tight">
                      {selectedCard.title}
                    </h2>
                    <p className="text-slate-500 font-medium leading-relaxed mb-8">
                      {selectedCard.detailedContent.overview}
                    </p>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {selectedCard.detailedContent.highlights.map((h, i) => (
                        <div key={i} className="p-4 bg-white rounded-2xl border border-slate-100 shadow-sm">
                          <div className="text-[10px] uppercase font-black text-slate-400 tracking-widest mb-1">{h.label}</div>
                          <div className="text-lg font-bold text-brand-600">{h.value}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-12 p-6 bg-brand-50 rounded-3xl border border-brand-100">
                     <div className="flex items-center gap-3 mb-3">
                        <ShieldCheck className="w-5 h-5 text-brand-600" />
                        <span className="text-xs font-black text-brand-700 uppercase tracking-widest">AI Intelligence Note</span>
                     </div>
                     <p className="text-xs text-brand-600/80 leading-relaxed font-bold italic">
                        &quot;{selectedCard.detailedContent.visualNote}&quot;
                     </p>
                  </div>
                </div>

                {/* Right Side: Details & Workflow */}
                <div className="w-full lg:w-3/5 p-10 lg:p-14 bg-white overflow-y-auto">
                  <div className="space-y-12">
                     {selectedCard.detailedContent.sections.map((section, idx) => (
                       <div key={idx}>
                         <div className="flex items-center gap-3 mb-6">
                            <div className="w-8 h-8 bg-slate-50 rounded-lg flex items-center justify-center">
                               <section.icon className="w-4 h-4 text-slate-400" />
                            </div>
                            <h4 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">{section.title}</h4>
                         </div>
                         <div className="grid grid-cols-1 gap-4">
                            {section.items.map((item, i) => (
                              <motion.div 
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.1 + i * 0.1 }}
                                key={i} 
                                className="flex items-start gap-4 p-5 bg-slate-50/50 rounded-2xl border border-slate-50 hover:bg-white hover:border-brand-200 transition-all group/item"
                              >
                                <div className="w-6 h-6 rounded-full bg-brand-50 flex items-center justify-center shrink-0 mt-0.5 group-hover/item:bg-brand-600 transition-colors">
                                  <CheckCircle2 className="w-3.5 h-3.5 text-brand-600 group-hover/item:text-white" />
                                </div>
                                <span className="text-slate-700 font-bold leading-relaxed">{item}</span>
                              </motion.div>
                            ))}
                         </div>
                       </div>
                     ))}

                     {/* Verification Pipeline Visualization (Dynamic) */}
                     <div className="relative">
                        <div className="flex items-center gap-3 mb-6">
                           <div className="w-8 h-8 bg-slate-50 rounded-lg flex items-center justify-center">
                              <Scan className="w-4 h-4 text-slate-400" />
                           </div>
                           <h4 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">Verification Pipeline</h4>
                        </div>
                        <div className="p-8 bg-slate-900 rounded-[2.5rem] relative overflow-hidden">
                           <div className="absolute inset-0 bg-brand-500/5 blur-[80px]" />
                           <div className="flex flex-wrap justify-center gap-4 relative z-10">
                              {[
                                { id: 1, label: 'Upload', icon: Scan },
                                { id: 2, label: 'OCR', icon: Hash },
                                { id: 3, label: 'ML Audit', icon: Cpu },
                                { id: 4, label: 'Result', icon: ShieldCheck }
                              ].map((step, i) => (
                                <React.Fragment key={step.id}>
                                  <div className="flex flex-col items-center gap-2">
                                     <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center border border-white/10">
                                        <step.icon className="w-5 h-5 text-brand-400" />
                                     </div>
                                     <span className="text-[10px] font-black text-white/50 uppercase tracking-widest">{step.label}</span>
                                  </div>
                                  {i < 3 && (
                                    <div className="h-12 flex items-center">
                                       <div className="w-4 h-0.5 bg-white/10 rounded-full" />
                                    </div>
                                  )}
                                </React.Fragment>
                              ))}
                           </div>
                           <div className="mt-8 pt-8 border-t border-white/5 text-center">
                              <div className="text-[10px] font-black text-brand-400 uppercase tracking-widest mb-2">Confidence Matrix</div>
                              <div className="flex gap-2 justify-center">
                                 {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
                                   <div key={i} className={`w-3 h-3 rounded-sm ${i < 7 ? 'bg-brand-500/40' : 'bg-white/10'}`} />
                                 ))}
                              </div>
                           </div>
                        </div>
                     </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
