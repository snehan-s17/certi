'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  UserPlus, 
  ArrowRight, 
  Cpu, 
  UploadCloud, 
  Fingerprint, 
  FileText, 
  QrCode, 
  Award, 
  Download, 
  Sparkles, 
  ShieldCheck, 
  Lock, 
  ChevronRight, 
  LayoutDashboard, 
  Activity, 
  RefreshCw,
  FolderLock,
  Eye,
  CheckCircle2,
  AlertTriangle,
  Flame
} from 'lucide-react';
import Link from 'next/link';

// Detailed Step type interface
interface WorkflowStep {
  id: number;
  badge: string;
  title: string;
  description: string;
  icon: React.ComponentType<any>;
  themeColor: string;
}

const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    id: 1,
    badge: "01. REGISTRATION",
    title: "Login or Create Account",
    description: "Access your secure AI-powered verification workspace.",
    icon: UserPlus,
    themeColor: "from-brand-500 to-blue-500"
  },
  {
    id: 2,
    badge: "02. SECURITY HUB",
    title: "Open Verification Dashboard",
    description: "Enter the intelligent certificate verification environment.",
    icon: LayoutDashboard,
    themeColor: "from-indigo-500 to-purple-500"
  },
  {
    id: 3,
    badge: "03. FILE SELECTION",
    title: "Upload Certificate",
    description: "Upload PDF, JPG, or PNG certificate files securely.",
    icon: UploadCloud,
    themeColor: "from-teal-500 to-brand-500"
  },
  {
    id: 4,
    badge: "04. DEEP FOREST ENGINE",
    title: "AI Analysis & OCR Processing",
    description: "CertiGuard AI scans certificate text, QR codes, metadata, and visual inconsistencies.",
    icon: Cpu,
    themeColor: "from-amber-500 to-rose-500"
  },
  {
    id: 5,
    badge: "05. THE VERDICT",
    title: "View Verification Result",
    description: "Receive AI-generated authenticity results with confidence score.",
    icon: ShieldCheck,
    themeColor: "from-emerald-500 to-teal-500"
  },
  {
    id: 6,
    badge: "06. FILE OUTPUT",
    title: "Download Verification Report",
    description: "Download the detailed verification report securely.",
    icon: Download,
    themeColor: "from-purple-600 to-brand-500"
  }
];

