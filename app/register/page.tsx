'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Shield, 
  User, 
  Mail, 
  Phone, 
  Globe, 
  Lock, 
  Eye, 
  EyeOff, 
  ChevronRight, 
  ChevronLeft, 
  Check, 
  AlertCircle,
  Loader2,
  Sparkles,
  ScanLine,
  Fingerprint,
  Zap,
  ArrowRight,
  Search,
  ChevronDown
} from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/AuthContext';

const countries = [
// ... (keep countries)
  { name: 'India', code: 'IN', dial: '+91', flag: '🇮🇳' },
  { name: 'United States', code: 'US', dial: '+1', flag: '🇺🇸' },
  { name: 'United Kingdom', code: 'GB', dial: '+44', flag: '🇬🇧' },
  { name: 'Canada', code: 'CA', dial: '+1', flag: '🇨🇦' },
  { name: 'Australia', code: 'AU', dial: '+61', flag: '🇦🇺' },
  { name: 'Germany', code: 'DE', dial: '+49', flag: '🇩🇪' },
  { name: 'France', code: 'FR', dial: '+33', flag: '🇫🇷' },
  { name: 'Japan', code: 'JP', dial: '+81', flag: '🇯🇵' },
  { name: 'Singapore', code: 'SG', dial: '+65', flag: '🇸🇬' },
  { name: 'United Arab Emirates', code: 'AE', dial: '+971', flag: '🇦🇪' },
];

