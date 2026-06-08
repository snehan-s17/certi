'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, HelpCircle, ShieldCheck, Zap, Lock, Globe, Cpu, BarChart, Clock, AlertCircle, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const faqData = [
  {
    question: "How does CertiGuard AI detect fake certificates?",
    answer: "CertiGuard AI uses OCR, image processing, and machine learning to analyze certificate text, structure, QR codes, and visual inconsistencies to determine authenticity.",
    icon: ShieldCheck
  },
  {
    question: "What file formats are supported?",
    answer: "The platform supports PDF, JPG, JPEG, and PNG certificate files.",
    icon: Globe
  },
  {
    question: "How accurate is the AI detection system?",
    answer: "The AI model achieves high accuracy by combining OCR validation, image tampering detection, and machine learning-based classification.",
    icon: BarChart
  },
  {
    question: "Can the system detect edited or photoshopped certificates?",
    answer: "Yes. The platform analyzes image inconsistencies, suspicious fonts, altered regions, and metadata anomalies to identify tampered certificates.",
    icon: AlertCircle
  },
  {
    question: "Does CertiGuard AI verify QR codes?",
    answer: "Yes. The system can detect and validate embedded QR codes to improve verification reliability.",
    icon: Cpu
  },
  {
    question: "Is uploaded certificate data secure?",
    answer: "Yes. Uploaded certificates are securely processed, and sensitive data protection mechanisms are implemented to ensure privacy and security.",
    icon: Lock
  },
  {
    question: "Can institutions and recruiters use this platform?",
    answer: "Yes. The platform is designed for universities, organizations, recruiters, and verification authorities.",
    icon: HelpCircle
  },
  {
    question: "What technologies are used in CertiGuard AI?",
    answer: "The platform uses OCR, OpenCV, Artificial Intelligence, Machine Learning, and intelligent verification techniques.",
    icon: Zap
  },
  {
    question: "How long does certificate verification take?",
    answer: "Most certificates are analyzed and verified within a few seconds using the AI-powered detection pipeline.",
    icon: Clock
  },
  {
    question: "What happens if a certificate is detected as fake?",
    answer: "The system provides a confidence score and highlights suspicious elements such as invalid dates, tampered regions, or inconsistent text patterns.",
    icon: AlertCircle
  }
];

function FAQItem({ item, index }: { item: typeof faqData[0], index: number }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="mb-4"
    >
      <div 
        className={`group relative overflow-hidden rounded-2xl border transition-all duration-300 ${
          isOpen 
          ? 'bg-white border-brand-200 shadow-xl shadow-brand-500/10' 
          : 'bg-white/50 border-slate-100 hover:border-brand-200 hover:bg-white'
        }`}
      >
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex w-full items-center justify-between p-6 text-left"
        >
          <div className="flex items-center gap-4">
            <div className={`flex h-10 w-10 items-center justify-center rounded-xl transition-all duration-300 ${
              isOpen ? 'bg-brand-600 text-white shadow-lg shadow-brand-500/40' : 'bg-brand-50 text-brand-600 group-hover:bg-brand-100'
            }`}>
              <item.icon className="h-5 w-5" />
            </div>
            <span className={`text-lg font-bold font-jakarta transition-colors duration-300 ${isOpen ? 'text-slate-900' : 'text-slate-700'}`}>
              {item.question}
            </span>
          </div>
          <motion.div
            animate={{ rotate: isOpen ? 180 : 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <ChevronDown className={`h-5 w-5 transition-colors duration-300 ${isOpen ? 'text-brand-600' : 'text-slate-400'}`} />
          </motion.div>
        </button>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="px-6 pb-6 pt-0">
                <div className="h-px w-full bg-slate-100 mb-6" />
                <p className="text-slate-600 leading-relaxed pl-14">
                  {item.answer}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Decorative inner glow hover */}
        <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-tr from-brand-500/5 via-transparent to-purple-500/5" />
      </div>
    </motion.div>
  );
}

export default function FAQ() {
  return (
    <section className="relative py-24 bg-white overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-50 rounded-full blur-[120px] opacity-50 -translate-y-1/2" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-50 rounded-full blur-[120px] opacity-50 translate-y-1/2" />
      
      <div className="container relative z-10 mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-brand-600 font-bold text-xs uppercase tracking-widest mb-4 inline-block px-3 py-1 bg-brand-50 rounded-full"
          >
            Support Center
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-extrabold text-slate-900 font-jakarta mb-6"
          >
            Frequently Asked Questions
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-slate-600 text-lg"
          >
            Everything you need to know about AI-powered certificate verification 
            and forgery detection.
          </motion.p>
        </div>

        <div className="max-w-4xl mx-auto">
          {faqData.map((item, index) => (
            <FAQItem key={index} item={item} index={index} />
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-20 text-center"
        >
          <Link 
            href="/contact"
            className="group relative inline-flex items-center gap-3 px-8 py-4 bg-white/80 backdrop-blur-xl text-brand-600 font-bold rounded-2xl border border-brand-100 hover:border-brand-300 hover:shadow-[0_0_30px_rgba(0,225,171,0.2)] hover:-translate-y-1 active:scale-95 transition-all duration-300 cursor-pointer overflow-hidden shadow-xl shadow-brand-500/5 group"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-brand-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
            <HelpCircle className="w-5 h-5 transition-transform group-hover:rotate-12" />
            <span className="relative z-10">Still have questions? Contact our team</span>
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>
      
      {/* Premium Divider */}
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
    </section>
  );
}
