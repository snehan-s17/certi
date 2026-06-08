'use client';

import React from 'react';
import { motion } from 'motion/react';
import { 
  MessageSquare, 
  Sparkles, 
  Zap, 
  Shield, 
  Cpu, 
  Activity,
  Bot,
  Send,
  MousePointer2,
  CheckCircle2
} from 'lucide-react';

export default function AIChatbotFeature() {
  return (
    <section className="py-24 bg-white relative overflow-hidden font-jakarta">
      {/* Background Decorative Elements */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-brand-500/5 blur-[120px] rounded-full" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-purple-500/5 blur-[120px] rounded-full" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          
          {/* Left Side: Chatbot Visual Mockup */}
          <div className="w-full lg:w-1/2 relative">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              animate={{ y: [0, -10, 0] }}
              transition={{ 
                opacity: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
                x: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
                y: { duration: 6, repeat: Infinity, ease: "easeInOut" }
              }}
              viewport={{ once: true }}
              className="relative"
            >
              {/* Main Chat Window Mockup */}
              <div className="bg-white rounded-[2.5rem] shadow-2xl border border-slate-100 overflow-hidden relative z-10">
                {/* Chat Header */}
                <div className="bg-brand-600 p-6 flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-md">
                      <Bot className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="text-white font-bold text-sm">CertiGuard Assistant</h4>
                      <div className="flex items-center gap-1.5">
                        <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                        <span className="text-[10px] text-white/70 font-black uppercase tracking-widest">Active Intelligence</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <div className="w-2 h-2 rounded-full bg-white/20" />
                    <div className="w-2 h-2 rounded-full bg-white/20" />
                  </div>
                </div>

                {/* Chat Messages */}
                <div className="p-8 space-y-6 bg-slate-50/30 min-h-[400px]">
                  {/* User Message */}
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                    className="flex justify-end"
                  >
                    <div className="bg-white p-4 rounded-2xl rounded-tr-sm shadow-sm border border-slate-100 max-w-[80%]">
                      <p className="text-sm text-slate-700 font-bold">
                        “How does certificate verification work?”
                      </p>
                    </div>
                  </motion.div>

                  {/* AI Response */}
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 1.2 }}
                    className="flex justify-start gap-3"
                  >
                    <div className="w-8 h-8 bg-brand-100 rounded-lg flex items-center justify-center shrink-0">
                      <Bot className="w-4 h-4 text-brand-600" />
                    </div>
                    <div className="bg-brand-600 p-5 rounded-2xl rounded-tl-sm shadow-xl shadow-brand-500/20 max-w-[85%]">
                      <p className="text-sm text-white leading-relaxed font-medium">
                        “CertiGuard AI analyzes certificate text, QR codes, image consistency, and metadata using OCR and machine learning technologies.”
                      </p>
                    </div>
                  </motion.div>

                  {/* Typing Indicator */}
                  <motion.div 
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 2 }}
                    className="flex items-center gap-2"
                  >
                    <div className="bg-white px-4 py-3 rounded-full border border-slate-100 shadow-sm flex gap-1">
                      <motion.div animate={{ opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 1.5 }} className="w-1.5 h-1.5 bg-slate-400 rounded-full" />
                      <motion.div animate={{ opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 1.5, delay: 0.2 }} className="w-1.5 h-1.5 bg-slate-400 rounded-full" />
                      <motion.div animate={{ opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 1.5, delay: 0.4 }} className="w-1.5 h-1.5 bg-slate-400 rounded-full" />
                    </div>
                  </motion.div>
                </div>

                {/* Input Area Mockup */}
                <div className="p-6 bg-white border-t border-slate-100 flex items-center gap-3">
                  <div className="flex-grow h-12 bg-slate-50 rounded-xl px-4 flex items-center text-slate-400 text-xs font-bold italic">
                    Type a question...
                  </div>
                  <div className="w-12 h-12 bg-brand-600 rounded-xl flex items-center justify-center shadow-lg shadow-brand-500/20">
                    <Send className="w-5 h-5 text-white" />
                  </div>
                </div>
              </div>

              {/* Floating Decorative Elements */}
              <motion.div
                animate={{ y: [0, -15, 0], rotate: [0, 5, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                className="absolute -top-10 -right-10 z-20"
              >
                <div className="bg-white/80 backdrop-blur-xl p-4 rounded-2xl shadow-xl border border-brand-100 flex items-center gap-3">
                  <div className="w-10 h-10 bg-brand-50 rounded-xl flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-brand-600" />
                  </div>
                  <span className="text-xs font-black text-slate-800 uppercase tracking-widest">AI Scanning</span>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 15, 0], scale: [1, 1.05, 1] }}
                transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
                className="absolute -bottom-8 -left-8 z-20"
              >
                <div className="bg-slate-900 px-5 py-4 rounded-3xl shadow-2xl flex items-center gap-3">
                  <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                  <span className="text-[10px] font-black text-brand-400 uppercase tracking-[0.2em]">Holographic Engine</span>
                </div>
              </motion.div>

              {/* Holographic Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-tr from-brand-500/20 to-purple-500/20 blur-[100px] -z-10 opacity-50" />
            </motion.div>
          </div>

          {/* Right Side: Features Content */}
          <div className="w-full lg:w-1/2">
            <div className="max-w-2xl">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-2 px-4 py-1.5 bg-brand-50 text-brand-600 rounded-full border border-brand-100 text-[10px] font-black uppercase tracking-[0.2em] mb-8"
              >
                <Bot className="w-3.5 h-3.5" />
                AI VERIFICATION ASSISTANT
              </motion.div>

              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-5xl font-black text-slate-900 mb-6 leading-tight tracking-tight"
              >
                Intelligent <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 to-purple-600">Guidance</span> in Every Step
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-slate-500 text-lg leading-relaxed mb-12 font-medium"
              >
                An intelligent AI-powered chatbot designed to guide users through certificate verification, forgery detection, and platform support in real time.
              </motion.p>

              {/* Feature Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pb-8">
                {[
                  { 
                    icon: Zap, 
                    title: 'Smart Verification Guidance', 
                    desc: 'Guides users through the certificate verification process with intelligent AI assistance.' 
                  },
                  { 
                    icon: MessageSquare, 
                    title: 'Real-Time Support', 
                    desc: 'Provides instant answers related to fake certificate detection, OCR analysis, and verification workflows.' 
                  },
                  { 
                    icon: Cpu, 
                    title: 'AI-Powered Responses', 
                    desc: 'Uses intelligent conversational logic to explain verification results and confidence scores.' 
                  },
                  { 
                    icon: Activity, 
                    title: 'Interactive Experience', 
                    desc: 'Offers a smooth, futuristic, and user-friendly support experience integrated directly into the platform.' 
                  }
                ].map((feature, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.1 }}
                    whileHover={{ y: -5 }}
                    className="p-6 bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-brand-500/5 transition-all duration-500 group"
                  >
                    <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-brand-600 transition-colors duration-500">
                      <feature.icon className="w-6 h-6 text-brand-600 group-hover:text-white" />
                    </div>
                    <h3 className="text-sm font-black text-slate-900 mb-2">{feature.title}</h3>
                    <p className="text-xs text-slate-500 font-medium leading-relaxed">{feature.desc}</p>
                  </motion.div>
                ))}
              </div>

              {/* Mini Floating Badges */}
              <div className="flex flex-wrap gap-3 mt-4">
                {[
                  { label: 'AI Powered', icon: Sparkles },
                  { label: 'Instant Response', icon: Zap },
                  { label: 'Smart Assistance', icon: Bot },
                  { label: 'Verification Help', icon: Shield }
                ].map((badge, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.7 + i * 0.1 }}
                    className="px-3 py-1.5 bg-slate-50 rounded-full border border-slate-100 flex items-center gap-2 hover:bg-brand-50 hover:border-brand-100 transition-colors cursor-default"
                  >
                    <badge.icon className="w-3 h-3 text-brand-500" />
                    <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">{badge.label}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
