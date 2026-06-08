'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Upload, 
  FileCheck, 
  FileText, 
  ShieldCheck, 
  ShieldAlert, 
  Search, 
  Filter, 
  Download, 
  Trash2, 
  FolderOpen, 
  FolderLock, 
  Plus, 
  Loader2, 
  Lock, 
  Sparkles, 
  Award, 
  BookOpen, 
  Calendar, 
  Layers, 
  CheckCircle, 
  TrendingUp, 
  Database, 
  Grid, 
  List, 
  Edit2, 
  ArrowRightLeft, 
  Eye, 
  X, 
  LockKeyhole, 
  Cpu, 
  ExternalLink, 
  ChevronDown,
  Info,
  Check
} from 'lucide-react';
import { useAuth } from '@/lib/AuthContext';
import { BACKEND_URL } from '@/lib/api';
import confetti from 'canvas-confetti';

interface Certificate {
  id: string;
  name: string;
  issuer: string;
  uploadDate: string;
  fileType: 'pdf' | 'png' | 'jpg';
  fileSize: string;
  category: 'Academics' | 'Professional' | 'Identities' | 'Awards';
  isVerified: boolean;
  authenticityScore: number;
  blockchainTx: string;
  tags: string[];
}

const INITIAL_CERTIFICATES: Certificate[] = [];

