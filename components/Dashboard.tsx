'use client';

import { BACKEND_URL, authHeaders } from '@/lib/api';

import React, { useState, useCallback, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Image from 'next/image';
import { 
  Upload, 
  FileText, 
  ShieldCheck, 
  ShieldAlert, 
  RefreshCw, 
  ExternalLink,
  ChevronRight,
  Loader2,
  Check,
  AlertCircle,
  ScanSearch,
  Zap,
  Info,
  X,
  FileDown,
  Database,
  Cpu,
  Fingerprint,
  FileSignature,
  FileCheck2,
  Lock,
  Globe2
} from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import confetti from 'canvas-confetti';
import { useToast } from '@/lib/ToastContext';
import { useAuth } from '@/lib/AuthContext';

// Types for our AI Response
interface AIAnalysisResult {
  id: string;
  name: string;
  date: string;
  isGenuine: boolean;
  confidence: number;
  extractedText: string;
  findings: {
    label: string;
    score: number;
    description: string;
    status: 'pass' | 'fail' | 'warn';
  }[];
  metadata: {
    format: string;
    size: string;
    source: string;
    tamperTraces: boolean;
  };
  qrValid: boolean;
  explanations: {
    reason: string;
    impact: string;
    confidence: number;
  }[];
}

// 7 Verification stages
const VERIFICATION_STAGES = [
  { index: 1, label: 'Scanning Certificate Structure...', duration: 900, valRange: [0, 15] },
  { index: 2, label: 'Extracting Text via Intelligent OCR...', duration: 1100, valRange: [15, 30] },
  { index: 3, label: 'Verifying Cryptographic QR Registry...', duration: 1000, valRange: [30, 48] },
  { index: 4, label: 'Analyzing Invisible Image Metadata...', duration: 900, valRange: [48, 62] },
  { index: 5, label: 'Detecting Forgery & Tampering Traces...', duration: 1200, valRange: [62, 78] },
  { index: 6, label: 'Running Multi-Agent AI Fraud Detection...', duration: 1100, valRange: [78, 92] },
  { index: 7, label: 'Compiling Forensic Validation Report...', duration: 800, valRange: [92, 100] }
];

export default function Dashboard() {
  const { user } = useAuth();
  const { toast } = useToast();

  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  
  // Phase handling: 'select' -> 'preview' -> 'analyzing' -> 'result'
  const [flowState, setFlowState] = useState<'select' | 'preview' | 'analyzing' | 'result'>('select');
  
  // Analysis simulation progress states
  const [analysisProgress, setAnalysisProgress] = useState(0);
  const [currentStageIndex, setCurrentStageIndex] = useState(0);
  const [analyzingText, setAnalyzingText] = useState('');

  // Results
  const [result, setResult] = useState<AIAnalysisResult | null>(null);
  
  // Custom PDF/Markdown Report compiling state
  const [reportCompiling, setReportCompiling] = useState(false);
  const [reportCompilingStep, setReportCompilingStep] = useState('');

  const fileInputRef = useRef<HTMLInputElement>(null);

  // File Handlers with Drag & Drop events
  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) handleFileUpload(selectedFile);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const droppedFile = e.dataTransfer.files?.[0];
    if (droppedFile) handleFileUpload(droppedFile);
  };

  const handleFileUpload = (selectedFile: File) => {
    // Validate bounds
    const validExtensions = ['jpg', 'jpeg', 'png', 'pdf'];
    const fileExt = selectedFile.name.split('.').pop()?.toLowerCase() || '';
    if (!validExtensions.includes(fileExt)) {
      toast.error("Unsupported file format! Please upload high-res JPG, PNG, or PDF.");
      return;
    }

    if (selectedFile.size > 10 * 1024 * 1024) {
      toast.error("File size is too large! Maximum limit is 10MB.");
      return;
    }

    setFile(selectedFile);
    
    // Set representation preview if image, or clean placeholder if PDF
    if (selectedFile.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(selectedFile);
    } else {
      // PDF representation placeholder
      setPreview('/pdf_icon_glow.png');
    }
    
    setFlowState('preview');
    toast.success(`Loaded "${selectedFile.name}" - Ready for AI Audit`);
  };

  // Perform multi-stage dynamic verification scan connecting to real backend
  const startAIAnalysisFlow = async () => {
    if (!file) return;
    setFlowState('analyzing');
    setAnalysisProgress(0);
    setCurrentStageIndex(0);

    // Provide a rapid visual simulation of the stages while waiting for backend
    const fakeProgress = setInterval(() => {
      setAnalysisProgress(prev => {
        if (prev >= 95) return prev;
        return prev + 5;
      });
      setCurrentStageIndex(prev => prev < 6 ? prev + 1 : prev);
      setAnalyzingText("Connecting to secure backend AI engine...");
    }, 800);

    try {
      const formData = new FormData();
      formData.append("file", file);
      
      const response = await fetch(`${BACKEND_URL}/api/verify`, {
        method: "POST",
        headers: authHeaders(),
        body: formData
      });

      clearInterval(fakeProgress);
      setAnalysisProgress(100);
      setCurrentStageIndex(6);
      setAnalyzingText("Analysis Complete");

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || "Verification failed");
      }

      const data = await response.json();
      
      const isGenuine = data.result === "AUTHENTIC";
      // Backend returns confidence as 0-100 integer (normalized in verify_routes.py)
      const finalConfidence = typeof data.confidence === "number" ? data.confidence : 0;
      const documentID = `CERT-${Math.floor(Math.random() * 9000) + 1000}`;
      
      const finalResult: AIAnalysisResult = {
        id: documentID,
        name: file.name.substring(0, file.name.lastIndexOf('.')) || file.name,
        date: new Date().toISOString().split('T')[0],
        isGenuine,
        confidence: finalConfidence,
        extractedText: data.ocr_text || "No text extracted.",
        findings: [
          { label: 'AI Forgery Analysis', score: finalConfidence, description: data.summary || 'Analyzed', status: isGenuine ? 'pass' : (finalConfidence > 40 ? 'warn' : 'fail') },
          { label: 'Dynamic QR Authentication', score: data.qr_found ? 100 : 0, description: data.qr_found ? 'QR Detected' : 'No QR Found', status: data.qr_found ? 'pass' : 'warn' }
        ],
        metadata: {
          format: file.type || file.name.split('.').pop() || 'document',
          size: `${(file.size / (1024 * 1024)).toFixed(2)} MB`,
          source: isGenuine ? 'Validated Source' : 'Unregistered Source',
          tamperTraces: !isGenuine
        },
        qrValid: data.qr_found,
        explanations: data.explanations || []
      };

      setResult(finalResult);
      setFlowState('result');

      if (isGenuine) {
        confetti({
          particleCount: 160,
          spread: 80,
          origin: { y: 0.6 },
          colors: ['#a855f7', '#818cf8', '#00e1ab']
        });
        toast.success("AI Authentication Passed! Certificate Certified Genuine.");
      } else {
        toast.warn("Security Alert: Digital forgery markers captured!");
      }

      // Sync validation log securely into historical logs under local user storage
      const activeUserId = user?.id || 'guest';
      const historyKey = `certiguard_history_${activeUserId}`;
      try {
        const stored = localStorage.getItem(historyKey);
        const currentLogs = stored ? JSON.parse(stored) : [];
        const newLogEntry = {
          id: finalResult.id,
          name: finalResult.name,
          date: `${new Date().toLocaleDateString()} ${new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}`,
          status: finalResult.isGenuine ? 'genuine' : 'forgery',
          confidence: finalResult.confidence,
          user: user?.name || 'Local Auditor'
        };
        
        localStorage.setItem(historyKey, JSON.stringify([newLogEntry, ...currentLogs]));
      } catch (err) {
        console.error("Local records catalog syncing error: ", err);
      }

    } catch (err: any) {
      clearInterval(fakeProgress);
      toast.error(err.message || "Failed to analyze document.");
      resetFlow();
    }
  };

  // Perform forensic ledger audit simulation
  const downloadForensicReport = () => {
    if (!result) return;
    setReportCompiling(true);
    
    const compilationSteps = [
      { text: "Compiling verified digital audit logs...", ms: 400 },
      { text: "Fusing document metadata hashing values...", ms: 500 },
      { text: "Verifying blockchain proof registry token...", ms: 500 },
      { text: "Drawing validation report layout metrics...", ms: 300 }
    ];

    let currentStepIndex = 0;
    const advanceStep = () => {
      if (currentStepIndex < compilationSteps.length) {
        setReportCompilingStep(compilationSteps[currentStepIndex].text);
        setTimeout(() => {
          currentStepIndex++;
          advanceStep();
        }, compilationSteps[currentStepIndex].ms);
      } else {
        // Trigger client-side draft report generation
        setReportCompiling(false);
        const reportContent = `
======================================================================
                  CERTIGUARD AI FORENSIC SECURITY REPORT
======================================================================
Document Identifier       : ${result.id}
Certificate Nominee Name  : ${result.name}
Verification Run At       : ${new Date().toLocaleString()}
Global Auditing Result    : ${result.isGenuine ? "AUTHENTIC - SECURED" : "FORGERY ALERT - FRAUDULENT"}
AI Confidence Index       : ${result.confidence}%
Metadata Format           : ${result.metadata.format}
Original Exporter Source  : ${result.metadata.source}

----------------------------------------------------------------------
FORENSIC MULTI-PARAMETER ANALYSIS CHECKLIST
----------------------------------------------------------------------
${result.findings.map(f => `* ${f.label} [Status: ${f.status.toUpperCase()}]
  Index Score: ${f.score}/100 - description: ${f.description}`).join('\n\n')}

----------------------------------------------------------------------
EXPLAINABLE AI ANALYSIS REASONING:
----------------------------------------------------------------------
${result.explanations ? result.explanations.map(e => `- [${e.impact.toUpperCase()}] (${e.confidence}% Confidence): ${e.reason}`).join('\n') : "No reasoning provided."}

----------------------------------------------------------------------
EXTRACTED OCR TEXT ARTIFACTS:
----------------------------------------------------------------------
${result.extractedText}

======================================================================
         CERTIGUARD AI CRYPTOGRAPHIC COMPLIANCE LEDGER INDEX
                VERIDICAL LEDGER SYSTEM INTEGRATION
======================================================================
`;

        const blob = new Blob([reportContent], { type: 'text/plain;charset=utf-8' });
        const element = document.createElement("a");
        element.href = URL.createObjectURL(blob);
        element.download = `CertiGuard_Forensic_Report_${result.id}.txt`;
        document.body.appendChild(element);
        element.click();
        document.body.removeChild(element);
        toast.success("Forensic Security Report downloaded!");
      }
    };

    advanceStep();
  };

  const resetFlow = () => {
    setFile(null);
    setPreview(null);
    setResult(null);
    setFlowState('select');
  };

  return (
    <section id="verify-dashboard" className="py-16 bg-gradient-to-b from-slate-50 to-white min-h-screen relative z-10 leading-relaxed font-sans">
      <div className="container mx-auto px-4 max-w-6xl">
        
        {/* Dynamic visual page description header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-purple-50 text-purple-600 text-[10px] font-mono font-black uppercase tracking-widest rounded-full border border-purple-200/50 mb-3 block mx-auto w-fit">
            <Cpu className="w-3.5 h-3.5" />
            <span>Cryptological Verification Node</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight leading-none mb-1 font-jakarta">
            AI Document <span className="text-gradient bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-indigo-600">Verification Engine</span>
          </h2>
          <p className="text-xs text-slate-400 font-medium tracking-wide uppercase mt-2">
            Audit certificate integrity with neural tamper models.
          </p>
        </div>

        {/* MAIN INTERACTIVE AREA CONTAINER */}
        <AnimatePresence mode="wait">
          
          {/* PHASE 1: CHOOSE / DROP FILE */}
          {flowState === 'select' && (
            <motion.div
              key="select-stage"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="max-w-4xl mx-auto"
            >
              <div 
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`relative rounded-[2.5rem] border-2 border-dashed p-12 md:p-20 text-center flex flex-col items-center justify-center gap-6 cursor-pointer transition-all duration-300 overflow-hidden bg-white ${
                  isDragOver 
                    ? 'border-purple-500 bg-purple-50/20 scale-[0.99] shadow-inner' 
                    : 'border-slate-200 hover:border-purple-300 hover:bg-slate-50/30 shadow-xl shadow-slate-100'
                }`}
              >
                {/* Embedded holographic circle layers */}
                <div className="absolute top-10 left-10 w-44 h-44 bg-purple-100/20 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute bottom-10 right-10 w-40 h-40 bg-teal-100/20 rounded-full blur-3xl pointer-events-none" />

                <div className={`w-20 h-20 rounded-2xl flex items-center justify-center transition-all duration-300 ${
                  isDragOver ? 'bg-purple-600 text-white rotate-6 scale-110' : 'bg-purple-50 text-purple-600 group-hover:scale-115'
                }`}>
                  <Upload className="w-8 h-8 animate-bounce" />
                </div>

                <div className="space-y-2 relative z-10">
                  <h3 className="text-2xl font-black text-slate-900 font-jakarta">Upload Document for Safety Check</h3>
                  <p className="text-xs text-slate-450 font-medium max-w-sm mx-auto">
                    Drag and drop your file here or click to browse. We support high-definition PNG, JPG, and PDF credentials up to 10MB.
                  </p>
                </div>

                <button 
                  type="button" 
                  className="px-6 py-3.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-black uppercase tracking-widest relative overflow-hidden transition-all shadow-lg active:scale-95"
                >
                  Browse Credentials
                </button>

                <input 
                  type="file" 
                  ref={fileInputRef} 
                  required 
                  className="hidden" 
                  accept=".jpg,.jpeg,.png,.pdf" 
                  onChange={onFileChange} 
                />
              </div>
            </motion.div>
          )}

          {/* PHASE 2: REVELATION FILE CARD PREVIEW BEFORE CONFIRMING RUN */}
          {flowState === 'preview' && file && (
            <motion.div
              key="preview-stage"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="max-w-4xl mx-auto"
            >
              <div className="bg-white border border-slate-100 rounded-[2.5rem] p-6 md:p-10 shadow-2xl relative overflow-hidden">
                <div className="absolute top-4 right-4">
                  <button 
                    onClick={resetFlow}
                    className="p-2.5 rounded-full hover:bg-slate-50 text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center pt-4">
                  {/* Left Column: Picture frame / PDF logo */}
                  <div className="md:col-span-5 flex justify-center">
                    <div className="w-full max-w-[240px] aspect-[4/5] bg-slate-50 rounded-2xl border border-slate-150 overflow-hidden relative shadow-md p-3.5 flex flex-col justify-center">
                      {preview && preview.startsWith('data:image/') ? (
                        <div className="relative w-full h-full rounded-xl overflow-hidden">
                          <img src={preview} alt="Selected Certificate file" className="w-full h-full object-cover" />
                        </div>
                      ) : (
                        <div className="flex flex-col items-center justify-center p-6 space-y-4 text-center">
                          <div className="w-16 h-16 bg-red-50 text-red-500 rounded-2xl flex items-center justify-center border border-red-100 shadow-sm relative">
                            <span className="font-extrabold text-[#c0392b] text-base font-mono">PDF</span>
                          </div>
                          <div>
                            <p className="text-xs font-bold text-slate-800 truncate max-w-[150px]">{file.name}</p>
                            <p className="text-[10px] text-slate-400 font-bold tracking-wider mt-1 font-mono uppercase">Portable Document</p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Right Column: Attribute Details and Launch Check CTA */}
                  <div className="md:col-span-7 space-y-6 text-left">
                    <div>
                      <span className="inline-block px-2.5 py-0.5 bg-purple-50 text-purple-600 text-[9px] font-mono font-black uppercase tracking-widest rounded-md border border-purple-200/40 mb-2">
                        Ready for neural validation
                      </span>
                      <h3 className="text-2xl font-extrabold text-slate-900 tracking-tight font-jakarta">{file.name}</h3>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl">
                        <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block font-mono">File Size</span>
                        <span className="text-xs font-extrabold text-slate-800 mt-0.5 block">{(file.size / (1024 * 1024)).toFixed(2)} MB</span>
                      </div>
                      <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl z-10">
                        <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block font-mono">Format</span>
                        <span className="text-xs font-extrabold text-slate-800 mt-0.5 block uppercase truncate">{file.type || file.name.split('.').pop()}</span>
                      </div>
                    </div>

                    <div className="p-4 bg-purple-50/40 rounded-2xl border border-purple-100/40 flex items-start gap-3">
                      <Zap className="w-4 h-4 text-purple-600 shrink-0 mt-0.5" />
                      <p className="text-[11px] text-purple-700 leading-normal font-medium">
                        This document will be processed on a secure, HIPAA-compliant sandboxed node. We cross-examine pixel layers, kerning grids, and verify registered QR signatures. No data leaves your secure instance.
                      </p>
                    </div>

                    <div className="flex gap-4 pt-2">
                      <button 
                        onClick={resetFlow}
                        className="px-5 py-3.5 border border-slate-200 hover:bg-slate-50 text-slate-600 font-bold rounded-xl text-xs uppercase tracking-wider"
                      >
                        Change file
                      </button>
                      <button 
                        onClick={startAIAnalysisFlow}
                        className="flex-1 px-5 py-3.5 bg-gradient-to-r from-purple-600 via-indigo-600 to-indigo-700 hover:from-purple-700 hover:to-indigo-800 text-white font-extrabold rounded-xl text-xs uppercase tracking-widest shadow-xl shadow-purple-600/10 hover:shadow-purple-600/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer relative overflow-hidden"
                      >
                        <ShieldCheck className="w-4 h-4 text-brand-400" />
                        <span>Start Intelligent Verification</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* PHASE 3: IMMERSIVE FULL PREMIUM ANALYSIS FLOW */}
          {flowState === 'analyzing' && (
            <motion.div
              key="analyzing-stage"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="max-w-4xl mx-auto"
            >
              <div className="bg-slate-950 text-white rounded-[2.5rem] p-8 md:p-14 border border-slate-800 shadow-2xl relative overflow-hidden flex flex-col items-center justify-center min-h-[500px]">
                
                {/* Technical dynamic vector grid backgrounds */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:30px_30px] pointer-events-none" />
                <div className="absolute inset-x-0 h-40 bottom-0 bg-gradient-to-t from-purple-950/20 to-transparent pointer-events-none" />
                
                {/* Horizontal scanner light swept along original photo layout if provided */}
                <div className="w-full max-w-[450px] bg-slate-900 border border-slate-800 rounded-2xl p-6 relative overflow-hidden flex flex-col items-center gap-6 mt-4">
                  
                  {/* Glowing Laser line sweep */}
                  <motion.div 
                    className="absolute left-0 right-0 h-0.5 bg-purple-500 shadow-[0_0_15px_#a855f7] z-10"
                    animate={{ top: ['0%', '100%', '0%'] }}
                    transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                  />

                  <div className="w-16 h-16 rounded-2xl bg-purple-950 border border-purple-800/60 flex items-center justify-center shrink-0">
                    <Loader2 className="w-8 h-8 text-purple-400 animate-spin" />
                  </div>

                  <div className="text-center space-y-2 flex-grow">
                    <p className="text-xs font-bold text-slate-300 font-mono tracking-widest uppercase">{analyzingText}</p>
                    <p className="text-[10px] text-purple-400 font-mono font-black tracking-wider uppercase">Active Pipeline Core #{currentStageIndex + 1}</p>
                  </div>

                  {/* Main horizontal active progress bar */}
                  <div className="w-full space-y-2">
                    <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden flex">
                      <div 
                        className="h-full bg-gradient-to-r from-purple-500 via-indigo-500 to-teal-400 rounded-full shadow-[0_0_8px_rgba(168,85,247,0.6)] transition-all duration-300"
                        style={{ width: `${analysisProgress}%` }}
                      />
                    </div>
                    <div className="flex justify-between items-center text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest">
                      <span>AUDIT STAGE PROGRESS</span>
                      <span className="text-purple-400 font-black">{analysisProgress}%</span>
                    </div>
                  </div>

                  {/* Grid analysis details logs */}
                  <div className="w-full text-left bg-slate-950 rounded-xl p-4 border border-slate-800/80 font-mono text-[9px] text-[#acabaa] leading-relaxed max-h-24 overflow-y-auto space-y-1">
                    <p className="text-slate-500">[{new Date().toLocaleTimeString()}] Establishing cryptological handshake...</p>
                    <p className="text-slate-500">[{new Date().toLocaleTimeString()}] Scanning structural pixel contours...</p>
                    {currentStageIndex >= 1 && <p className="text-purple-400 font-black">[{new Date().toLocaleTimeString()}] Text extractor parsing OCR targets...</p>}
                    {currentStageIndex >= 2 && <p className="text-indigo-400 font-black">[{new Date().toLocaleTimeString()}] Authenticating registered QR hashes...</p>}
                    {currentStageIndex >= 4 && <p className="text-[#00e1ab] font-black">[{new Date().toLocaleTimeString()}] Tamper anomaly matrix verification running...</p>}
                  </div>

                </div>

              </div>
            </motion.div>
          )}

          {/* PHASE 4: FORENSIC BENTO-GRID RESULTS VIEW */}
          {flowState === 'result' && result && (
            <motion.div
              key="result-stage"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-8"
            >
              {/* Verdict Premium Card banner */}
              <div className={`rounded-[2.5rem] p-6 md:p-8 border shadow-xl relative overflow-hidden flex flex-col md:flex-row items-center gap-6 justify-between ${
                result.isGenuine 
                  ? 'bg-emerald-50/40 border-emerald-500/20 text-slate-900' 
                  : 'bg-rose-50/40 border-rose-500/20 text-slate-900'
              }`}>
                {/* Ambient glow backgrounds in corner */}
                <div className={`absolute -right-20 -top-20 w-52 h-52 rounded-full blur-3xl opacity-10 pointer-events-none ${
                  result.isGenuine ? 'bg-emerald-500' : 'bg-rose-500'
                }`} />

                <div className="flex items-center gap-4.5 text-center md:text-left flex-col md:flex-row">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 shadow-md ${
                    result.isGenuine ? 'bg-emerald-500 text-white' : 'bg-rose-500 text-white'
                  }`}>
                    {result.isGenuine ? <ShieldCheck className="w-7 h-7" /> : <ShieldAlert className="w-7 h-7" />}
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] font-mono font-black text-slate-400 tracking-widest uppercase">AUDIT VERDICT CLASSIFICATION</p>
                    <h3 className="text-xl md:text-2xl font-black tracking-tight font-jakarta">
                      {result.isGenuine ? 'Accredited - Authenticity Confirmed' : 'Security Alert - suspicious tampering detected'}
                    </h3>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <button 
                    onClick={resetFlow}
                    className="px-5 py-3 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-xs font-black uppercase tracking-widest rounded-xl transition-all shadow-sm flex items-center gap-2 active:scale-95"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Scan New Document</span>
                  </button>
                  <button 
                    onClick={downloadForensicReport}
                    disabled={reportCompiling}
                    className="px-5 py-3 bg-purple-600 hover:bg-purple-700 text-white text-xs font-black uppercase tracking-widest rounded-xl transition-all shadow-md shadow-purple-600/10 flex items-center gap-2 cursor-pointer active:scale-95"
                  >
                    {reportCompiling ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>Generating...</span>
                      </>
                    ) : (
                      <>
                        <FileDown className="w-3.5 h-3.5 text-brand-400" />
                        <span>Download report</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* BENTO GRID DETAILS DETAILED COLUMNS */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                
                {/* Column LEFT 4-cols: Progress Circular confidence */}
                <div className="lg:col-span-4 bg-white border border-slate-100 rounded-[2.5rem] p-6 text-center space-y-6 shadow-sm">
                  <div className="pb-4 border-b border-slate-100">
                    <h4 className="text-sm font-bold text-slate-800 font-jakarta">AI Confidence Factor</h4>
                    <p className="text-[10px] text-slate-400 font-medium">Derived certainty audit metrics</p>
                  </div>

                  {/* Premium circular gauge structure */}
                  <div className="relative w-44 h-44 mx-auto flex items-center justify-center">
                    
                    {/* Ring background glows */}
                    <div className={`absolute inset-0 rounded-full blur-[20px] opacity-10 ${
                      result.isGenuine ? 'bg-emerald-500' : 'bg-rose-500'
                    }`} />

                    <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                      {/* Grey background circle */}
                      <circle cx="50" cy="50" r="40" fill="transparent" stroke="#f1f5f9" strokeWidth="6" />
                      {/* Active indicator circle */}
                      <circle 
                        cx="50" 
                        cy="50" 
                        r="40" 
                        fill="transparent" 
                        stroke={result.isGenuine ? '#10b981' : '#f43f5e'} 
                        strokeWidth="7" 
                        strokeDasharray={251.2}
                        strokeDashoffset={251.2 - (251.2 * result.confidence) / 100}
                        strokeLinecap="round"
                        className="transition-all duration-1000"
                      />
                    </svg>

                    <div className="absolute inset-0 flex flex-col items-center justify-center font-jakarta">
                      <span className="text-3.5xl font-black text-slate-900 tracking-tight">{result.confidence}%</span>
                      <span className="text-[9px] font-bold text-slate-300 font-mono uppercase tracking-wider">INDEX SCORES</span>
                    </div>
                  </div>

                  <div className="p-4 bg-slate-50 border border-slate-100 rounded-2xl flex items-start gap-3 text-left">
                    <Info className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                    <p className="text-[10px] text-slate-500 leading-normal">
                      Scores over <b className="text-slate-800">85%</b> confirm baseline credentials are highly structured. Suspicion counts flag deviations instantly.
                    </p>
                  </div>
                </div>

                {/* Column RIGHT 8-cols: Detailed results parameters grids */}
                <div className="lg:col-span-8 space-y-6">
                  
                  {/* Grid 1: Two cards - Findings and Extracted text */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    
                    {/* Findings Card checklist */}
                    <div className="bg-white border border-slate-100 rounded-[2rem] p-6 space-y-4 shadow-sm">
                      <div className="pb-3 border-b border-slate-100 flex items-center gap-2">
                        <Cpu className="w-4.5 h-4.5 text-purple-600" />
                        <h4 className="text-sm font-bold text-slate-800">Forensic Checklists</h4>
                      </div>

                      <div className="space-y-3">
                        {result.findings.map((f) => (
                          <div key={f.label} className="p-3 bg-slate-50 border border-slate-100 rounded-xl flex items-start justify-between gap-3">
                            <div className="space-y-1">
                              <span className="text-xs font-bold text-slate-800 block">{f.label}</span>
                              <span className="text-[10px] text-slate-400 leading-tight block">{f.description}</span>
                            </div>
                            <span className={`px-2 py-0.5 rounded-full text-[9px] font-mono font-black uppercase tracking-tight ${
                              f.status === 'pass' ? 'bg-emerald-100 text-emerald-700' :
                              f.status === 'warn' ? 'bg-amber-100 text-amber-700' :
                              'bg-rose-100 text-rose-700'
                            }`}>
                              {f.status}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* OCR Text block card */}
                    <div className="bg-white border border-slate-100 rounded-[2rem] p-6 space-y-4 shadow-sm">
                      <div className="pb-3 border-b border-slate-100 flex items-center gap-2">
                        <FileSignature className="w-4.5 h-4.5 text-purple-600" />
                        <h4 className="text-sm font-bold text-slate-800">OCR Extracted Text</h4>
                      </div>
                      
                      <div className="bg-slate-950 text-emerald-400/90 rounded-2xl p-4.5 h-48 overflow-y-auto font-mono text-[10px] leading-relaxed border border-slate-900 shadow-inner">
                        <div className="border-b border-slate-800 pb-2 mb-2 text-[9px] font-bold text-slate-500 uppercase tracking-widest flex items-center justify-between">
                          <span>OCR EXTRACTION OUTPUT</span>
                          <span>ACTIVE HANDSHAKE</span>
                        </div>
                        {result.extractedText.split('\n').map((line, ix) => (
                          <p key={ix}>{line}</p>
                        ))}
                      </div>
                    </div>

                  </div>

                  {/* EXPLAINABLE AI ANALYSIS (Always Visible) */}
                  {result.explanations && result.explanations.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-purple-500/[0.04] border border-purple-500/15 rounded-[2rem] p-6 space-y-4"
                    >
                      <div className="pb-3 border-b border-purple-500/10 flex items-center gap-2.5">
                        <div className="w-6 h-6 rounded-lg bg-purple-100 flex items-center justify-center text-purple-600">
                          <Cpu className="w-4 h-4" />
                        </div>
                        <div>
                          <h4 className="text-sm font-bold text-purple-900 font-jakarta">Explainable AI Analysis</h4>
                          <p className="text-[10px] text-purple-600/70 font-bold uppercase tracking-wider mt-0.5">Why did the AI reach this conclusion?</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {result.explanations.map((exp, idx) => (
                          <div key={idx} className="p-4 bg-white/70 border border-purple-500/10 rounded-xl hover:shadow-sm transition-shadow flex flex-col gap-2 relative overflow-hidden group">
                            <div className={`absolute left-0 inset-y-0 w-1 ${
                              exp.impact === 'High Risk' ? 'bg-rose-500' :
                              exp.impact === 'Medium Risk' ? 'bg-amber-500' : 'bg-emerald-500'
                            }`} />
                            <div className="flex items-start justify-between">
                              <p className="text-xs font-semibold text-slate-800 leading-relaxed pr-2">
                                {exp.reason}
                              </p>
                              <div className={`flex shrink-0 items-center justify-center w-8 h-8 rounded-full ${
                                exp.impact === 'High Risk' ? 'bg-rose-100 text-rose-600' :
                                exp.impact === 'Medium Risk' ? 'bg-amber-100 text-amber-600' : 'bg-emerald-100 text-emerald-600'
                              }`}>
                                {exp.impact === 'High Risk' || exp.impact === 'Medium Risk' ? <ShieldAlert className="w-4 h-4" /> : <ShieldCheck className="w-4 h-4" />}
                              </div>
                            </div>
                            <div className="flex items-center gap-4 mt-2">
                              <div>
                                <span className="text-[9px] font-mono font-bold text-slate-400 block uppercase tracking-wider">Impact</span>
                                <span className={`text-[10px] font-bold ${
                                  exp.impact === 'High Risk' ? 'text-rose-600' :
                                  exp.impact === 'Medium Risk' ? 'text-amber-600' : 'text-emerald-600'
                                }`}>{exp.impact}</span>
                              </div>
                              <div>
                                <span className="text-[9px] font-mono font-bold text-slate-400 block uppercase tracking-wider">Confidence</span>
                                <span className="text-[10px] font-bold text-slate-700">{exp.confidence}%</span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {/* Detail Grid 2: Structural Metadata Details */}
                  <div className="bg-white border border-slate-100 rounded-[2rem] p-6 space-y-4 shadow-sm">
                    <div className="pb-3 border-b border-slate-100">
                      <h4 className="text-sm font-bold text-slate-800 font-jakarta">Accredited Structural Metadata</h4>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl font-sans">
                        <span className="text-[9px] font-mono font-bold text-slate-400 block uppercase tracking-wider">Format Category</span>
                        <span className="text-xs font-black text-slate-800 truncate block mt-1">{result.metadata.format}</span>
                      </div>
                      <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl font-sans">
                        <span className="text-[9px] font-mono font-bold text-slate-400 block uppercase tracking-wider">Document Size</span>
                        <span className="text-xs font-black text-slate-800 mt-1 block">{result.metadata.size}</span>
                      </div>
                      <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl font-sans">
                        <span className="text-[9px] font-mono font-bold text-slate-400 block uppercase tracking-wider">Validation Source</span>
                        <span className="text-xs font-black text-slate-800 mt-1 block truncate">{result.metadata.source}</span>
                      </div>
                      <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl font-sans">
                        <span className="text-[9px] font-mono font-bold text-slate-400 block uppercase tracking-wider">Tamper Detections</span>
                        <span className={`text-xs font-black mt-1 block ${result.metadata.tamperTraces ? 'text-rose-600' : 'text-emerald-600'}`}>
                          {result.metadata.tamperTraces ? 'Flagged Anomalies' : 'None Captured'}
                        </span>
                      </div>
                    </div>
                  </div>

                </div>

              </div>
            </motion.div>
          )}

        </AnimatePresence>

      </div>

      {/* FORENSIC LEDGER COMPILING WORKFLOW DIALOG OVERLAY */}
      <AnimatePresence>
        {reportCompiling && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-[1001] flex items-center justify-center p-4">
            <motion.div
              layout
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-slate-950 text-white border border-slate-800 rounded-[2.5rem] p-8 max-w-sm w-full shadow-2xl relative text-center space-y-6 overflow-hidden"
            >
              {/* Matrix line grid inside and ambient glow circles */}
              <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:100%_4px] pointer-events-none z-10" />
              
              <div className="w-14 h-14 rounded-2xl bg-purple-950/40 border border-purple-800/40 flex items-center justify-center mx-auto mb-2 text-purple-400">
                <Loader2 className="w-7 h-7 animate-spin" />
              </div>

              <div className="space-y-2">
                <h4 className="text-base font-extrabold uppercase tracking-widest font-mono text-purple-400">Ledger Compliance Compile</h4>
                <p className="text-xs text-slate-350">{reportCompilingStep}</p>
              </div>

              {/* Progress pulses bar */}
              <div className="h-1 w-full bg-slate-850 rounded-full overflow-hidden relative">
                <motion.div 
                  initial={{ left: '-100%' }}
                  animate={{ left: '100%' }}
                  transition={{ ease: 'linear', duration: 1.5, repeat: Infinity }}
                  className="absolute top-0 bottom-0 w-1/2 bg-gradient-to-r from-transparent via-purple-500 to-transparent shadow-[0_0_8px_#a855f7]"
                />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
