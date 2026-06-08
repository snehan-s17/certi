'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Send, Mail, MapPin, Phone, CheckCircle2, Loader2 } from 'lucide-react';

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 2000);
  };

  return (
    <section id="contact" className="py-24 bg-brand-50/30">
      <div className="container mx-auto px-6">
        <div className="glass rounded-[3rem] p-10 md:p-20 overflow-hidden relative border-white">
          
          {/* Background Blobs */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-brand-200/20 blur-[100px] rounded-full -mr-20 -mt-20 pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-200/20 blur-[100px] rounded-full -ml-20 -mb-20 pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 relative z-10">
            <div>
              <motion.span
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="text-brand-600 font-bold text-xs uppercase tracking-widest mb-4 px-3 py-1 bg-brand-50 rounded-full inline-block"
              >
                Inquiries
              </motion.span>
              <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 font-jakarta mb-8 leading-tight">
                Ready to Integrate <br />
                <span className="text-brand-600">CertiGuard AI?</span>
              </h2>
              <p className="text-slate-500 text-lg mb-12">
                Whether you&apos;re a high-growth startup or an enterprise institution, our APIs are ready 
                to secure your credential ecosystem.
              </p>

              <div className="space-y-8">
                <div className="flex items-center gap-6">
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-lg shadow-brand-500/5 text-brand-600">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">Email Support</div>
                    <div className="text-slate-900 font-bold font-jakarta">hello@certiguard.ai</div>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                   <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-lg shadow-brand-500/5 text-brand-600">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">HQ Location</div>
                    <div className="text-slate-900 font-bold font-jakarta">Silicon Valley, CA, USA</div>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-lg shadow-brand-500/5 text-brand-600">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">Direct Line</div>
                    <div className="text-slate-900 font-bold font-jakarta">+1 (555) 012-3456</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="glass bg-white p-10 rounded-[2.5rem] shadow-2xl border-white relative">
              {submitted ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="h-full flex flex-col items-center justify-center text-center py-10"
                >
                   <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6 text-green-600">
                     <CheckCircle2 className="w-10 h-10" />
                   </div>
                   <h3 className="text-2xl font-bold text-slate-900 font-jakarta mb-4">Transmission Successful</h3>
                   <p className="text-slate-500">Our team will review your inquiry and get back to you within 24 hours.</p>
                   <button 
                     onClick={() => setSubmitted(false)}
                     className="mt-8 text-brand-600 font-bold text-sm hover:underline"
                   >
                     Send another message
                   </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Full Name</label>
                    <input 
                      required
                      type="text" 
                      placeholder="John Doe" 
                      className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all font-medium text-slate-900" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Work Email</label>
                    <input 
                      required
                      type="email" 
                      placeholder="john@company.com" 
                      className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all font-medium text-slate-900" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Implementation Scope</label>
                    <textarea 
                      required
                      rows={4}
                      placeholder="Tell us about your verification needs..." 
                      className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all font-medium text-slate-900 resize-none" 
                    />
                  </div>
                  <button 
                    disabled={isSubmitting}
                    className="w-full py-5 bg-brand-600 text-white font-bold rounded-2xl hover:bg-brand-700 hover:shadow-xl hover:shadow-brand-500/20 transition-all flex items-center justify-center gap-3 active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed group"
                  >
                    {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />}
                    Initiate Deployment
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