export default function HowToUse() {
  // Mock interactive state triggers
  const [ocrProgress, setOcrProgress] = useState(0);
  const [ocrActive, setOcrActive] = useState(false);
  const [ocrFields, setOcrFields] = useState<{ label: string; value: string }[]>([]);
  const [scoreVal, setScoreVal] = useState(0);
  const [passkeyInput, setPasskeyInput] = useState("••••••••••••••••");
  const [uploadedFile, setUploadedFile] = useState<string | null>(null);
  const [downloadProgress, setDownloadProgress] = useState<'idle' | 'generating' | 'saved'>('idle');

  // Trigger continuous auto-scan simulation for OCR dashboard
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (ocrActive) {
      interval = setInterval(() => {
        setOcrProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setOcrActive(false);
            return 100;
          }
          return prev + 10;
        });
      }, 350);
    }
    return () => clearInterval(interval);
  }, [ocrActive]);

  // Simulate verification counter ticks
  useEffect(() => {
    const timeout = setTimeout(() => {
      let count = 0;
      const tick = setInterval(() => {
        count += 2;
        if (count >= 99) {
          setScoreVal(99.8);
          clearInterval(tick);
        } else {
          setScoreVal(count);
        }
      }, 20);
      return () => clearInterval(tick);
    }, 1200);
    return () => clearTimeout(timeout);
  }, []);

  const startOcrSimulation = () => {
    setOcrProgress(0);
    setOcrActive(true);
    setOcrFields([
      { label: "INSTITUTION", value: "Stanford University Dept of CS" },
      { label: "ACADEMIC HOLDER", value: "Snehan K." },
      { label: "REGISTRY ID", value: "ST-88C94B-CS" },
      { label: "METADATA SEAL", value: "Solana Block ID verified" }
    ]);
  };

  return (
    <div className="py-20 px-6 max-w-6xl mx-auto font-jakarta relative overflow-hidden bg-white min-h-screen">
      
      {/* Visual background atmospheric elements */}
      <div className="absolute top-0 left-12 w-[600px] h-[600px] bg-brand-500/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[450px] h-[450px] bg-purple-500/5 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/3 w-80 h-80 bg-blue-500/5 rounded-full blur-[140px] pointer-events-none" />

      {/* ⚡ PAGE TITLE SECTION */}
      <div className="text-center max-w-3xl mx-auto mb-28 relative z-10">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 bg-brand-50 text-brand-600 text-xs font-black uppercase tracking-widest rounded-full border border-brand-200/40 mb-6"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Interactive Onboarding Protocol</span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-4xl md:text-6xl font-black text-slate-900 tracking-tight leading-none mb-6 font-jakarta"
        >
          How <span className="text-gradient bg-clip-text text-transparent bg-gradient-to-r from-brand-600 to-indigo-600">CertiGuard AI</span> Works
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="text-slate-500 text-lg md:text-xl font-medium leading-relaxed font-jakarta max-w-2xl mx-auto"
        >
          A simple AI-powered workflow for secure certificate verification and forgery detection.
        </motion.p>
      </div>

      {/* 🔄 WORKFLOW TIMELINE SECTION ONLY */}
      <div className="relative max-w-5xl mx-auto">
        
        {/* Absolute Timeline Center Line Connector (Only active on desktop) */}
        <div className="absolute hidden md:block left-1/2 -translate-x-1/2 top-4 bottom-12 w-1 bg-gradient-to-b from-brand-300 via-blue-300 to-indigo-200 opacity-60">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-brand-500 shadow-[0_0_12px_rgba(0,225,171,0.5)] animate-pulse" />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-indigo-500 shadow-[0_0_12px_rgba(99,102,241,0.5)]" />
        </div>

        {/* Layout stack of the 6 steps */}
        <div className="space-y-24 relative z-10">
          {WORKFLOW_STEPS.map((step, index) => {
            const IconComponent = step.icon;
            const isLeft = index % 2 === 0;

            return (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className={`flex flex-col md:flex-row items-stretch gap-12 relative w-full ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'}`}
              >
                {/* Visual Connector Pulse Dot positioned on top of the central timeline track */}
                <div className="absolute hidden md:flex left-[50%] -translate-x-1/2 top-10 w-9 h-9 rounded-full bg-white border-2 border-slate-100 items-center justify-center shadow-lg hover:scale-110 transition-transform duration-300 z-20">
                  <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${step.themeColor} animate-pulse`} />
                </div>

                {/* Left side / Right side info Card (Glassmorphism card detailing info) */}
                <div className="w-full md:w-[46%] flex flex-col justify-center">
                  <div className="glass rounded-[2rem] border border-slate-100 hover:border-brand-200/50 p-8 md:p-10 text-left transition-all duration-350 hover:shadow-2xl hover:-translate-y-1 relative group bg-gradient-to-b from-white to-slate-50/20 overflow-hidden">
                    {/* Tiny neon edge gradient on hover */}
                    <div className={`absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r ${step.themeColor} opacity-70`} />
                    
                    <div className="flex items-center gap-4 mb-6">
                      <div className={`p-3.5 bg-slate-900 text-white rounded-2xl flex items-center justify-center shadow-md shadow-slate-900/10`}>
                        <IconComponent className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-[10px] font-mono font-extrabold tracking-widest text-[#acabaa] block">{step.badge}</span>
                        <div className="text-[11px] font-mono text-brand-600 font-extrabold mt-0.5">SEQUENCE PARTITION 0{step.id}</div>
                      </div>
                    </div>

                    <h3 className="text-2xl font-black text-slate-900 tracking-tight leading-snug mb-3 font-jakarta">
                      {step.title}
                    </h3>
                    
                    <p className="text-slate-500 text-sm font-medium leading-relaxed font-jakarta">
                      {step.description}
                    </p>

                    <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between text-[11px] font-mono text-slate-400 font-bold">
                      <span className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-500 animate-ping" />
                        SECURED ACTION ITEM
                      </span>
                      <span className="text-slate-500 flex items-center gap-1 hover:text-brand-600 transition-colors">
                        Ready
                        <ChevronRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </div>

                {/* Left side / Right side Interactive Mockup Card */}
                <div className="w-full md:w-[46%] flex items-center justify-center">
                  <div className="w-full glass rounded-[2.2rem] border border-slate-100 p-8 shadow-xl relative min-h-[300px] flex items-center justify-center bg-white overflow-hidden group/visual">
                    {/* Aesthetic back glow aura corresponding to step colors */}
                    <div className={`absolute -inset-10 bg-gradient-to-tr ${step.themeColor} opacity-[0.03] blur-2xl rounded-full pointer-events-none`} />

                    {/* DYNAMIC MOCKUP ACCORDING TO EACH STEP SPECIFIED */}
                    
                    {/* STEP 1: LOGIN/REGISTER PREVIEW */}
                    {step.id === 1 && (
                      <div className="w-full max-w-xs bg-slate-900 text-left text-white rounded-2xl border border-white/10 p-5 shadow-2xl relative overflow-hidden">
                        <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-brand-500 to-indigo-500" />
                        <div className="flex justify-between items-center mb-4">
                          <span className="text-[9px] font-mono font-extrabold text-brand-400 uppercase tracking-wider">CertiGuard Authentication Secure Gate</span>
                          <Lock className="w-3.5 h-3.5 text-slate-400" />
                        </div>
                        <div className="space-y-3.5">
                          <div>
                            <label className="text-[8px] font-mono font-extrabold text-slate-400 uppercase tracking-widest block mb-1">Secure User Identity Node</label>
                            <div className="w-full h-9 bg-white/5 border border-white/10 rounded-xl flex items-center px-3.5 text-xs text-slate-100 font-medium">
                              snehansk.007@gmail.com
                            </div>
                          </div>
                          <div>
                            <label className="text-[8px] font-mono font-extrabold text-slate-400 uppercase tracking-widest block mb-1">Passkey Credentials Hash</label>
                            <input
                              type="password"
                              className="w-full h-9 bg-white/5 border border-white/10 rounded-xl px-3.5 text-xs text-slate-300 focus:outline-none focus:border-brand-400"
                              value={passkeyInput}
                              onChange={(e) => setPasskeyInput(e.target.value)}
                            />
                          </div>
                          <div className="pt-2">
                            <Link href="/login" className="w-full h-10 bg-brand-500 hover:bg-brand-600 text-slate-900 font-extrabold text-xs uppercase tracking-wider rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer">
                              <Fingerprint className="w-4 h-4" />
                              <span>Authorize Drive Lock</span>
                            </Link>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* STEP 2: DASHBOARD PREVIEW */}
                    {step.id === 2 && (
                      <div className="w-full max-w-sm bg-slate-50 border border-slate-150 rounded-2xl p-5 text-left font-sans space-y-4">
                        <div className="flex items-center justify-between border-b border-slate-200 pb-2.5">
                          <div className="flex items-center gap-2">
                            <div className="w-7 h-7 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600">
                              <LayoutDashboard className="w-4 h-4" />
                            </div>
                            <span className="text-xs font-black text-slate-800 tracking-tight block">Workspace Node Drive</span>
                          </div>
                          <span className="px-2 py-0.5 bg-green-50 text-green-600 border border-green-200 text-[8px] font-mono font-black rounded-full animate-pulse">ACTIVE ONLINE</span>
                        </div>
                        <div className="grid grid-cols-2 gap-3.5">
                          <div className="p-3 bg-white border border-slate-100 rounded-xl">
                            <span className="text-[7.5px] font-mono text-[#acabaa] font-bold block uppercase">VERIFIED DATABASE FILES</span>
                            <span className="text-base font-extrabold text-slate-800 mt-1 block">12 Documents</span>
                          </div>
                          <div className="p-3 bg-white border border-slate-100 rounded-xl">
                            <span className="text-[7.5px] font-mono text-[#acabaa] font-bold block uppercase">PENDING FRAUD CHECKS</span>
                            <span className="text-base font-extrabold text-slate-800 mt-1 block">0 Holds</span>
                          </div>
                        </div>
                        <div className="p-2.5 bg-white border border-slate-100 rounded-xl flex items-center justify-between text-[10px] text-indigo-700 font-bold">
                          <span className="flex items-center gap-2">
                            <Activity className="w-4 h-4 text-indigo-500" />
                            <span>System audit diagnostics ledger: Clear</span>
                          </span>
                        </div>
                      </div>
                    )}

                    {/* STEP 3: UPLOAD CERTIFICATE */}
                    {step.id === 3 && (
                      <div className="w-full max-w-xs border-2 border-dashed border-slate-350 hover:border-brand-400 rounded-2xl p-6 text-center duration-300 transition-colors relative bg-slate-50/50 Group overflow-hidden cursor-pointer">
                        <div className="w-12 h-12 bg-white rounded-full border border-slate-100 flex items-center justify-center shadow-sm mx-auto mb-3">
                          <UploadCloud className="w-5 h-5 text-brand-600 animate-bounce" />
                        </div>
                        <h4 className="text-xs font-extrabold text-slate-800 mb-0.5">Drop Certificate Digital File</h4>
                        <p className="text-[10px] text-[#acabaa] font-semibold mb-3">PDF, JPEG, or PNG up to 10MB limit</p>
                        
                        <div className="inline-block px-3.5 py-1.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-[9px] uppercase tracking-wider rounded-lg shadow-sm">
                          Browse Local Directory
                        </div>

                        {/* Overlapping small verified file badge */}
                        <div className="absolute -bottom-2 -right-2 bg-white border border-slate-100 rounded-xl p-2 flex items-center gap-2 shadow-lg scale-90">
                          <div className="w-6 h-8 bg-brand-500 rounded text-slate-900 text-[7px] font-extrabold flex items-center justify-center">PDF</div>
                          <div className="text-left leading-none">
                            <p className="text-[9px] font-extrabold text-slate-800">diploma.pdf</p>
                            <p className="text-[7px] font-mono text-slate-400">1.4 MB</p>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* STEP 4: AI ANALYSIS SCANNER */}
                    {step.id === 4 && (
                      <div className="w-full max-w-xs bg-slate-950 border border-white/10 rounded-2xl p-5 text-white text-left relative overflow-hidden min-h-[220px] flex flex-col justify-between shadow-2xl">
                        
                        {/* Interactive Scan Line Sweeping Beam Effect */}
                        <div className="absolute inset-x-0 h-0.5 bg-brand-400 shadow-[0_0_12px_#00e1ab] animate-sweep z-10" />

                        <div className="flex justify-between items-center border-b border-white/5 pb-2">
                          <span className="text-[8px] font-mono text-brand-400 font-extrabold uppercase flex items-center gap-1.5">
                            <Cpu className="w-3.5 h-3.5 animate-spin-slow" />
                            <span>FORENSIC MACHINE SCAN</span>
                          </span>
                          {!ocrActive && (
                            <button 
                              onClick={startOcrSimulation}
                              className="px-2.5 py-1 bg-brand-500 text-slate-900 font-extrabold text-[8px] rounded uppercase tracking-wider cursor-pointer"
                            >
                              Launch Scan Trace
                            </button>
                          )}
                        </div>

                        <div className="space-y-1.5 my-3 relative py-2">
                          {ocrFields.length === 0 ? (
                            <div className="h-28 flex flex-col items-center justify-center text-center">
                              <QrCode className="w-8 h-8 text-white/20 mb-2 animate-pulse" />
                              <p className="text-[9px] text-slate-500 max-w-[160px] leading-relaxed">
                                Press &ldquo;Launch Scan Trace&rdquo; to test visual alteration and seal mismatch fields.
                              </p>
                            </div>
                          ) : (
                            <div className="space-y-1.5 max-h-[120px] overflow-y-auto pr-1">
                              <div className="flex items-center gap-1.5 text-[8px] font-mono text-brand-400 animate-pulse">
                                <span>Matrix Check: {ocrProgress}% Finished</span>
                              </div>
                              {ocrFields.map((field, idx) => (
                                <div key={idx} className="bg-white/5 border border-white/10 rounded p-1.5 flex items-center justify-between text-[9px] font-mono text-slate-200">
                                  <span>{field.label}</span>
                                  <span className="text-green-400 font-semibold">{field.value}</span>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>

                        <div className="border-t border-white/5 pt-2 text-[8px] font-mono text-slate-400 flex justify-between">
                          <span>OCR MATRIX ENGINE</span>
                          <span className="text-green-400 font-black">STAMP OK</span>
                        </div>
                      </div>
                    )}

                    {/* STEP 5: VIEW RESULTS */}
                    {step.id === 5 && (
                      <div className="w-full max-w-xs bg-slate-900 text-white rounded-2xl border border-white/10 p-5 text-left relative overflow-hidden flex flex-col justify-between min-h-[200px] shadow-2xl">
                        <div className="absolute top-0 right-0 w-16 h-16 bg-brand-500/10 rounded-full blur-xl pointer-events-none" />
                        
                        <div>
                          <div className="flex justify-between items-center mb-4 border-b border-white/5 pb-2">
                            <span className="text-[8px] font-mono text-brand-400 font-bold uppercase">Confidence Result Checklist</span>
                            <span className="px-1.5 py-0.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/25 rounded text-[8px] font-extrabold">AUTHENTIC CERTIFICATE</span>
                          </div>

                          <div className="flex items-center justify-between my-2">
                            <div>
                              <h5 className="text-xs font-extrabold text-white leading-tight">Authenticity Ledger Matching</h5>
                              <p className="text-[8px] text-slate-400 mt-0.5 font-mono">HASH: sol:tx_8f9C92bf7e44ba22c1b</p>
                            </div>
                            <div className="text-right">
                              <span className="text-[20px] font-black text-brand-400 leading-none block">{scoreVal}%</span>
                              <span className="text-[8px] font-mono text-emerald-400">Match Accuracy</span>
                            </div>
                          </div>
                        </div>

                        <div className="mt-4 space-y-1 text-[9px] font-mono text-slate-350">
                          <p className="flex justify-between border-b border-white/5 pb-1"><span>Signatures scanned:</span> <span className="text-green-400 font-extrabold">OK</span></p>
                          <p className="flex justify-between border-b border-white/5 pb-1"><span>Pixel modification checks:</span> <span className="text-green-400 font-extrabold">0% Alterations</span></p>
                          <p className="flex justify-between font-bold"><span>Solana Register:</span> <span className="text-brand-400">VALID CHRONOLOGY</span></p>
                        </div>
                      </div>
                    )}

                    {/* STEP 6: DOWNLOAD DETAILED REPORT */}
                    {step.id === 6 && (
                      <div className="w-full max-w-xs text-left bg-white border border-slate-150 rounded-2xl p-5 shadow-lg relative flex flex-col justify-between min-h-[190px]">
                        <div>
                          <div className="flex justify-between items-center mb-3">
                            <div className="p-2 bg-indigo-50 border border-indigo-100 rounded-lg text-indigo-600">
                              <Award className="w-4 h-4" />
                            </div>
                            <span className="text-[8px] font-mono text-slate-400 font-bold uppercase tracking-wider">OFFICIAL AUDIT AUDITOR REPORT</span>
                          </div>
                          <div className="space-y-1.5 mb-4">
                            <h4 className="text-xs font-black text-slate-800">Verification Certification Seal</h4>
                            <p className="text-[8px] text-[#acabaa] font-mono uppercase">ID: CERT-M-998C</p>
                          </div>
                          <div className="space-y-1 text-[9px] text-slate-500 font-mono">
                            <p className="flex justify-between border-b border-slate-50 pb-1"><span>Document class:</span> <span className="text-slate-800 font-bold">Postgraduate Master</span></p>
                            <p className="flex justify-between"><span>Audit timestamp:</span> <span className="text-slate-800">2026-05-23 UT</span></p>
                          </div>
                        </div>

                        <div className="pt-4">
                          <button
                            onClick={() => {
                              setDownloadProgress('generating');
                              setTimeout(() => setDownloadProgress('saved'), 1500);
                            }}
                            className="w-full py-2 bg-slate-900 hover:bg-slate-800 text-white font-extrabold uppercase tracking-wider text-[9px] rounded-xl flex items-center justify-center gap-1.5 shadow-sm cursor-pointer"
                          >
                            <Download className="w-3.5 h-3.5 text-brand-400" />
                            <span>
                              {downloadProgress === 'idle' && "Download verification Report"}
                              {downloadProgress === 'generating' && "Packaging secure PDF..."}
                              {downloadProgress === 'saved' && "Saved Report PDF successfully!"}
                            </span>
                          </button>
                        </div>
                      </div>
                    )}

                  </div>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>

      {/* MINIMAL BOTTOM NAVIGATION COMPONENT RETURN ONLY */}
      <div className="mt-28 pt-8 border-t border-slate-100 text-center relative z-10">
        <div className="flex items-center justify-center gap-6">
          <Link
            href="/"
            className="text-xs font-black uppercase tracking-widest text-[#acabaa] hover:text-brand-650 transition-colors inline-flex items-center gap-1.5"
          >
            <span>Return to Landing page</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <span className="text-[#acabaa]/20">|</span>
          <Link
            href="/certificate-holder"
            className="text-xs font-black uppercase tracking-widest text-slate-850 hover:text-indigo-600 transition-colors inline-flex items-center gap-1.5"
          >
            <span>Open secure credentials vault</span>
            <FolderLock className="w-3.5 h-3.5 text-brand-500" />
          </Link>
        </div>
      </div>

    </div>
  );
}
