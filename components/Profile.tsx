'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  User, 
  Mail, 
  Building2, 
  Calendar, 
  Award, 
  ShieldCheck, 
  Fingerprint, 
  Smartphone, 
  Edit2, 
  Lock, 
  ArrowRight, 
  Sparkles, 
  CheckCircle2, 
  FolderLock, 
  X,
  UserCheck,
  Check,
  FileKey,
  Camera,
  Trash2,
  UploadCloud,
  Loader2
} from 'lucide-react';
import { useAuth } from '@/lib/AuthContext';
import { useToast } from '@/lib/ToastContext';
import Link from 'next/link';

export default function Profile() {
  const { user, updateUser } = useAuth();
  const { toast } = useToast();
  
  // Derive all dynamic layout display variables from global user context states on the fly
  const name = user?.name || 'Snehan K.';
  const username = user?.username || '@snehansk';
  const phone = user?.phone || '+1 (650) 555-0199';
  const institution = user?.institution || 'Stanford AI Research Hub';
  const userRole = user?.userRole || 'Lead Cryptological Auditor';
  const joinedDate = user?.joinedDate || 'May 12, 2024';
  const avatarUrl = user?.avatarUrl || null;

  // Avatar Upload States
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadError, setUploadError] = useState<string | null>(null);

  // Popup modal states
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isPasswordOpen, setIsPasswordOpen] = useState(false);
  
  // Forms states initialized from derived context parameters on mount
  const [editName, setEditName] = useState(name);
  const [editUsername, setEditUsername] = useState(username);
  const [editPhone, setEditPhone] = useState(phone);
  const [editInstitution, setEditInstitution] = useState(institution);
  const [editUserRole, setEditUserRole] = useState(userRole);
  
  // Security change password password states
  const [currPassword, setCurrPassword] = useState('••••••••••••••••');
  const [newPassword, setNewPassword] = useState('');
  const [passwordFeedback, setPasswordFeedback] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Set local state variables safely upon modal open
  const handleOpenEdit = () => {
    setEditName(name);
    setEditUsername(username);
    setEditPhone(phone);
    setEditInstitution(institution);
    setEditUserRole(userRole);
    setIsEditOpen(true);
  };

  if (!user) return null;

  // Handle premium upload interactions
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate type strictly
    const validTypes = ['image/jpeg', 'image/jpg', 'image/png'];
    if (!validTypes.includes(file.type)) {
      toast.error("Format not supported. Please use JPG, JPEG, or PNG.");
      return;
    }

    // Limit to 2.5MB to preserve local storage limits safely
    if (file.size > 2.5 * 1024 * 1024) {
      toast.error("Image too large. Please select a photo below 2.5MB.");
      return;
    }

    // Interactive circular scanner animation triggered
    setIsUploading(true);
    setUploadProgress(0);
    setUploadError(null);

    const reader = new FileReader();
    reader.onload = (event) => {
      const base64String = event.target?.result as string;
      
      // Fast, futuristic loading step animation
      let currentProgress = 0;
      const interval = setInterval(() => {
        currentProgress += 10;
        setUploadProgress(currentProgress);
        
        if (currentProgress >= 100) {
          clearInterval(interval);
          setIsUploading(false);
          setUploadProgress(0);
          
          const avatarCacheKey = `certiguard_profile_avatar_${user?.id || 'guest'}`;
          localStorage.setItem(avatarCacheKey, base64String);
          updateUser({ avatarUrl: base64String });
          toast.success("Avatar uploaded and synchronized everywhere!");
        }
      }, 100);
    };

    reader.readAsDataURL(file);
  };

  const handleRemovePhoto = () => {
    const avatarCacheKey = `certiguard_profile_avatar_${user?.id || 'guest'}`;
    localStorage.removeItem(avatarCacheKey);
    updateUser({ avatarUrl: null });
    // Reset file input value so that the same photo can be uploaded again if needed
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    toast.info("Profile avatar removed.");
  };

  // Derive initials for avatar
  const initials = name
    ? name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    : user.email.slice(0, 1).toUpperCase();

  // Handle identity update submission
  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    const formattedUsername = editUsername.startsWith('@') ? editUsername : `@${editUsername}`;
    
    updateUser({ 
      name: editName,
      username: formattedUsername,
      phone: editPhone,
      institution: editInstitution,
      userRole: editUserRole
    });

    setSaveSuccess(true);
    toast.success("Profile synced across active layers!");
    setTimeout(() => {
      setSaveSuccess(false);
      setIsEditOpen(false);
    }, 1200);
  };

  // Handle password submit simulation
  const handleSavePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPassword) return;
    setPasswordFeedback(true);
    toast.success("Quantum passkey locked and verified!");
    setTimeout(() => {
      setPasswordFeedback(false);
      setNewPassword('');
      setIsPasswordOpen(false);
    }, 1500);
  };

  return (
    <div className="py-20 px-6 max-w-5xl mx-auto font-jakarta relative bg-white min-h-screen flex flex-col justify-center">
      
      {/* 🔮 Soft Floating ambient AI background rings/mesh grids */}
      <div className="absolute top-10 left-10 w-[500px] h-[500px] bg-brand-500/5 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[450px] h-[450px] bg-indigo-500/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(rgba(0,0,0,0.01)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

      {/* ⚡ HEADER TEXT CHIPS */}
      <div className="text-center mb-12 relative z-10">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-brand-50 text-brand-600 text-[10px] font-black uppercase tracking-widest rounded-full border border-brand-200/50 mb-4"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Secured Encryption Identity Hub</span>
        </motion.div>
        
        <h1 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight leading-none mb-2 font-jakarta">
          User <span className="text-gradient bg-clip-text text-transparent bg-gradient-to-r from-brand-600 to-indigo-600">Credential Profile</span>
        </h1>
        <p className="text-slate-450 text-sm font-medium">Verify your verified digital original signatures & organization parameters.</p>
      </div>

      {/* 👤 SINGLE LARGE CENTERED PREMIUM PROFILE CARD */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-3xl mx-auto relative z-10"
      >
        <div className="absolute inset-0 bg-gradient-to-tr from-brand-600/10 via-blue-500/10 to-indigo-600/10 blur-[60px] rounded-[3.5rem] pointer-events-none" />
        
        <div className="glass rounded-[2.5rem] p-8 md:p-12 relative overflow-hidden border border-brand-100/30 shadow-2xl bg-gradient-to-b from-white to-slate-50/20">
          
          {/* Top holographic stripe */}
          <div className="absolute inset-x-0 top-0 h-2 bg-gradient-to-r from-brand-500 via-indigo-500 to-purple-500" />
          
          {/* Background large ghost watermark to preserve high-end brand context */}
          <div className="absolute right-0 bottom-0 opacity-[0.02] text-[120px] font-black font-mono select-none tracking-tighter translate-x-12 translate-y-20 pointer-events-none">
            VERIFIED
          </div>

          <div className="flex flex-col md:flex-row items-center md:items-start gap-10">
            
            {/* AVATAR + STYLED SPINNING VERIFICATION RINGS */}
            <div className="relative shrink-0 flex flex-col items-center">
              <div className="relative group cursor-pointer" onClick={() => fileInputRef.current?.click()}>
                
                {/* Hidden Native File Input */}
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  accept=".jpg,.jpeg,.png"
                  className="hidden"
                />

                {/* AI pulse animation around avatar - floating ambient glow */}
                <div className="absolute -inset-4 bg-gradient-to-tr from-brand-400 via-indigo-400 to-purple-500 rounded-full opacity-20 blur-[15px] group-hover:opacity-35 transition-opacity duration-500 animate-pulse pointer-events-none" />

                {/* Animated glowing verification ring */}
                <div className="absolute -inset-2 bg-gradient-to-tr from-brand-500 via-indigo-500 to-purple-500 rounded-full opacity-40 animate-spin-slow blur-[2px] group-hover:scale-102 transition-transform duration-500" />
                <div className="absolute -inset-1 bg-white rounded-full" />
                
                {/* Circular premium avatar container & Glassmorphism border */}
                <div className="w-28 h-28 md:w-32 md:h-32 rounded-full border border-slate-200/20 shadow-xl relative overflow-hidden flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-slate-950 to-indigo-950 transition-all duration-500">
                  
                  {/* Digital screen look matrices overlay scanlines */}
                  <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:100%_4px] pointer-events-none z-10" />

                  {/* Image/Avatar Content with Hover Zoom Effect */}
                  {avatarUrl ? (
                    <motion.img 
                      src={avatarUrl} 
                      alt={name}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="w-full h-full object-cover rounded-full group-hover:scale-110 transition-transform duration-700 ease-out" 
                    />
                  ) : (
                    <div className="text-center select-none">
                      <div className="absolute inset-0 bg-gradient-to-t from-brand-500/20 to-transparent" />
                      <span className="text-white text-2xl md:text-3xl font-black tracking-tight font-jakarta bg-gradient-to-b from-white via-slate-100 to-slate-200 bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-500 inline-block">
                        {initials}
                      </span>
                    </div>
                  )}

                  {/* Upload Scanner Overlay */}
                  <AnimatePresence>
                    {isUploading && (
                      <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 bg-slate-950/85 backdrop-blur-sm z-20 flex flex-col items-center justify-center text-center p-2"
                      >
                        {/* Scanning Laser Line with self-contained Framer Motion animation */}
                        <motion.div 
                          className="absolute inset-x-0 h-0.5 bg-brand-400 shadow-[0_0_10px_#00e1ab] z-10"
                          animate={{ top: ["0%", "100%", "0%"] }}
                          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                        />
                        <Loader2 className="w-6 h-6 text-brand-400 animate-spin mb-1.5" />
                        <span className="font-mono text-[9px] font-black text-brand-400 tracking-wider">
                          UPLOADING {uploadProgress}%
                        </span>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Camera / Change Photo Overlay on Hover */}
                  <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center text-center text-white transition-all duration-300 ease-out z-10">
                    <Camera className="w-5 h-5 text-brand-400 mb-1" />
                    <span className="text-[9px] font-black uppercase tracking-wider font-mono">
                      {avatarUrl ? "Change Photo" : "Upload Photo"}
                    </span>
                  </div>

                </div>

                {/* Verification ring outer indicator */}
                <div className="absolute -bottom-2 right-1/2 translate-x-1/2 px-3 py-1 bg-green-500 border-2 border-white text-[8px] font-mono font-black text-white rounded-full flex items-center gap-1 shadow-md uppercase tracking-wider z-20">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>SECURED</span>
                </div>
              </div>

              {/* Responsive photo management quick tools underneath */}
              <div className="mt-5 flex items-center gap-2 relative z-30">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-[9px] font-black uppercase tracking-wider rounded-md border border-slate-200 transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <UploadCloud className="w-3 h-3 text-brand-500" />
                  <span>Upload</span>
                </button>
                {avatarUrl && (
                  <button
                    type="button"
                    onClick={handleRemovePhoto}
                    className="px-2.5 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-600 text-[9px] font-black uppercase tracking-wider rounded-md border border-rose-200/50 transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    <Trash2 className="w-3 h-3" />
                    <span>Remove</span>
                  </button>
                )}
              </div>

              {/* Format / Size Error Alert banner */}
              <AnimatePresence>
                {uploadError && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-56 text-center py-1.5 px-3 bg-rose-500 border border-rose-600 rounded-md text-[9px] font-mono font-black text-white uppercase tracking-wider shadow-md z-30 leading-snug"
                  >
                    {uploadError}
                  </motion.div>
                )}
              </AnimatePresence>

            </div>

            {/* DETAILED CONTENT COLUMNS */}
            <div className="flex-1 w-full text-center md:text-left space-y-6">
              
              {/* PRIMARY CREDENTIAL HEADER CHIPS */}
              <div>
                <div className="flex flex-col md:flex-row md:items-center gap-3 justify-center md:justify-start">
                  <h2 className="text-2xl md:text-3.5xl font-black text-slate-900 tracking-tight leading-none font-jakarta">
                    {name}
                  </h2>
                  <div className="flex items-center gap-2 justify-center mt-2.5 md:mt-0">
                    <span className="px-2.5 py-0.5 bg-brand-50 text-brand-600 text-[8px] font-black uppercase tracking-widest rounded-md border border-brand-200/40">
                      AI Verified User
                    </span>
                    <span className="px-2.5 py-0.5 bg-indigo-50 text-indigo-600 text-[8px] font-black uppercase tracking-widest rounded-md border border-indigo-200/40">
                      Trusted Certificate Holder
                    </span>
                  </div>
                </div>

                <p className="text-slate-400 font-mono text-xs font-bold uppercase tracking-widest mt-2">
                  Secured Address Node: <span className="text-brand-600 lowercase">{username}</span>
                </p>
              </div>

              {/* CORE METADATA GRID SECTION ONLY */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5 pt-6 border-t border-slate-100">
                
                <div className="flex items-center gap-3.5 justify-center md:justify-start">
                  <div className="w-9 h-9 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400">
                    <User className="w-4 h-4 text-brand-500" />
                  </div>
                  <div className="text-left font-sans">
                    <p className="text-[10px] uppercase font-bold text-slate-400 font-mono tracking-wider">Registry Role</p>
                    <p className="text-xs font-black text-slate-800">{userRole}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 justify-center md:justify-start">
                  <div className="w-9 h-9 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400">
                    <Building2 className="w-4 h-4 text-indigo-500" />
                  </div>
                  <div className="text-left font-sans">
                    <p className="text-[10px] uppercase font-bold text-slate-400 font-mono tracking-wider">Organization / Hub</p>
                    <p className="text-xs font-black text-slate-800">{institution}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 justify-center md:justify-start">
                  <div className="w-9 h-9 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400">
                    <Mail className="w-4 h-4 text-purple-500" />
                  </div>
                  <div className="text-left font-sans min-w-0">
                    <p className="text-[10px] uppercase font-bold text-slate-400 font-mono tracking-wider">Contact Email</p>
                    <p className="text-xs font-black text-slate-800 truncate">{user.email}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 justify-center md:justify-start">
                  <div className="w-9 h-9 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400">
                    <Smartphone className="w-4 h-4 text-teal-500" />
                  </div>
                  <div className="text-left font-sans">
                    <p className="text-[10px] uppercase font-bold text-slate-400 font-mono tracking-wider">Secure Phone Ring</p>
                    <p className="text-xs font-black text-slate-800">{phone}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 justify-center md:justify-start">
                  <div className="w-9 h-9 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400">
                    <Calendar className="w-4 h-4 text-amber-500" />
                  </div>
                  <div className="text-left font-sans">
                    <p className="text-[10px] uppercase font-bold text-slate-400 font-mono tracking-wider">Nodes Joined Date</p>
                    <p className="text-xs font-black text-slate-800">{joinedDate}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 justify-center md:justify-start">
                  <div className="w-9 h-9 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400">
                    <Award className="w-4 h-4 text-emerald-500" />
                  </div>
                  <div className="text-left font-sans">
                    <p className="text-[10px] uppercase font-bold text-slate-400 font-mono tracking-wider">Protection Rank</p>
                    <p className="text-xs font-black text-slate-800">Identity Master Level V</p>
                  </div>
                </div>

              </div>

              {/* ACTION BUTTON OPERATIONS SECTIONS */}
              <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row gap-4 items-center justify-center md:justify-start">
                <button
                  type="button"
                  onClick={handleOpenEdit}
                  className="w-full sm:w-auto px-6 py-3.5 bg-gradient-to-r from-brand-500 to-indigo-500 hover:from-brand-600 hover:to-indigo-600 text-slate-900 font-black rounded-xl text-xs uppercase tracking-widest flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-brand-500/10 hover:shadow-brand-500/20 active:scale-95 transition-all"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                  <span>Edit Identity</span>
                </button>

                <button
                  type="button"
                  onClick={() => setIsPasswordOpen(true)}
                  className="w-full sm:w-auto px-6 py-3.5 bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-700 hover:text-slate-850 font-black rounded-xl text-xs uppercase tracking-widest flex items-center justify-center gap-2 cursor-pointer active:scale-95 transition-all"
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span>Change Password</span>
                </button>

                <Link
                  href="/certificate-holder"
                  className="w-full sm:w-auto px-6 py-3.5 bg-slate-900 hover:bg-slate-800 text-white font-black rounded-xl text-xs uppercase tracking-widest flex items-center justify-center gap-2 cursor-pointer shadow-md active:scale-95 transition-all group"
                >
                  <FolderLock className="w-3.5 h-3.5 text-brand-400" />
                  <span>Open Locker</span>
                  <ArrowRight className="w-3.5 h-3.5 text-white group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>

            </div>

          </div>

        </div>
      </motion.div>

      {/* 🧩 POPUP DRAWER MODAL component: EDIT PROFILE DETAILS */}
      <AnimatePresence>
        {isEditOpen && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="bg-white border border-slate-100 rounded-[2.5rem] max-w-lg w-full overflow-hidden shadow-2xl p-8 relative flex flex-col text-left"
            >
              <div className="absolute top-4 right-4">
                <button 
                  onClick={() => setIsEditOpen(false)}
                  className="p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-700 cursor-pointer transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="mb-6">
                <div className="inline-flex py-1 px-3 bg-brand-50 border border-brand-100 rounded-md text-[9px] font-mono text-brand-600 font-extrabold uppercase mb-2">
                  Secured Authority Update
                </div>
                <h3 className="text-xl font-black text-slate-900 tracking-tight">Edit Identity Parameters</h3>
                <p className="text-xs text-slate-400 mt-1">Updates correct active seals on issuing validation reports.</p>
              </div>

              <form onSubmit={handleSaveProfile} className="space-y-4">
                <div>
                  <label className="text-[10px] font-mono font-black text-[#acabaa] uppercase tracking-wider block mb-1.5">Full Name</label>
                  <input
                    type="text"
                    required
                    className="w-full h-11 bg-slate-50 border border-slate-200 focus:border-brand-500 rounded-xl px-4 text-xs font-bold text-slate-800 outline-none transition-colors"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                  />
                </div>

                <div>
                  <label className="text-[10px] font-mono font-black text-[#acabaa] uppercase tracking-wider block mb-1.5">Username (Registry Sync Node)</label>
                  <input
                    type="text"
                    required
                    className="w-full h-11 bg-slate-50 border border-slate-200 focus:border-brand-500 rounded-xl px-4 text-xs font-bold text-slate-800 outline-none transition-colors"
                    value={editUsername}
                    onChange={(e) => setEditUsername(e.target.value)}
                  />
                </div>

                <div>
                  <label className="text-[10px] font-mono font-black text-[#acabaa] uppercase tracking-wider block mb-1.5">Registry Role</label>
                  <input
                    type="text"
                    required
                    className="w-full h-11 bg-slate-50 border border-slate-200 focus:border-brand-500 rounded-xl px-4 text-xs font-bold text-slate-800 outline-none transition-colors"
                    value={editUserRole}
                    onChange={(e) => setEditUserRole(e.target.value)}
                  />
                </div>

                <div>
                  <label className="text-[10px] font-mono font-black text-[#acabaa] uppercase tracking-wider block mb-1.5">Institution / organization</label>
                  <input
                    type="text"
                    required
                    className="w-full h-11 bg-slate-50 border border-slate-200 focus:border-brand-500 rounded-xl px-4 text-xs font-bold text-slate-800 outline-none transition-colors"
                    value={editInstitution}
                    onChange={(e) => setEditInstitution(e.target.value)}
                  />
                </div>

                <div>
                  <label className="text-[10px] font-mono font-black text-[#acabaa] uppercase tracking-wider block mb-1.5">Secure Phone Ring</label>
                  <input
                    type="text"
                    required
                    className="w-full h-11 bg-slate-50 border border-slate-200 focus:border-brand-500 rounded-xl px-4 text-xs font-bold text-slate-800 outline-none transition-colors"
                    value={editPhone}
                    onChange={(e) => setEditPhone(e.target.value)}
                  />
                </div>

                <div className="pt-4 flex gap-3">
                  <button
                    type="button"
                    onClick={() => setIsEditOpen(false)}
                    className="flex-1 py-3 border border-slate-200 text-slate-600 hover:text-slate-800 rounded-xl text-xs uppercase tracking-wider font-extrabold cursor-pointer"
                  >
                    Discard Changes
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs uppercase tracking-widest font-black flex items-center justify-center gap-2 cursor-pointer shadow-lg"
                  >
                    {saveSuccess ? (
                      <>
                        <Check className="w-4 h-4 text-brand-400" />
                        <span>Identity Synced!</span>
                      </>
                    ) : (
                      <>
                        <UserCheck className="w-4 h-4 text-brand-450" />
                        <span>Submit Secure Update</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 🧩 POPUP DRAWER MODAL component: EDIT PASSWORD */}
      <AnimatePresence>
        {isPasswordOpen && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="bg-white border border-slate-100 rounded-[2.5rem] max-w-sm w-full overflow-hidden shadow-2xl p-8 relative flex flex-col text-left"
            >
              <div className="absolute top-4 right-4">
                <button 
                  onClick={() => setIsPasswordOpen(false)}
                  className="p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-700 cursor-pointer transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="mb-6">
                <div className="inline-flex py-1 px-3 bg-purple-50 border border-purple-100 rounded-md text-[9px] font-mono text-purple-600 font-extrabold uppercase mb-2">
                  Double Cryptographic Key Update
                </div>
                <h3 className="text-xl font-black text-slate-900 tracking-tight">Key Change Vault</h3>
                <p className="text-xs text-slate-400 mt-1">Updates localized blockchain auth passkey parameters.</p>
              </div>

              <form onSubmit={handleSavePassword} className="space-y-4">
                <div>
                  <label className="text-[10px] font-mono font-black text-[#acabaa] uppercase tracking-wider block mb-1.5">Existing Password</label>
                  <input
                    type="password"
                    disabled
                    className="w-full h-11 bg-slate-100/60 border border-slate-150 rounded-xl px-4 text-xs font-bold text-slate-400 outline-none cursor-not-allowed"
                    value={currPassword}
                  />
                </div>

                <div>
                  <label className="text-[10px] font-mono font-black text-[#acabaa] uppercase tracking-wider block mb-1.5">New Quantum Passkey</label>
                  <input
                    type="password"
                    required
                    placeholder="Enter heavy secret key phrase"
                    className="w-full h-11 bg-slate-50 border border-slate-200 focus:border-brand-500 rounded-xl px-4 text-xs font-semibold text-slate-800 outline-none transition-colors"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                  />
                </div>

                <div className="pt-4 flex gap-3">
                  <button
                    type="button"
                    onClick={() => setIsPasswordOpen(false)}
                    className="flex-1 py-3 border border-slate-200 text-slate-600 hover:text-slate-800 rounded-xl text-xs uppercase tracking-wider font-extrabold cursor-pointer"
                  >
                    Discard
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs uppercase tracking-widest font-black flex items-center justify-center gap-2 cursor-pointer shadow-lg"
                  >
                    {passwordFeedback ? (
                      <>
                        <Check className="w-4 h-4 text-brand-400 animate-bounce" />
                        <span>Keys Locked!</span>
                      </>
                    ) : (
                      <>
                        <FileKey className="w-4 h-4" />
                        <span>Update Code</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