const PasswordStrength = ({ password }: { password: string }) => {
  const checks = [
    { label: '8+ Characters', met: password.length >= 8 },
    { label: 'Upper & Lower case', met: /[a-z]/.test(password) && /[A-Z]/.test(password) },
    { label: 'Numbers', met: /\d/.test(password) },
    { label: 'Special Chars', met: /[^A-Za-z0-9]/.test(password) },
  ];

  const strength = checks.filter(c => c.met).length;
  const colors = ['bg-slate-100', 'bg-red-400', 'bg-orange-400', 'bg-yellow-400', 'bg-brand-500'];

  return (
    <div className="space-y-4">
      <div className="flex gap-1.5 h-1 w-full bg-slate-100 rounded-full overflow-hidden">
        {[1, 2, 3, 4].map((i) => (
          <div 
            key={i} 
            className={`flex-1 transition-all duration-500 ${i <= strength ? colors[strength] : 'bg-slate-100'}`} 
          />
        ))}
      </div>
      <div className="grid grid-cols-2 gap-y-2">
        {checks.map((check, i) => (
          <div key={i} className="flex items-center gap-2">
            <div className={`w-4 h-4 rounded-full flex items-center justify-center transition-colors ${check.met ? 'bg-brand-50 text-brand-600' : 'bg-slate-50 text-slate-300'}`}>
              <Check className={`w-2.5 h-2.5 ${check.met ? 'opacity-100' : 'opacity-0'}`} />
            </div>
            <span className={`text-[10px] font-bold uppercase tracking-wider ${check.met ? 'text-slate-700' : 'text-slate-400'}`}>
              {check.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default function RegisterPage() {
  const router = useRouter();
  const { register, isLoading: isAuthLoading } = useAuth();
  const [step, setStep] = useState(1);
  const [internalLoading, setInternalLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [phoneError, setPhoneError] = useState('');
  
  const isLoading = internalLoading || isAuthLoading;

  // ... (keep state)
  const [isCountryOpen, setIsCountryOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    country: countries[0], // Defaults to India
    password: '',
    confirmPassword: '',
  });

  const filteredCountries = countries.filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    c.dial.includes(searchQuery)
  );

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsCountryOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleNext = () => setStep(2);
  const handleBack = () => setStep(1);

  const handlePhoneChange = (val: string) => {
    // Only numeric validation
    if (val === '' || /^[0-9]+$/.test(val)) {
      setFormData({...formData, phone: val});
      setPhoneError('');
    } else {
      setPhoneError('Only numeric values are allowed.');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) {
      handleNext();
      return;
    }
    setInternalLoading(true);
    try {
      await register(formData.email, formData.fullName, formData.password);
      setIsSuccess(true);
    } catch (error) {
      console.error(error);
      setInternalLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-white flex overflow-hidden font-jakarta text-slate-900">
      {/* Left Side: Dynamic Branding */}
      <div className="hidden lg:flex lg:w-2/5 bg-slate-900 relative items-center justify-center overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#8b5cf6 0.5px, transparent 0.5px)', backgroundSize: '30px 30px' }} />
        
        <motion.div 
          animate={{ scale: [1, 1.2, 1], rotate: [0, 5, 0] }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute w-[80%] h-[80%] bg-brand-500/20 blur-[120px] rounded-full"
        />

          <div className="relative z-10 p-12 text-left">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="w-20 h-20 bg-white/10 rounded-2xl border border-white/20 flex items-center justify-center mb-8 backdrop-blur-xl"
            >
              <Shield className="w-10 h-10 text-brand-400" />
            </motion.div>
            <h2 className="text-4xl font-black text-white mb-4 tracking-tight">AI-Powered Certificate Verification Begins Here</h2>
            <p className="text-slate-400 leading-relaxed max-w-md">
              Join the intelligent certificate verification platform powered by OCR, Computer Vision, and Machine Learning technologies.
            </p>
            
            <div className="mt-12 space-y-5">
               {[
                 { 
                   icon: ScanLine, 
                   title: 'OCR Text Analysis', 
                   desc: 'Extract and validate certificate information using advanced OCR technology.' 
                 },
                 { 
                   icon: Fingerprint, 
                   title: 'AI Forgery Detection', 
                   desc: 'Detect manipulated and fake certificates using intelligent AI analysis.' 
                 },
                 { 
                   icon: Zap, 
                   title: 'Real-Time Verification', 
                   desc: 'Get instant authenticity results with confidence scores and verification insights.' 
                 }
               ].map((feat, i) => (
                 <motion.div 
                   key={i}
                   initial={{ x: -20, opacity: 0 }}
                   animate={{ x: 0, opacity: 1 }}
                   transition={{ delay: 0.2 + i * 0.1 }}
                   className="flex items-start gap-4 bg-white/5 border border-white/10 p-5 rounded-3xl backdrop-blur-md group hover:bg-white/10 transition-colors"
                 >
                   <div className="w-10 h-10 bg-brand-500/20 rounded-xl flex items-center justify-center shrink-0">
                    <feat.icon className="w-5 h-5 text-brand-400" />
                   </div>
                   <div>
                     <h4 className="text-sm font-black text-white tracking-wide mb-1 uppercase tracking-widest">{feat.title}</h4>
                     <p className="text-xs text-slate-400 leading-relaxed">{feat.desc}</p>
                   </div>
                 </motion.div>
               ))}
            </div>
          </div>
      </div>

      {/* Right Side: Step-Based Form */}
      <div className="w-full lg:w-3/5 flex flex-col items-center justify-center p-8 relative">
        <AnimatePresence mode="wait">
          {isSuccess ? (
            <motion.div
              key="success"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-center max-w-md"
            >
              <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-8 text-green-500 border border-green-100 shadow-xl shadow-green-500/10">
                <Check className="w-12 h-12" />
              </div>
              <h2 className="text-4xl font-extrabold text-slate-900 mb-4">You&apos;re All Set!</h2>
              <p className="text-slate-500 mb-8">
                Your CertiGuard AI account has been created successfully. Redirecting you to login...
              </p>
              <div className="w-full bg-slate-100 h-1 rounded-full overflow-hidden">
                <motion.div initial={{ width: 0 }} animate={{ width: '100%' }} transition={{ duration: 3 }} className="h-full bg-brand-500" />
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="form"
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -20, opacity: 0 }}
              className="w-full max-w-xl"
            >
              {/* Step Indicators */}
              <div className="flex items-center gap-4 mb-12">
                {[1, 2].map((s) => (
                  <div key={s} className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold transition-all ${step >= s ? 'bg-brand-600 text-white shadow-lg shadow-brand-500/30' : 'bg-slate-100 text-slate-400'}`}>
                      {step > s ? <Check className="w-5 h-5" /> : s}
                    </div>
                    {s === 1 && <div className={`w-8 h-1 rounded-full ${step > 1 ? 'bg-brand-600' : 'bg-slate-100'}`} />}
                  </div>
                ))}
              </div>

              <div className="mb-10 text-left w-full">
                <h1 className="text-4xl font-extrabold text-slate-900 mb-3 tracking-tight">
                  {step === 1 ? 'Personal Details' : 'Account Security'}
                </h1>
                <p className="text-slate-500">
                  {step === 1 ? 'Let’s start with the basics to get you verified.' : 'Protect your account with a high-integrity password.'}
                </p>
              </div>

              <form onSubmit={step === 1 ? (e) => { e.preventDefault(); handleNext(); } : handleSubmit} className="space-y-6 w-full">
                {step === 1 ? (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Full Name</label>
                        <div className="relative group">
                          <User className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-brand-500 transition-colors" />
                          <input 
                            required
                            type="text"
                            placeholder="John Doe"
                            value={formData.fullName}
                            onChange={e => setFormData({...formData, fullName: e.target.value})}
                            className="w-full pl-14 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 transition-all font-medium text-slate-900 group-hover:bg-white" 
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
                        <div className="relative group">
                          <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-brand-500 transition-colors" />
                          <input 
                            required
                            type="email"
                            placeholder="john@company.com"
                            value={formData.email}
                            onChange={e => setFormData({...formData, email: e.target.value})}
                            className="w-full pl-14 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 transition-all font-medium text-slate-900 group-hover:bg-white" 
                          />
                        </div>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Searchable Country Selector */}
                      <div className="space-y-2 relative" ref={dropdownRef}>
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Country</label>
                        <div 
                          onClick={() => setIsCountryOpen(!isCountryOpen)}
                          className="relative group cursor-pointer"
                        >
                          <Globe className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-brand-500 transition-colors" />
                          <div className="w-full pl-14 pr-12 py-4 bg-slate-50 border border-slate-100 rounded-2xl transition-all font-medium text-slate-900 group-hover:bg-white flex items-center gap-2">
                             <span>{formData.country.flag}</span>
                             <span>{formData.country.name}</span>
                          </div>
                          <ChevronDown className={`absolute right-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 transition-transform duration-300 ${isCountryOpen ? 'rotate-180' : ''}`} />
                        </div>

                        <AnimatePresence>
                          {isCountryOpen && (
                            <motion.div
                              initial={{ opacity: 0, y: 10, scale: 0.95 }}
                              animate={{ opacity: 1, y: 0, scale: 1 }}
                              exit={{ opacity: 0, y: 10, scale: 0.95 }}
                              className="absolute z-50 top-full left-0 right-0 mt-2 bg-white border border-slate-100 rounded-2xl shadow-2xl overflow-hidden backdrop-blur-xl"
                            >
                               <div className="p-3 border-b border-slate-50">
                                 <div className="relative">
                                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                    <input 
                                      type="text"
                                      placeholder="Search countries..."
                                      value={searchQuery}
                                      onChange={e => setSearchQuery(e.target.value)}
                                      autoFocus
                                      className="w-full pl-10 pr-4 py-2 bg-slate-50 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                                    />
                                 </div>
                               </div>
                               <div className="max-h-60 overflow-y-auto custom-scrollbar">
                                  {filteredCountries.map((c) => (
                                    <div 
                                      key={c.code}
                                      onClick={() => {
                                        setFormData({...formData, country: c});
                                        setIsCountryOpen(false);
                                        setSearchQuery('');
                                      }}
                                      className="px-5 py-3 hover:bg-brand-50 cursor-pointer flex items-center justify-between transition-colors group"
                                    >
                                      <div className="flex items-center gap-3">
                                        <span className="text-xl">{c.flag}</span>
                                        <span className="text-sm font-bold text-slate-700 group-hover:text-brand-700">{c.name}</span>
                                      </div>
                                      <span className="text-xs font-black text-slate-400">{c.dial}</span>
                                    </div>
                                  ))}
                                  {filteredCountries.length === 0 && (
                                    <div className="p-8 text-center text-slate-400">
                                       <AlertCircle className="w-8 h-8 mx-auto mb-2 opacity-20" />
                                       <p className="text-xs font-bold uppercase tracking-widest">No Results</p>
                                    </div>
                                  )}
                               </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>

                      {/* Validated Phone Input with Country Code */}
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Contact Number</label>
                        <div className="relative group">
                          <div className="absolute left-5 top-1/2 -translate-y-1/2 flex items-center gap-2 pointer-events-none">
                            <Phone className="w-5 h-5 text-slate-400 group-focus-within:text-brand-500 transition-colors" />
                            <span className="text-sm font-black text-brand-600 border-r border-slate-200 pr-2">{formData.country.dial}</span>
                          </div>
                          <input 
                            required
                            type="tel"
                            inputMode="numeric"
                            placeholder="9876543210"
                            value={formData.phone}
                            onChange={e => handlePhoneChange(e.target.value)}
                            className={`w-full pl-28 pr-6 py-4 bg-slate-50 border rounded-2xl focus:outline-none focus:ring-4 transition-all font-medium text-slate-900 group-hover:bg-white ${
                              phoneError ? 'border-red-400 focus:ring-red-500/10 focus:border-red-500' : 'border-slate-100 focus:ring-brand-500/10 focus:border-brand-500'
                            }`} 
                          />
                        </div>
                        <AnimatePresence>
                          {phoneError && (
                            <motion.p 
                              initial={{ opacity: 0, y: -10 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0 }}
                              className="text-[10px] font-bold text-red-500 ml-1 mt-1"
                            >
                              {phoneError}
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div className="space-y-2 relative group">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Create Password</label>
                      <div className="relative">
                        <Lock className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-brand-500 transition-colors" />
                        <input 
                          required
                          type={showPassword ? 'text' : 'password'}
                          placeholder="••••••••"
                          value={formData.password}
                          onChange={e => setFormData({...formData, password: e.target.value})}
                          className="w-full pl-14 pr-14 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 transition-all font-medium text-slate-900 group-hover:bg-white" 
                        />
                        <button 
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-brand-600 transition-colors"
                        >
                          {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                      </div>
                      
                      <PasswordStrength password={formData.password} />
                      
                      {formData.password.length > 0 && formData.password.length < 8 && (
                        <motion.div initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-2 p-3 bg-brand-50 border border-brand-100 rounded-xl">
                          <AlertCircle className="w-4 h-4 text-brand-500" />
                          <span className="text-[10px] font-bold text-brand-700">AI TIP: Add more characters for high-integrity protection.</span>
                        </motion.div>
                      )}
                    </div>

                    <div className="space-y-2 group">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Confirm Password</label>
                      <div className="relative">
                        <Lock className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-brand-500 transition-colors" />
                        <input 
                          required
                          type="password"
                          placeholder="••••••••"
                          value={formData.confirmPassword}
                          onChange={e => setFormData({...formData, confirmPassword: e.target.value})}
                          className="w-full pl-14 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 transition-all font-medium text-slate-900 group-hover:bg-white" 
                        />
                        {formData.confirmPassword && formData.password !== formData.confirmPassword && (
                           <div className="absolute right-5 top-1/2 -translate-y-1/2 text-red-500">
                             <AlertCircle className="w-5 h-5" />
                           </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex flex-col gap-4">
                  <button
                    disabled={isLoading}
                    type="submit"
                    className="w-full py-5 bg-brand-600 text-white font-black rounded-2xl hover:bg-brand-700 hover:shadow-2xl hover:shadow-brand-500/30 transition-all flex items-center justify-center gap-3 active:scale-[0.98] disabled:opacity-70 group"
                  >
                    {isLoading ? <Loader2 className="w-6 h-6 animate-spin" /> : (
                      <>
                        {step === 1 ? 'Continue' : 'Create Account'}
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                      </>
                    )}
                  </button>
                  
                  {step === 2 && (
                    <button
                      type="button"
                      onClick={handleBack}
                      className="w-full py-5 bg-white text-slate-500 font-bold rounded-2xl hover:bg-slate-50 border border-slate-100 transition-all flex items-center justify-center gap-3 active:scale-[0.98]"
                    >
                      <ChevronLeft className="w-5 h-5" />
                      Go Back
                    </button>
                  )}
                </div>
              </form>

              <div className="mt-12 text-center">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                  Already have an account? <Link href="/login" prefetch={false} className="text-brand-600 hover:underline font-extrabold ml-1">Login</Link>
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}