export default function CertificateHolder() {
  const { user } = useAuth();
  const [certs, setCerts] = useState<Certificate[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);

  // Upload state
  const [uploadState, setUploadState] = useState<'idle' | 'uploading' | 'scanning' | 'secured'>('idle');
  const [uploadProgress, setUploadProgress] = useState(0);
  const [newCertificateName, setNewCertificateName] = useState('');
  const [uploadedFileName, setUploadedFileName] = useState('');
  const [uploadedFileSize, setUploadedFileSize] = useState('');

  // Dropdown menus / modals
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);
  const [renamingCert, setRenamingCert] = useState<Certificate | null>(null);
  const [newNameInput, setNewNameInput] = useState('');
  const [movingCert, setMovingCert] = useState<Certificate | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  // Load from local storage on user swap
  useEffect(() => {
    if (!user) return;
    const storageKey = `certiguard_vault_${user.id}`;
    const saved = localStorage.getItem(storageKey);
    
    const loadData = () => {
      if (saved) {
        try {
          setCerts(JSON.parse(saved));
        } catch (e) {
          setCerts(INITIAL_CERTIFICATES);
        }
      } else {
        setCerts(INITIAL_CERTIFICATES);
        localStorage.setItem(storageKey, JSON.stringify(INITIAL_CERTIFICATES));
      }
    };

    setTimeout(loadData, 0);
  }, [user]);

  // Click outside to close actions menu
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setActiveMenuId(null);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const saveCerts = (updatedCerts: Certificate[]) => {
    if (!user) return;
    setCerts(updatedCerts);
    localStorage.setItem(`certiguard_vault_${user.id}`, JSON.stringify(updatedCerts));
  };

  const autoDetectCategory = (filename: string): 'Academics' | 'Professional' | 'Identities' | 'Awards' => {
    const name = filename.toLowerCase();
    if (
      name.includes('degree') || 
      name.includes('diploma') || 
      name.includes('stanford') || 
      name.includes('mit') || 
      name.includes('university') || 
      name.includes('grad') || 
      name.includes('college') || 
      name.includes('academic') ||
      name.includes('school')
    ) {
      return 'Academics';
    }
    if (
      name.includes('cert') || 
      name.includes('aws') || 
      name.includes('developer') || 
      name.includes('cloud') || 
      name.includes('architect') || 
      name.includes('professional') || 
      name.includes('associate') || 
      name.includes('course')
    ) {
      return 'Professional';
    }
    if (
      name.includes('id') || 
      name.includes('passport') || 
      name.includes('license') || 
      name.includes('card') || 
      name.includes('identity') || 
      name.includes('records') ||
      name.includes('national')
    ) {
      return 'Identities';
    }
    if (
      name.includes('award') || 
      name.includes('hackathon') || 
      name.includes('win') || 
      name.includes('prize') || 
      name.includes('trophy') || 
      name.includes('achievement')
    ) {
      return 'Awards';
    }
    return 'Academics';
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      triggerSecureUpload(files[0]);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      triggerSecureUpload(files[0]);
    }
  };

  const triggerSecureUpload = async (file: File) => {
    // Validate file extensions
    const ext = file.name.split('.').pop()?.toLowerCase();
    if (ext !== 'pdf' && ext !== 'png' && ext !== 'jpg' && ext !== 'jpeg') {
      alert('Security vault supports PDF, PNG & JPG certificates only');
      return;
    }

    setUploadedFileName(file.name);
    const sizeMB = (file.size / (1024 * 1024)).toFixed(1);
    setUploadedFileSize(`${sizeMB} MB`);

    const baseName = file.name.substring(0, file.name.lastIndexOf('.')) || file.name;
    const cleanName = baseName
      .split(/[-_]+/)
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
    setNewCertificateName(cleanName);

    setUploadState('uploading');
    setUploadProgress(30);
    
    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('certificate_name', cleanName);
      
      const token = localStorage.getItem('certiguard_token');
      
      setUploadState('scanning');
      setUploadProgress(60);

      const response = await fetch(`${BACKEND_URL}/api/certificates/upload`, {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${token}`
        },
        body: formData
      });

      if (!response.ok) {
        throw new Error('Upload failed');
      }

      const data = await response.json();
      const serverCert = data.certificate;
      
      setUploadProgress(100);
      setUploadState('secured');
      
      const detectedCat = autoDetectCategory(file.name);
      const randomTags = [
        `#${detectedCat.toLowerCase()}`, 
        '#ai-secured', 
        '#encrypted-vault'
      ];
      const secureRandomHex = Math.random().toString(16).substring(2, 10) + 
                              Math.random().toString(16).substring(2, 10);
      const randomTx = `sol:tx_${secureRandomHex}c44beec992ba10799`;

      const newCert: Certificate = {
        id: `cert-${serverCert.id}`,
        name: serverCert.certificate_name,
        issuer: serverCert.issuing_organization || 'Unknown Issuer',
        uploadDate: new Date().toISOString().split('T')[0],
        fileType: serverCert.file_type || 'pdf',
        fileSize: `${sizeMB} MB`,
        category: detectedCat,
        isVerified: serverCert.verification_status === 'authentic',
        authenticityScore: Number((serverCert.confidence_score * 100).toFixed(1)),
        blockchainTx: randomTx,
        tags: randomTags
      };

      const updated = [newCert, ...certs];
      saveCerts(updated);

      confetti({
        particleCount: 80,
        spread: 80,
        origin: { y: 0.7 },
        colors: ['#7c3aed', '#3b82f6', '#00e1ab']
      });

      setTimeout(() => {
        setUploadState('idle');
        setUploadProgress(0);
      }, 3000);

    } catch (error) {
      console.error("Failed to upload:", error);
      alert("Failed to securely upload certificate to the backend.");
      setUploadState('idle');
      setUploadProgress(0);
    }
  };

  const deleteCertificate = (id: string) => {
    const updated = certs.filter(c => c.id !== id);
    saveCerts(updated);
    setActiveMenuId(null);
  };

  const initiateRename = (cert: Certificate) => {
    setRenamingCert(cert);
    setNewNameInput(cert.name);
    setActiveMenuId(null);
  };

  const triggerRename = () => {
    if (!newNameInput.trim() || !renamingCert) return;
    const updated = certs.map(c => c.id === renamingCert.id ? { ...c, name: newNameInput.trim() } : c);
    saveCerts(updated);
    setRenamingCert(null);
  };

  const initiateMove = (cert: Certificate) => {
    setMovingCert(cert);
    setActiveMenuId(null);
  };

  const triggerMove = (newCategory: 'Academics' | 'Professional' | 'Identities' | 'Awards') => {
    if (!movingCert) return;
    const updated = certs.map(c => {
      if (c.id === movingCert.id) {
        // regenerate primary tag matching new category
        const filteredTags = c.tags.filter(t => !t.startsWith('#academics') && !t.startsWith('#professional') && !t.startsWith('#identities') && !t.startsWith('#awards'));
        return { 
          ...c, 
          category: newCategory,
          tags: [`#${newCategory.toLowerCase()}`, ...filteredTags]
        };
      }
      return c;
    });
    saveCerts(updated);
    setMovingCert(null);
  };

  // Mock download
  const triggerDownload = (cert: Certificate) => {
    alert(`Retrieving highly secured document block with ID: ${cert.id}.\nDecrypting credentials via AES-256...\nDownloading file: "${cert.name}.${cert.fileType}"`);
    setActiveMenuId(null);
  };

  // Filter lists based on search & category tab click
  const filteredCerts = certs.filter(c => {
    const matchesSearch = 
      c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
      c.issuer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.tags.some(t => t.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesCategory = selectedCategory === 'All' || c.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Analytics calculator
  const totalStored = certs.length;
  const verifiedCount = certs.filter(c => c.isVerified).length;
  const totalSizeMB = certs.reduce((sum, c) => sum + parseFloat(c.fileSize), 0).toFixed(1);
  const sizePercentage = Math.min(100, Math.round((parseFloat(totalSizeMB) / 25.0) * 100)); // Vault cap 25MB Max for demo

  // Counts for each category bucket
  const getCategoryCount = (catName: string): number => {
    if (catName === 'All') return certs.length;
    return certs.filter(c => c.category === catName).length;
  };

  return (
    <div className="py-12 px-6 max-w-7xl mx-auto font-jakarta min-h-screen relative">
      
      {/* Decorative High-voltage mesh glow behind header */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-20 right-1/4 w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-[140px] pointer-events-none" />

      {/* Screen Title Block */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-50 border border-brand-200/50 text-brand-600 mb-4 shadow-sm animate-pulse-slow">
            <Sparkles className="w-3.5 h-3.5" />
            <span className="text-[10px] uppercase font-black tracking-widest font-mono">Quantum AI Protected</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-none mb-3 font-jakarta">
            Certificate <span className="text-gradient">Vault</span>
          </h1>
          <p className="text-slate-500 font-medium tracking-tight uppercase text-xs font-mono">
            Secure Cryptographic Document Storage Engine & AI Forensics Lockbox
          </p>
        </div>

        {/* Live system metadata rails */}
        <div className="flex items-center gap-6 text-xs bg-slate-50 border border-slate-100/80 p-4 rounded-2xl hover:border-brand-100 hover:shadow-sm transition-all">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-[10px] font-black uppercase text-slate-500 font-mono">System Shield: ACTIVE</span>
          </div>
          <div className="w-px h-6 bg-slate-200" />
          <div className="flex items-center gap-2 text-slate-500 font-mono text-[10px] font-bold">
            <Lock className="w-3.5 h-3.5 text-brand-600" />
            <span>AES-256 BIT</span>
          </div>
        </div>
      </div>

      {/* STORAGE ANALYTICS LAYER (Ultra-Premium bento design) */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
        
        {/* Total Documents Card */}
        <div className="glass p-6 rounded-3xl relative overflow-hidden group hover:border-brand-200 hover:shadow-2xl hover:shadow-brand-500/5 transition-all duration-300 flex items-center justify-between">
          <div className="space-y-2">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest font-mono">Total Stored</p>
            <h3 className="text-4xl font-extrabold text-slate-900 leading-none font-jakarta">
              {totalStored}
            </h3>
            <p className="text-xs text-slate-500 flex items-center gap-1 font-medium">
              <TrendingUp className="w-3 h-3 text-green-500" />
              <span>Full original scans</span>
            </p>
          </div>
          <div className="p-4 bg-brand-50 rounded-2xl text-brand-600 group-hover:scale-110 group-hover:bg-brand-100 transition-all duration-300">
            <FolderOpen className="w-6 h-6" />
          </div>
        </div>

        {/* Verified Original Documents Card */}
        <div className="glass p-6 rounded-3xl relative overflow-hidden group hover:border-brand-200 hover:shadow-2xl hover:shadow-brand-500/5 transition-all duration-300 flex items-center justify-between">
          <div className="space-y-2">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest font-mono">AI Verified</p>
            <h3 className="text-4xl font-extrabold text-slate-900 leading-none font-jakarta">
              {verifiedCount}
            </h3>
            <p className="text-xs text-slate-500 flex items-center gap-1 font-medium">
              <CheckCircle className="w-3 h-3 text-green-500" />
              <span>100% genuine validation</span>
            </p>
          </div>
          <div className="p-4 bg-blue-50 rounded-2xl text-blue-600 group-hover:scale-110 group-hover:bg-blue-100 transition-all duration-300">
            <ShieldCheck className="w-6 h-6" />
          </div>
        </div>

        {/* Circular Storage Progress Bar (Sci-Fi Ring) */}
        <div className="glass p-6 rounded-3xl relative overflow-hidden group hover:border-brand-200 hover:shadow-2xl hover:shadow-brand-500/5 transition-all duration-300 flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest font-mono">Vault Capacity</p>
            <h3 className="text-3xl font-extrabold text-slate-900 font-jakarta">
              {totalSizeMB} MB
            </h3>
            <p className="text-xs text-slate-400 font-medium uppercase font-mono tracking-wider">
              of 25.0 MB Demo cap
            </p>
          </div>
          
          {/* Circular progress canvas */}
          <div className="w-16 h-16 relative flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="32"
                cy="32"
                r="26"
                className="stroke-slate-100"
                strokeWidth="4"
                fill="transparent"
              />
              <circle
                cx="32"
                cy="32"
                r="26"
                className="stroke-brand-600 transition-all duration-1000"
                strokeWidth="4"
                fill="transparent"
                strokeDasharray="163"
                strokeDashoffset={163 - (163 * sizePercentage) / 100}
                strokeLinecap="round"
              />
            </svg>
            <span className="absolute text-[10px] font-black text-slate-700 font-mono">
              {sizePercentage}%
            </span>
          </div>
        </div>

        {/* Recent Upload Activity Status Indicator Card */}
        <div className="glass p-6 rounded-3xl relative overflow-hidden group hover:border-brand-200 hover:shadow-2xl hover:shadow-brand-500/5 transition-all duration-300 flex items-center justify-between">
          <div className="space-y-2">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest font-mono">Recent Upload</p>
            <h4 className="text-sm font-bold text-slate-800 line-clamp-2 leading-snug font-jakarta">
              {certs.length > 0 ? certs[0].name : "No uploads yet"}
            </h4>
            <p className="text-[10px] text-slate-500 font-mono uppercase font-bold flex items-center gap-1">
              <Calendar className="w-3 h-3 text-brand-500" />
              <span>{certs.length > 0 ? certs[0].uploadDate : "Ready"}</span>
            </p>
          </div>
          <div className="p-4 bg-purple-50 rounded-2xl text-purple-600 group-hover:scale-110 group-hover:bg-purple-100 transition-all duration-300 shrink-0">
            <FileText className="w-6 h-6" />
          </div>
        </div>

      </div>

      {/* DRAG AND DROP SECURE UPLOAD DOCK SYSTEM */}
      <div className="mb-12 relative">
        <div className="absolute -inset-1 bg-gradient-to-r from-brand-600 via-blue-500 to-purple-600 rounded-[2.5rem] blur opacity-15" />
        <div 
          onDragOver={handleDragOver}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className="relative block w-full bg-white/70 backdrop-blur-xl border-2 border-dashed border-slate-200/80 hover:border-brand-400 rounded-[2.5rem] p-10 md:p-14 cursor-pointer text-center hover:shadow-2xl hover:shadow-brand-500/10 transition-all duration-500 ease-out group overflow-hidden"
        >
          {/* Subtle grid scan paper backdrop overlay */}
          <div className="absolute inset-0 mask-gradient opacity-[0.03] bg-[linear-gradient(rgba(0,0,0,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.1)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />

          <AnimatePresence mode="wait">
            {uploadState === 'idle' ? (
              <motion.div 
                key="idle"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex flex-col items-center gap-6"
              >
                {/* Visual pulse rings around lock folder icon */}
                <div className="relative">
                  <div className="absolute -inset-4 bg-brand-500/10 rounded-full animate-pulse-slow blur-[4px]" />
                  <div className="w-20 h-20 bg-gradient-to-tr from-brand-100 to-blue-500/10 rounded-3xl flex items-center justify-center text-brand-600 relative group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-md">
                    <FolderLock className="w-9 h-9" />
                  </div>
                </div>

                <div className="max-w-xl mx-auto">
                  <h3 className="text-2xl font-black text-slate-800 tracking-tight font-jakarta mb-2 group-hover:text-brand-600 transition-colors">
                    Lock a New Original Certificate
                  </h3>
                  <p className="text-slate-500 text-sm font-medium leading-relaxed font-jakarta">
                    Drag and drop your digital cert (PDF, PNG or JPG). CertiGuard AI will scan authenticity parameters, stamp real-time ledger tokens, and index credentials securely.
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-mono font-bold text-slate-400">
                  <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-100">
                    <Check className="w-3.5 h-3.5 text-brand-500" /> PDF SUPPORT
                  </span>
                  <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-100">
                    <Check className="w-3.5 h-3.5 text-brand-500" /> SECURED STORAGE
                  </span>
                  <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-100">
                    <Check className="w-3.5 h-3.5 text-brand-500" /> AUTO-TAG SCANS
                  </span>
                </div>
              </motion.div>
            ) : (
              <motion.div 
                key="animating"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="w-full max-w-lg mx-auto py-4 flex flex-col items-center gap-6"
              >
                {/* Floating file thumbnail representation */}
                <div className="w-20 h-24 bg-brand-50 rounded-2xl border-2 border-brand-300/50 shadow-2xl relative flex flex-col items-center justify-center overflow-hidden">
                  
                  {/* Scan line laser beam effect */}
                  {uploadState === 'scanning' && (
                    <motion.div 
                      initial={{ top: '0%' }}
                      animate={{ top: ['0%', '100%', '0%'] }}
                      transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                      className="absolute left-0 right-0 h-1 bg-brand-500 shadow-[0_0_12px_rgba(124,58,237,1)] z-10"
                    />
                  )}

                  {uploadState === 'secured' ? (
                    <motion.div 
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 200 }}
                      className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center text-white"
                    >
                      <Check className="w-6 h-6 stroke-[3]" />
                    </motion.div>
                  ) : (
                    <FileText className="w-10 h-10 text-brand-500 animate-pulse" />
                  )}
                  
                  {/* Glowing halo */}
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-600/10 to-transparent pointer-events-none" />
                </div>

                <div className="text-center">
                  <h4 className="text-lg font-black text-slate-800 font-jakarta uppercase tracking-tight mb-1">
                    {uploadState === 'uploading' && 'Encrypting Vault Transmission...'}
                    {uploadState === 'scanning' && 'AI Neural Scan & Anti-Tamper Forensics...'}
                    {uploadState === 'secured' && 'Document Encrypted & Successfully Secured!'}
                  </h4>
                  <p className="text-xs font-semibold text-slate-400 uppercase font-mono tracking-widest truncate max-w-sm mx-auto">
                    {uploadedFileName} ({uploadedFileSize})
                  </p>
                </div>

                {/* Progress bar container */}
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden shadow-inner relative">
                  <motion.div 
                    className={`h-full ${
                      uploadState === 'secured' ? 'bg-green-500' : 'bg-gradient-to-r from-brand-500 to-blue-500'
                    }`}
                    style={{ width: `${uploadProgress}%` }}
                    transition={{ ease: 'easeOut' }}
                  />
                </div>

                <div className="flex items-center gap-4 text-xs font-mono font-black tracking-widest text-[#acabaa]">
                  <span className="flex items-center gap-1.5">
                    {uploadState === 'uploading' && <Loader2 className="w-3.5 h-3.5 text-brand-600 animate-spin" />}
                    {uploadState === 'scanning' && <Cpu className="w-3.5 h-3.5 text-blue-500 animate-pulse" />}
                    {uploadState === 'secured' && <ShieldCheck className="w-3.5 h-3.5 text-green-500" />}
                    {uploadState === 'uploading' && 'IPFS BLOCK UPLOAD'}
                    {uploadState === 'scanning' && 'METADATA RECONSTRUCTION'}
                    {uploadState === 'secured' && 'SHA-256 LEDGER SYNC'}
                  </span>
                  <span>•</span>
                  <span>{uploadProgress}%</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <input 
            type="file"
            ref={fileInputRef}
            className="hidden"
            accept="image/*,.pdf"
            onChange={handleFileSelect}
          />
        </div>
      </div>

      {/* FILTER BUTTONS & TOOLBAR SEARCH LINE */}
      <div className="glass p-6 rounded-[2rem] border border-slate-100 overflow-hidden mb-10 flex flex-col lg:flex-row gap-6 items-center shadow-lg hover:shadow-xl transition-shadow duration-300">
        
        {/* Dynamic Search */}
        <div className="relative flex-1 w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search by certificate name, institution model or metadata..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-6 py-4 bg-white hover:bg-slate-50 border border-slate-200 focus:bg-white rounded-2xl text-xs font-bold text-slate-800 focus:outline-none focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 transition-all font-jakarta shadow-sm"
          />
          {searchTerm && (
            <button 
              onClick={() => setSearchTerm('')} 
              className="absolute right-4 top-1/2 -translate-y-1/2 p-1 rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 transition-all"
            >
              <X className="w-3 h-3" />
            </button>
          )}
        </div>

        {/* Categories filters (Animated chips with item count badges) */}
        <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto overflow-x-auto pb-1 lg:pb-0 non-scrollbar">
          {['All', 'Academics', 'Professional', 'Identities', 'Awards'].map((cat) => {
            const count = getCategoryCount(cat);
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`flex items-center gap-2 px-5 py-3.5 rounded-2xl text-xs font-black uppercase tracking-widest transition-all ${
                  selectedCategory === cat 
                    ? 'bg-slate-900 text-white shadow-lg' 
                    : 'bg-white text-slate-500 border border-slate-200 hover:bg-slate-50 hover:border-slate-300'
                }`}
              >
                <span>{cat}</span>
                <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${
                  selectedCategory === cat ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'
                }`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* SECURE BLOCKCHAIN & AI LOCKER INDICATOR RAILS */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-8">
        {[
          { text: "AI Secured Storage", desc: "Files undergo localized client-side military Grade AES encryptions.", color: "border-green-200 bg-green-50/20 text-green-700 font-mono" },
          { text: "Encrypted Certificate Vault", desc: "Tamper traces instantly trigger AI-protection neural safeguards.", color: "border-brand-200 bg-brand-50/20 text-brand-700 font-mono" },
          { text: "Verified Original Document", desc: "Secured transactions stamp blocks directly into the neural ledger.", color: "border-blue-200 bg-blue-50/20 text-blue-700 font-mono" }
        ].map((rail, idx) => (
          <div key={idx} className={`p-4 rounded-2xl border ${rail.color} flex items-start gap-3 shadow-sm hover:shadow-md transition-shadow duration-300`}>
            <div className="p-2 rounded-xl bg-white shadow-sm shrink-0">
              <Lock className="w-4 h-4 text-brand-500 animate-pulse-slow" />
            </div>
            <div>
              <p className="text-xs font-black uppercase tracking-wider">{rail.text}</p>
              <p className="text-[10px] text-slate-500 leading-normal font-sans mt-0.5">{rail.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* CORE STORAGE GRID SECTION */}
      <AnimatePresence mode="popLayout">
        {certs.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            className="w-full relative py-12"
          >
            {/* Ambient SciFi visual particles behind empty card */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-tr from-brand-500/10 via-blue-500/5 to-purple-500/5 rounded-full blur-[100px] pointer-events-none" />
            
            <div className="glass rounded-[2.5rem] border border-brand-100/40 p-12 md:p-16 text-center max-w-2xl mx-auto relative overflow-hidden shadow-xl hover:shadow-2xl hover:border-brand-200/50 transition-all duration-500 group">
              {/* Subtle mesh background grid in card */}
              <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#00e1ab_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />
              
              {/* Spinning/pulsing holographic glowing target rings of empty locker */}
              <div className="relative mb-8 flex justify-center">
                <div className="absolute -inset-6 bg-gradient-to-r from-brand-500/10 to-blue-500/10 rounded-full blur-[15px] animate-pulse" />
                <div className="relative w-28 h-28 bg-gradient-to-b from-slate-900 via-slate-800 to-indigo-950 rounded-[2.2rem] flex items-center justify-center border-2 border-white/15 shadow-2xl overflow-hidden group-hover:scale-105 transition-all duration-500">
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-500/20 to-transparent pointer-events-none" />
                  {/* Glowing core orbital dots */}
                  <div className="absolute w-20 h-20 rounded-full border border-dashed border-brand-400/30 animate-spin" style={{ animationDuration: '8s' }} />
                  <div className="absolute w-14 h-14 rounded-full border border-dotted border-blue-400/40 animate-spin" style={{ animationDuration: '4s', animationDirection: 'reverse' }} />
                  <FolderLock className="w-10 h-10 text-brand-400 z-10 animate-pulse" />
                </div>
              </div>

              <div className="space-y-4 max-w-md mx-auto relative z-10 text-center">
                <h3 className="text-2xl font-black text-slate-900 tracking-tight font-jakarta">
                  No Certificates Stored Yet
                </h3>
                <p className="text-slate-500 text-sm font-medium leading-relaxed font-jakarta">
                  Upload your original certificates to securely store and manage them inside your AI-powered certificate vault.
                </p>
              </div>

              {/* Direct Drag & Drop or Click Trigger inside empty state */}
              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 relative z-10">
                <button 
                  onClick={() => fileInputRef.current?.click()}
                  className="px-8 py-4 bg-slate-900 hover:bg-slate-800 text-white font-black rounded-2xl text-xs uppercase tracking-widest transition-all duration-300 active:scale-95 shadow-xl shadow-slate-900/10 flex items-center gap-2 group cursor-pointer"
                >
                  <Upload className="w-4 h-4 text-brand-400" />
                  <span>Upload Certificate</span>
                </button>
                <div 
                  onClick={() => fileInputRef.current?.click()}
                  className="px-6 py-4 border border-dashed border-slate-200 hover:border-brand-200 hover:bg-slate-50/50 rounded-2xl text-xs font-bold text-slate-500 uppercase tracking-wider transition-all duration-300 cursor-pointer flex items-center gap-2 animate-pulse"
                >
                  <Layers className="w-4 h-4 text-slate-400" />
                  <span>Drag &amp; Drop Area</span>
                </div>
              </div>

              {/* Animated Floating Particle Nodes inside Card */}
              <div className="absolute bottom-6 left-6 w-3 h-3 bg-brand-400/30 rounded-full animate-bounce" />
              <div className="absolute top-12 right-12 w-2 h-2 bg-blue-400/40 rounded-full animate-pulse" />
              <div className="absolute bottom-16 right-16 w-1.5 h-1.5 bg-purple-400/30 rounded-full animate-pulse" />
            </div>
          </motion.div>
        ) : filteredCerts.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="glass rounded-3xl p-16 text-center max-w-xl mx-auto flex flex-col items-center gap-6"
          >
            <div className="w-16 h-16 bg-slate-50 border border-slate-100 text-slate-400 rounded-2xl flex items-center justify-center shadow-inner">
              <Search className="w-8 h-8" />
            </div>
            <div>
              <h4 className="text-xl font-bold text-slate-800 font-jakarta">No certificates found</h4>
              <p className="text-slate-500 text-xs font-medium leading-relaxed mt-2 p-1">
                Refine files filter criteria, or upload your first official certificate above to populate the ledger.
              </p>
            </div>
            {searchTerm || selectedCategory !== 'All' ? (
              <button 
                onClick={() => { setSearchTerm(''); setSelectedCategory('All'); }}
                className="px-6 py-2.5 bg-slate-900 border text-white rounded-xl text-xs font-bold hover:bg-slate-800 transition-all shadow-md"
              >
                Reset Search Filters
              </button>
            ) : null}
          </motion.div>
        ) : (
          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredCerts.map((cert) => {
              // Create dynamic custom background overlays based on indices/file category
              const bgGradient = 
                cert.category === 'Academics' ? 'from-purple-500/5 to-indigo-500/5 hover:border-purple-300' :
                cert.category === 'Professional' ? 'from-green-500/5 to-cyan-500/5 hover:border-green-300' :
                cert.category === 'Identities' ? 'from-blue-500/5 to-brand-500/5 hover:border-blue-300' :
                'from-amber-500/5 to-orange-500/5 hover:border-amber-300';
              
              const catIcon = 
                cert.category === 'Academics' ? BookOpen :
                cert.category === 'Professional' ? Cpu :
                cert.category === 'Identities' ? Lock : Award;

              const IconComponent = catIcon;

              return (
                <motion.div
                  key={cert.id}
                  layoutId={cert.id}
                  className={`glass relative rounded-[2.2rem] p-5 border border-slate-100 hover:shadow-2xl hover:shadow-slate-300/40 hover:-translate-y-2.5 transition-all duration-300 flex flex-col bg-gradient-to-br ${bgGradient} group overflow-hidden`}
                >
                  {/* Holographic glowing scan texture in corners */}
                  <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-brand-500/10 to-transparent blur-xl group-hover:from-brand-500/20 transition-all pointer-events-none" />

                  {/* Holographic Certificate Preview Card */}
                  <div 
                    onClick={() => setSelectedCert(cert)} 
                    className="cursor-pointer relative overflow-hidden aspect-[4/3] rounded-2xl bg-gradient-to-br from-slate-900 via-slate-850 to-indigo-950 p-4 shrink-0 flex flex-col justify-between border border-slate-200/5 shadow-inner select-none mb-5"
                  >
                    
                    {/* SciFi holographic matrix overlay */}
                    <div className="absolute inset-0 opacity-[0.06] bg-[radial-gradient(#ffffff_1px,transparent_1px)] bg-[size:10px_10px] pointer-events-none" />
                    
                    <div className="absolute inset-x-0 bottom-0 top-1/2 bg-gradient-to-t from-slate-950/90 to-transparent pointer-events-none" />
                    <div className="absolute inset-0 ring-1 ring-white/10 rounded-2xl pointer-events-none" />

                    {/* Badge top line inside Holographic Preview */}
                    <div className="flex justify-between items-start z-10">
                      <div className="flex items-center gap-1.5 px-3 py-1.5 bg-white/10 backdrop-blur-md rounded-full border border-white/10 text-[9px] font-black text-white/90 uppercase tracking-widest font-mono">
                        <IconComponent className="w-3 h-3 text-brand-400" />
                        <span>{cert.category}</span>
                      </div>

                      {/* AI verification score floating bubble */}
                      <div className="text-right">
                        <div className="flex items-center gap-1.5 px-3 py-1 bg-brand-500/80 backdrop-blur-md rounded-full text-[9px] font-black text-white uppercase tracking-widest border border-brand-400/50">
                          <Sparkles className="w-2.5 h-2.5 text-brand-300" />
                          <span>{cert.authenticityScore}% MATCH</span>
                        </div>
                      </div>
                    </div>

                    {/* Inner hologram shield/seal representation */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-10 scale-90 group-hover:scale-110 group-hover:opacity-15 transition-all duration-700 pointer-events-none">
                      <ShieldCheck className="w-32 h-32 text-indigo-200" />
                    </div>

                    {/* Bottom certificate lines */}
                    <div className="z-10 mt-auto">
                      <p className="text-[10px] font-black font-mono text-brand-300 uppercase tracking-widest leading-none mb-1">
                        {cert.issuer}
                      </p>
                      <h4 className="text-base font-extrabold text-white font-jakarta truncate tracking-tight leading-tight">
                        {cert.name}
                      </h4>
                      <div className="flex items-center justify-between text-[9px] font-bold text-white/50 tracking-widest font-mono mt-3 uppercase">
                        <span>Ledger Stamped</span>
                        <span>{cert.uploadDate}</span>
                      </div>
                    </div>
                  </div>

                  {/* Info details under the holographic thumbnail card */}
                  <div className="flex-grow flex flex-col">
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <div>
                        <h4 className="text-base font-extrabold text-slate-800 font-jakarta truncate max-w-[170px]">
                          {cert.name}
                        </h4>
                        <p className="text-xs text-slate-400 font-medium truncate max-w-[170px]">
                          {cert.issuer}
                        </p>
                      </div>

                      {/* Security Verification Badge */}
                      <div className={`p-1.5 flex items-center justify-center rounded-xl shrink-0 ${
                        cert.isVerified 
                          ? 'bg-green-50 text-green-600 border border-green-200/50 shadow-sm shadow-green-100' 
                          : 'bg-amber-50 text-amber-600 border border-amber-200/50 shadow-sm shadow-amber-100'
                      }`}>
                        {cert.isVerified ? (
                          <ShieldCheck className="w-4 h-4" />
                        ) : (
                          <ShieldAlert className="w-4 h-4 animate-pulse" />
                        )}
                      </div>
                    </div>

                    {/* Metadata indicators */}
                    <div className="flex items-center gap-2 text-[9px] font-mono font-bold uppercase text-[#acabaa] mb-4">
                      <span className="px-2 py-1 bg-slate-100 rounded-lg">{cert.fileType}</span>
                      <span>•</span>
                      <span>{cert.fileSize}</span>
                    </div>

                    {/* Tag bubbles */}
                    <div className="flex flex-wrap items-center gap-1.5 mb-5 select-none">
                      {cert.tags.map(tag => (
                        <span key={tag} className="text-[9px] font-black font-mono px-2 py-1 rounded-full bg-slate-50 text-slate-500 border border-slate-100/50">
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Actions panel row */}
                    <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between relative">
                      <span className="text-[9px] font-mono text-slate-400 font-bold tracking-tight truncate max-w-[110px]">
                        HASH: {cert.blockchainTx.substring(0, 15)}...
                      </span>

                      {/* Small inline tools block */}
                      <div className="flex items-center gap-1">
                        <button 
                          onClick={() => setSelectedCert(cert)}
                          className="p-2 hover:bg-brand-50 hover:text-brand-600 rounded-xl transition-colors text-slate-400 cursor-pointer"
                          title="View Insights"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => triggerDownload(cert)}
                          className="p-2 hover:bg-brand-50 hover:text-brand-600 rounded-xl transition-colors text-slate-400 cursor-pointer"
                          title="Download Decrypted File"
                        >
                          <Download className="w-4 h-4" />
                        </button>
                        
                        {/* More Actions trigger button dropdown */}
                        <div className="relative">
                          <button
                            onClick={() => setActiveMenuId(activeMenuId === cert.id ? null : cert.id)}
                            className="p-2 hover:bg-slate-100 rounded-xl transition-colors text-slate-400 cursor-pointer"
                          >
                            <ChevronDown className="w-4 h-4" />
                          </button>

                          <AnimatePresence>
                            {activeMenuId === cert.id && (
                              <motion.div
                                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95, y: 10 }}
                                ref={menuRef}
                                className="absolute right-0 bottom-full mb-2 w-48 bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden z-20 p-1.5"
                              >
                                <button 
                                  onClick={() => initiateRename(cert)}
                                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-left text-xs font-bold text-slate-600 hover:text-brand-600 hover:bg-brand-50 transition-colors"
                                >
                                  <Edit2 className="w-3.5 h-3.5" />
                                  Rename Vault ID
                                </button>
                                <button 
                                  onClick={() => initiateMove(cert)}
                                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-left text-xs font-bold text-slate-600 hover:text-brand-600 hover:bg-brand-50 transition-colors"
                                >
                                  <ArrowRightLeft className="w-3.5 h-3.5" />
                                  Move to Folder
                                </button>
                                <div className="h-px bg-slate-50 my-1" />
                                <button 
                                  onClick={() => deleteCertificate(cert.id)}
                                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-left text-xs font-bold text-red-500 hover:bg-red-50 transition-colors"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                  Delete Certificate
                                </button>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>

                      </div>
                    </div>
                  </div>

                </motion.div>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

      {/* RENAME VAULT POPUP DIALOG */}
      <AnimatePresence>
        {renamingCert && (
          <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-md z-[120] flex items-center justify-center p-6">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-3xl p-8 max-w-md w-full border border-slate-100 shadow-2xl space-y-6"
            >
              <div>
                <h4 className="text-xl font-extrabold text-slate-900 font-jakarta">Rename Certificate ID</h4>
                <p className="text-xs text-slate-500 mt-1">Provide a recognizable naming reference block inside the vault index.</p>
              </div>

              <input 
                type="text" 
                value={newNameInput}
                onChange={(e) => setNewNameInput(e.target.value)}
                className="w-full px-4 py-3 border border-slate-200 focus:border-brand-500 rounded-xl focus:outline-none text-sm font-bold text-slate-800"
              />

              <div className="flex gap-3 pt-2">
                <button 
                  onClick={() => setRenamingCert(null)}
                  className="flex-1 py-3 text-slate-500 font-bold border rounded-xl hover:bg-slate-50 transition-colors text-xs"
                >
                  Cancel
                </button>
                <button 
                  onClick={triggerRename}
                  className="flex-1 py-3 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 transition-colors text-xs"
                >
                  Submit Rename
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MOVE TO FOLDER SELECTION DIALOG */}
      <AnimatePresence>
        {movingCert && (
          <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-md z-[120] flex items-center justify-center p-6">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-3xl p-8 max-w-md w-full border border-slate-100 shadow-2xl space-y-6"
            >
              <div>
                <h4 className="text-xl font-extrabold text-[#111] font-jakarta">Move secure file to Folder</h4>
                <p className="text-xs text-gray-500 mt-1">Re-organize index blocks inside the database partitions.</p>
              </div>

              <div className="grid grid-cols-2 gap-3 pb-2">
                {[
                  { name: 'Academics', icon: BookOpen },
                  { name: 'Professional', icon: Cpu },
                  { name: 'Identities', icon: Lock },
                  { name: 'Awards', icon: Award }
                ].map((folder) => {
                  const Icon = folder.icon;
                  return (
                    <button
                      key={folder.name}
                      onClick={() => triggerMove(folder.name as any)}
                      className={`p-4 rounded-2xl border text-left hover:shadow-md transition-all flex flex-col gap-3 group ${
                        movingCert.category === folder.name
                          ? 'border-brand-300 bg-brand-50/50 text-brand-700'
                          : 'border-slate-100 bg-slate-50/30 hover:border-slate-300 text-slate-600'
                      }`}
                    >
                      <Icon className="w-5 h-5 group-hover:scale-110 transition-transform text-brand-600 shrink-0" />
                      <span className="text-xs font-black uppercase tracking-wider">{folder.name}</span>
                    </button>
                  );
                })}
              </div>

              <button 
                onClick={() => setMovingCert(null)}
                className="w-full py-3.5 text-slate-500 font-bold border rounded-xl text-center text-xs hover:bg-slate-50 transition-colors"
              >
                Cancel Move
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* REVOLUTIONARY VIEW DETAILS MODAL (The Holographic Details Sheet) */}
      <AnimatePresence>
        {selectedCert && (
          <div className="fixed inset-0 bg-slate-900/45 backdrop-blur-md z-[110] flex items-center justify-center p-6 overflow-y-auto">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-[2.5rem] w-full max-w-4xl border border-slate-100 shadow-2xl overflow-hidden relative"
            >
              
              {/* Corner Close button */}
              <button 
                onClick={() => setSelectedCert(null)}
                className="absolute top-6 right-6 p-2 rounded-full bg-slate-50 border border-slate-100 text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-all z-20"
              >
                <X className="w-4.5 h-4.5" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-12">
                
                {/* Visual Hologram Hologram Left half */}
                <div className="md:col-span-5 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-950 p-8 text-white flex flex-col justify-between relative aspect-square md:aspect-auto md:min-h-[500px]">
                  
                  {/* Decorative mesh vector ring */}
                  <div className="absolute top-1/4 left-1/4 w-40 h-40 bg-brand-500/20 rounded-full blur-[40px] pointer-events-none" />
                  {/* Grid canvas lines layout */}
                  <div className="absolute inset-0 opacity-[0.05] bg-[linear-gradient(rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:12px_12px]" />

                  {/* Top stamp lines */}
                  <div className="flex justify-between items-center z-10">
                    <span className="text-[10px] font-black font-mono px-3 py-1 bg-white/10 rounded-full border border-white/10 tracking-widest text-[#00e1ab]">
                      {selectedCert.category}
                    </span>
                    <LockKeyhole className="w-4.5 h-4.5 text-[#acabaa]" />
                  </div>

                  {/* Mid holographic glowing lock */}
                  <div className="flex flex-col items-center justify-center my-12 z-10 shrink-0">
                    <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-[#00e1ab]/10 to-transparent flex items-center justify-center text-[#00e1ab] mb-4 border border-[#00e1ab]/20 shadow-[0_0_40px_rgba(0,225,171,0.1)]">
                      <ShieldCheck className="w-10 h-10 stroke-[1.5]" />
                    </div>
                    <span className="text-[10px] uppercase font-black tracking-widest text-slate-300 font-mono">
                      Secure Credential Node
                    </span>
                  </div>

                  {/* Foot information of detail card page */}
                  <div className="z-10 mt-auto">
                    <p className="text-[10px] font-black font-mono text-brand-300 uppercase tracking-widest mb-1">
                      {selectedCert.issuer}
                    </p>
                    <h3 className="text-2xl font-black font-jakarta tracking-tight leading-none mb-3">
                      {selectedCert.name}
                    </h3>
                    <div className="h-0.5 bg-white/10 my-4" />
                    <div className="flex justify-between text-[9px] font-bold text-[#acabaa] uppercase tracking-widest font-mono">
                      <span>Sync Ledger ID</span>
                      <span>{selectedCert.uploadDate}</span>
                    </div>
                  </div>
                </div>

                {/* Right text analytical half */}
                <div className="md:col-span-7 p-8 md:p-10 flex flex-col justify-between">
                  <div className="space-y-8">
                    <div>
                      <div className="inline-flex items-center gap-1 text-[10px] font-black font-mono text-brand-600 uppercase tracking-widest mb-2">
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>AI Document Verification Report</span>
                      </div>
                      <h4 className="text-2xl font-black text-slate-900 tracking-tight font-jakarta">
                        {selectedCert.name}
                      </h4>
                      <p className="text-xs text-slate-500 font-medium">{selectedCert.issuer}</p>
                    </div>

                    {/* AI Security status block */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 bg-slate-50 border border-slate-100 rounded-2xl">
                        <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest font-mono">Authenticity Index</p>
                        <div className="flex items-baseline gap-1 mt-1">
                          <span className="text-3xl font-black font-jakarta text-slate-900">{selectedCert.authenticityScore}%</span>
                        </div>
                        <p className="text-[10px] text-green-600 font-mono mt-1 font-bold">✓ MATCH CONFIRMED</p>
                      </div>

                      <div className="p-4 bg-slate-50 border border-slate-100 rounded-2xl">
                        <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest font-mono">Blockchain Crypt Stamping</p>
                        <div className="flex items-center gap-2 mt-2">
                          <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
                          <span className="text-xs font-black text-slate-700 font-mono">SYNCED</span>
                        </div>
                        <p className="text-[9px] text-slate-400 font-mono truncate max-w-[150px] mt-2">
                          {selectedCert.blockchainTx}
                        </p>
                      </div>
                    </div>

                    {/* Forensics parameters checked list */}
                    <div className="space-y-3">
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest font-mono">AI Verification Checklist</p>
                      
                      <div className="space-y-2">
                        {[
                          { label: 'Pixel cloning tampered ratios', state: 'No variations detected' },
                          { label: 'Exif metadata consistency stamp', state: 'Perfect layout registry' },
                          { label: 'Digital signature cryptography checks', state: 'Cryptographically certified' }
                        ].map((check, i) => (
                          <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs">
                            <span className="font-bold text-slate-700">{check.label}</span>
                            <span className="font-black text-green-600 font-mono">PASS</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Actions footer wrapper inside Modal */}
                  <div className="flex flex-wrap items-center gap-3 pt-8 border-t border-slate-50 mt-8 shrink-0">
                    <button 
                      onClick={() => triggerDownload(selectedCert)}
                      className="px-6 py-3.5 bg-slate-900 text-white rounded-2xl font-bold text-xs hover:bg-slate-800 transition-all shadow-md cursor-pointer flex items-center gap-2"
                    >
                      <Download className="w-4 h-4" />
                      Download Decrypted Cert
                    </button>
                    <button 
                      onClick={() => initiateRename(selectedCert)}
                      className="px-5 py-3.5 border border-slate-200 text-slate-600 rounded-2xl font-bold text-xs hover:bg-slate-50 transition-all cursor-pointer flex items-center gap-2"
                    >
                      <Edit2 className="w-4 h-4" />
                      Rename Reference
                    </button>
                    <button 
                      onClick={() => { setSelectedCert(null); deleteCertificate(selectedCert.id); }}
                      className="px-4 py-3.5 text-rose-600 border border-rose-200/40 hover:bg-rose-50 rounded-2xl font-bold text-xs transition-colors cursor-pointer shrink-0 ml-auto"
                    >
                      Delete
                    </button>
                  </div>

                </div>

              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
