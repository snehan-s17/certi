'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  User, 
  Lock, 
  Palette, 
  Trash2, 
  Camera, 
  Check, 
  Smartphone, 
  Building2, 
  Mail, 
  ArrowLeft,
  ChevronRight,
  LogOut,
  Sparkles,
  Info,
  ShieldAlert,
  CloudLightning,
  Bell,
  Link2
} from 'lucide-react';
import { useAuth } from '@/lib/AuthContext';
import { useToast } from '@/lib/ToastContext';
import { useRouter } from 'next/navigation';

export default function Settings() {
  const { user, logout, updateUser } = useAuth();
  const { toast } = useToast();
  const router = useRouter();

  // Active Category State
  const [activeTab, setActiveTab] = useState<'profile' | 'security' | 'connections' | 'notifications' | 'appearance' | 'terminate'>('profile');
  
  // Mobile Navigation Helper: tracks if we are looking at a tab detail in mobile
  const [mobileDetailOpen, setMobileDetailOpen] = useState(false);

  // States for Profile section
  const [userName, setUserName] = useState('');
  const [userPseudonym, setUserPseudonym] = useState('');
  const [userPhone, setUserPhone] = useState('');
  const [userInstitution, setUserInstitution] = useState('');
  const [userRole, setUserRole] = useState('');

  // States for Connected Accounts
  const [googleConnected, setGoogleConnected] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('certiguard_conn_google');
      return saved !== null ? saved === 'true' : true;
    }
    return true;
  });

  const [githubConnected, setGithubConnected] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('certiguard_conn_github');
      return saved !== null ? saved === 'true' : false;
    }
    return false;
  });

  const toggleGoogle = () => {
    const nextState = !googleConnected;
    setGoogleConnected(nextState);
    if (typeof window !== 'undefined') {
      localStorage.setItem('certiguard_conn_google', String(nextState));
    }
    if (nextState) {
      toast.success("Google Account successfully linked!");
    } else {
      toast.info("Google Account disconnected.");
    }
  };

  const toggleGithub = () => {
    const nextState = !githubConnected;
    setGithubConnected(nextState);
    if (typeof window !== 'undefined') {
      localStorage.setItem('certiguard_conn_github', String(nextState));
    }
    if (nextState) {
      toast.success("GitHub Account successfully linked!");
    } else {
      toast.info("GitHub Account disconnected.");
    }
  };

  // States for Notifications
  const [notifEmail, setNotifEmail] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('certiguard_notif_email');
      return saved !== null ? saved === 'true' : true;
    }
    return true;
  });
  const [notifVerification, setNotifVerification] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('certiguard_notif_verification');
      return saved !== null ? saved === 'true' : true;
    }
    return true;
  });
  const [notifSecurity, setNotifSecurity] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('certiguard_notif_security');
      return saved !== null ? saved === 'true' : false;
    }
    return false;
  });
  const [notifAIAnalysis, setNotifAIAnalysis] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('certiguard_notif_aianalysis');
      return saved !== null ? saved === 'true' : true;
    }
    return true;
  });

  const toggleNotif = (key: string, currentVal: boolean, setVal: React.Dispatch<React.SetStateAction<boolean>>, label: string) => {
    const nextVal = !currentVal;
    setVal(nextVal);
    if (typeof window !== 'undefined') {
      localStorage.setItem(`certiguard_notif_${key}`, String(nextVal));
    }
    toast.success(`${label} Alert turned ${nextVal ? 'ON' : 'OFF'}.`);
  };
  
  // Sync profile states from user context when mounted or updated
  useEffect(() => {
    if (user) {
      const syncTimer = setTimeout(() => {
        setUserName(user.name || '');
        setUserPseudonym(user.username || '');
        setUserPhone(user.phone || '');
        setUserInstitution(user.institution || '');
        setUserRole(user.userRole || '');
      }, 0);
      return () => clearTimeout(syncTimer);
    }
  }, [user]);

  // States for Security section
  const [passwordData, setPasswordData] = useState({
    current: '',
    new: '',
    confirm: ''
  });
  const [passwordStrength, setPasswordStrength] = useState(0);

  // States for Theme section
  const [selectedTheme, setSelectedTheme] = useState<'light' | 'system'>('light');

  // Status indicators
  const [isSaving, setIsSaving] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!user) return null;

  // Photo uploads
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!['image/jpeg', 'image/jpg', 'image/png'].includes(file.type)) {
      toast.error("Please select a valid image format (JPG or PNG).");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      toast.error("Image file is too large (maximum size is 2MB).");
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const base64String = event.target?.result as string;
      const avatarCacheKey = `certiguard_profile_avatar_${user.id}`;
      localStorage.setItem(avatarCacheKey, base64String);
      updateUser({ avatarUrl: base64String });
      toast.success("Profile avatar updated successfully!");
    };
    reader.readAsDataURL(file);
  };

  const handleRemovePhoto = () => {
    const avatarCacheKey = `certiguard_profile_avatar_${user.id}`;
    localStorage.removeItem(avatarCacheKey);
    updateUser({ avatarUrl: null });
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    toast.info("Profile avatar removed.");
  };

  // Password Strength Checker
  const handlePasswordChange = (val: string) => {
    setPasswordData(prev => ({ ...prev, new: val }));
    let strength = 0;
    if (val.length >= 8) strength += 25;
    if (/[A-Z]/.test(val)) strength += 25;
    if (/[0-9]/.test(val)) strength += 25;
    if (/[^A-Za-z0-9]/.test(val)) strength += 25;
    setPasswordStrength(strength);
  };

  // Custom visual user initials inside empty avatars
  const initials = userName
    ? userName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    : user.email.slice(0, 1).toUpperCase();

  // Save profile elements dynamically
  const handleSaveProfile = () => {
    setIsSaving(true);
    setTimeout(() => {
      const formattedUsername = userPseudonym.startsWith('@') ? userPseudonym : `@${userPseudonym}`;
      updateUser({
        name: userName,
        username: formattedUsername,
        phone: userPhone,
        institution: userInstitution,
        userRole: userRole
      });
      setIsSaving(false);
      toast.success("Profile details updated successfully!");
    }, 800);
  };

  // Secure Sign out
  const handleLogout = () => {
    setIsLoggingOut(true);
    setTimeout(() => {
      logout();
      toast.success("Logged out successfully.");
    }, 1200);
  };

  // Account erasure simulation
  const handleTerminateAccount = () => {
    setShowDeleteModal(false);
    toast.error("Wiping active credential records...");
    setIsLoggingOut(true);
    setTimeout(() => {
      logout();
      router.push('/');
    }, 1800);
  };

  // Main Category Array
  const menuCategories = [
    { id: 'profile' as const, label: 'Profile Information', icon: User, desc: 'Update details and profile picture' },
    { id: 'security' as const, label: 'Security & Password', icon: Lock, desc: 'Manage access token security credentials' },
    { id: 'connections' as const, label: 'Connected Accounts', icon: Link2, desc: 'Federate authentication with partner providers' },
    { id: 'notifications' as const, label: 'Notifications', icon: Bell, desc: 'Configure email alerts and system logs' },
    { id: 'appearance' as const, label: 'Appearance', icon: Palette, desc: 'Personalize the overall theme settings' },
    { id: 'terminate' as const, label: 'Terminate Account', icon: Trash2, desc: 'Erase credential node and archive ledger', isDanger: true }
  ];

  const currentCategory = menuCategories.find(c => c.id === activeTab);

  return (
    <div className="py-12 md:py-16 px-4 sm:px-6 md:px-8 max-w-6xl mx-auto font-sans text-slate-800 relative z-10 leading-relaxed min-h-screen">
      
      {/* Dynamic Header */}
      <div className="mb-10 md:mb-14">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-purple-50 text-purple-600 text-[10px] font-black uppercase tracking-widest rounded-full border border-purple-200/50 mb-4 font-mono">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Sync Authority Engine</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight mb-2 font-jakarta">
          Settings
        </h1>
        <p className="text-sm text-slate-500 font-medium">
          Manage your account profile, passkeys, and dashboard visual interfaces.
        </p>
      </div>

      {/* Main Settings Panel Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT TAB LIST - SIDEBAR */}
        <div className={`lg:col-span-4 space-y-6 ${mobileDetailOpen ? 'hidden lg:block' : 'block'}`}>
          
          {/* Quick User Card Summary */}
          <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow">
            <div className="relative w-14 h-14 rounded-2xl bg-gradient-to-tr from-purple-500 to-indigo-500 p-0.5 shrink-0 shadow-sm">
              <div className="w-full h-full rounded-[14px] bg-white flex items-center justify-center overflow-hidden">
                {user.avatarUrl ? (
                  <img src={user.avatarUrl} alt={user.name || 'User'} className="w-full h-full object-cover rounded-[14px]" referrerPolicy="no-referrer" />
                ) : (
                  <span className="text-lg font-extrabold text-purple-600">{initials}</span>
                )}
              </div>
            </div>
            <div className="overflow-hidden min-w-0 flex-1">
              <h2 className="text-base font-bold text-slate-900 truncate leading-tight">{userName || user.email.split('@')[0]}</h2>
              <p className="text-xs text-slate-400 font-medium truncate mt-1">{user.email}</p>
            </div>
          </div>

          {/* Clean Rounded Tabs */}
          <div className="bg-white rounded-3xl p-3 border border-slate-100 shadow-sm space-y-1">
            {menuCategories.map((category) => {
              const Icon = category.icon;
              const isSelected = activeTab === category.id;
              return (
                <button
                  key={category.id}
                  onClick={() => {
                    setActiveTab(category.id);
                    setMobileDetailOpen(true);
                  }}
                  className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl text-sm font-semibold transition-all text-left group ${
                    isSelected 
                      ? category.isDanger 
                        ? 'bg-rose-50 text-rose-600 font-bold' 
                        : 'bg-purple-50 text-purple-700 font-bold'
                      : category.isDanger 
                        ? 'text-rose-500 hover:bg-rose-50/50' 
                        : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  <div className={`p-1.5 rounded-xl transition-all shrink-0 ${
                    isSelected 
                      ? category.isDanger ? 'bg-rose-100' : 'bg-purple-100' 
                      : 'bg-slate-100 text-slate-400 group-hover:bg-slate-250'
                  }`}>
                    <Icon className="w-4 h-4 shrink-0 transition-transform group-hover:scale-105" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="truncate leading-tight">{category.label}</p>
                  </div>
                  <ChevronRight className={`w-4 h-4 opacity-40 shrink-0 transition-all ${isSelected ? 'translate-x-[2px] opacity-80' : 'group-hover:translate-x-[2px]'}`} />
                </button>
              );
            })}
          </div>

          {/* Sign Out Trigger */}
          <button 
            type="button"
            onClick={handleLogout}
            disabled={isLoggingOut}
            className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-slate-50 hover:bg-slate-100 text-slate-600 hover:text-slate-800 font-semibold rounded-2xl transition-all border border-slate-100 disabled:opacity-50 hover:shadow-sm"
          >
            <LogOut className="w-4 h-4 text-slate-500 group-hover:text-slate-700" />
            {isLoggingOut ? 'Signing out...' : 'Sign Out'}
          </button>
        </div>

        {/* RIGHT DETAILS PANEL - CORRESPONDING VIEW */}
        <div className={`lg:col-span-8 ${!mobileDetailOpen ? 'hidden lg:block' : 'block'}`}>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2, ease: "easeInOut" }}
              className="bg-white rounded-3xl border border-slate-100 p-6 md:p-8 shadow-sm space-y-8"
            >
              {/* Back action for mobile display */}
              {mobileDetailOpen && (
                <button 
                  onClick={() => setMobileDetailOpen(false)}
                  className="flex lg:hidden items-center gap-2 mb-6 text-xs font-extrabold text-purple-600 border border-purple-100 px-3.5 py-1.5 rounded-full bg-purple-50/40"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Back to Settings Index
                </button>
              )}

              {/* Title Header area */}
              <div className="pb-6 border-b border-slate-100 flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <h3 className="text-xl font-bold text-slate-900 font-jakarta">{currentCategory?.label}</h3>
                  <p className="text-xs text-slate-400 font-medium">{currentCategory?.desc}</p>
                </div>
                <div className={`p-3 rounded-2xl ${currentCategory?.isDanger ? 'bg-rose-50 text-rose-500' : 'bg-purple-50 text-purple-600'}`}>
                  {currentCategory && React.createElement(currentCategory.icon, { className: "w-5 h-5" })}
                </div>
              </div>

              {/* SECTION: PROFILE DETAILS */}
              {activeTab === 'profile' && (
                <div className="space-y-8">
                  
                  {/* Photo Edit Row */}
                  <div className="flex flex-col sm:flex-row gap-6 items-center">
                    <div className="relative group shrink-0">
                      <div className="w-24 h-24 rounded-2xl bg-slate-50 p-0.5 border border-slate-150 overflow-hidden relative shadow-inner">
                        {user.avatarUrl ? (
                          <img src={user.avatarUrl} alt="Avatar" className="w-full h-full object-cover rounded-2xl absolute inset-0" referrerPolicy="no-referrer" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-2xl font-extrabold text-purple-600 bg-white">
                            {initials}
                          </div>
                        )}
                        
                        <div 
                          onClick={() => fileInputRef.current?.click()}
                          className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all duration-200 cursor-pointer"
                        >
                          <Camera className="w-5 h-5 text-white" />
                        </div>
                      </div>

                      <button
                        type="button" 
                        onClick={() => fileInputRef.current?.click()}
                        className="absolute -bottom-1 -right-1 w-7 h-7 bg-purple-600 hover:bg-purple-700 text-white rounded-lg shadow-md flex items-center justify-center transition-all"
                        title="Upload Avatar"
                      >
                        <Camera className="w-3.5 h-3.5" />
                      </button>
                      <input 
                        type="file" 
                        ref={fileInputRef} 
                        onChange={handleFileChange} 
                        accept=".jpg,.jpeg,.png" 
                        className="hidden" 
                      />
                    </div>

                    <div className="text-center sm:text-left space-y-1.5 flex-1 min-w-0">
                      <h4 className="text-sm font-bold text-slate-800">Your Profile Picture</h4>
                      <p className="text-xs text-slate-400 leading-normal">
                        Supports JPEG, JPG or PNG. Image parameters are saved instantly in your drive.
                      </p>
                      
                      {user.avatarUrl && (
                        <button 
                          type="button"
                          onClick={handleRemovePhoto}
                          className="text-xs text-rose-500 font-bold hover:underline py-1 mt-1 block"
                        >
                          Remove Current Photo
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Settings Input Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 px-1">Full Name</label>
                      <input 
                        type="text" 
                        value={userName} 
                        onChange={(e) => setUserName(e.target.value)} 
                        placeholder="e.g. John Doe"
                        className="w-full bg-slate-50 border-0 rounded-2xl px-5 py-3.5 text-sm font-semibold focus:bg-white focus:ring-2 focus:ring-purple-500/20 focus:outline-none transition-all placeholder:text-slate-300" 
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 px-1">Username Alias</label>
                      <input 
                        type="text" 
                        value={userPseudonym} 
                        onChange={(e) => setUserPseudonym(e.target.value)} 
                        placeholder="e.g. @johndoe"
                        className="w-full bg-slate-50 border-0 rounded-2xl px-5 py-3.5 text-sm font-semibold focus:bg-white focus:ring-2 focus:ring-purple-500/20 focus:outline-none transition-all placeholder:text-slate-300" 
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 px-1">Contact Email (Disabled)</label>
                      <div className="relative">
                        <input 
                          type="email" 
                          value={user.email} 
                          disabled 
                          className="w-full bg-slate-100 border-0 text-slate-400 rounded-2xl px-5 py-3.5 text-sm font-semibold cursor-not-allowed pl-12" 
                        />
                        <Mail className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 px-1">Phone Number</label>
                      <div className="relative">
                        <input 
                          type="text" 
                          value={userPhone} 
                          onChange={(e) => setUserPhone(e.target.value)} 
                          placeholder="+1 (650) 555-0199"
                          className="w-full bg-slate-50 border-0 rounded-2xl px-5 py-3.5 text-sm font-semibold focus:bg-white focus:ring-2 focus:ring-purple-500/20 focus:outline-none transition-all pl-12 description:text-slate-300" 
                        />
                        <Smartphone className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 px-1">Institution Name</label>
                      <div className="relative">
                        <input 
                          type="text" 
                          value={userInstitution} 
                          onChange={(e) => setUserInstitution(e.target.value)} 
                          placeholder="e.g. Stanford University"
                          className="w-full bg-slate-50 border-0 rounded-2xl px-5 py-3.5 text-sm font-semibold focus:bg-white focus:ring-2 focus:ring-purple-500/20 focus:outline-none transition-all pl-12 placeholder:text-slate-300" 
                        />
                        <Building2 className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 px-1">Institutional Role</label>
                      <div className="relative">
                        <input 
                          type="text" 
                          value={userRole} 
                          onChange={(e) => setUserRole(e.target.value)} 
                          placeholder="e.g. CS Faculty Researcher"
                          className="w-full bg-slate-50 border-0 rounded-2xl px-5 py-3.5 text-sm font-semibold focus:bg-white focus:ring-2 focus:ring-purple-500/20 focus:outline-none transition-all pl-12 placeholder:text-slate-300" 
                        />
                        <Sparkles className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                      </div>
                    </div>
                  </div>

                  {/* Submission row */}
                  <div className="pt-4 border-t border-slate-100 flex justify-end">
                    <button
                      type="button"
                      onClick={handleSaveProfile}
                      disabled={isSaving}
                      className="px-6 py-3.5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-bold rounded-2xl transition-all shadow-sm active:scale-[0.98] disabled:opacity-50 flex items-center justify-center gap-2 text-sm cursor-pointer"
                    >
                      {isSaving ? 'SynchronizingDetails...' : 'Save Settings'}
                    </button>
                  </div>

                </div>
              )}

              {/* SECTION: SECURITY & PASSWORD */}
              {activeTab === 'security' && (
                <div className="space-y-8">
                  
                  <div className="space-y-6">
                    <h4 className="text-sm font-bold text-slate-800">Update Secure Ledger Password</h4>
                    
                    <div className="space-y-4">
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="text-xs font-bold text-slate-550 px-1">Current Password</label>
                          <input 
                            type="password" 
                            placeholder="Current active passkey"
                            value={passwordData.current} 
                            onChange={(e) => setPasswordData(prev => ({ ...prev, current: e.target.value }))}
                            className="w-full bg-slate-50 border-0 rounded-2xl px-5 py-3 text-sm font-semibold focus:bg-white focus:ring-2 focus:ring-purple-500/20 focus:outline-none transition-all placeholder:text-slate-300"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="text-xs font-bold text-slate-550 px-1">New Password</label>
                          <input 
                            type="password" 
                            placeholder="Min 8 characters"
                            value={passwordData.new} 
                            onChange={(e) => handlePasswordChange(e.target.value)}
                            className="w-full bg-slate-50 border-0 rounded-2xl px-5 py-3 text-sm font-semibold focus:bg-white focus:ring-2 focus:ring-purple-500/20 focus:outline-none transition-all placeholder:text-slate-300"
                          />
                          {passwordData.new && (
                            <div className="mt-2.5 px-1">
                              <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                                <span>Password Strength</span>
                                <span className={passwordStrength > 70 ? 'text-emerald-600' : passwordStrength > 40 ? 'text-amber-500' : 'text-rose-500'}>
                                  {passwordStrength > 70 ? 'Strong Key' : passwordStrength > 40 ? 'Moderate' : 'Unsecured'}
                                </span>
                              </div>
                              <div className="h-1 bg-slate-100 rounded-full overflow-hidden flex gap-0.5">
                                <div className={`h-full ${passwordStrength >= 25 ? 'bg-rose-450 bg-rose-500' : 'bg-slate-200'}`} style={{ width: '25%' }} />
                                <div className={`h-full ${passwordStrength >= 50 ? 'bg-amber-450 bg-amber-500' : 'bg-slate-200'}`} style={{ width: '25%' }} />
                                <div className={`h-full ${passwordStrength >= 75 ? 'bg-emerald-450 bg-emerald-500' : 'bg-slate-200'}`} style={{ width: '25%' }} />
                                <div className={`h-full ${passwordStrength >= 100 ? 'bg-purple-600' : 'bg-slate-200'}`} style={{ width: '25%' }} />
                              </div>
                            </div>
                          )}
                        </div>

                        <div className="space-y-1">
                          <label className="text-xs font-bold text-slate-550 px-1">Confirm New Password</label>
                          <input 
                            type="password" 
                            placeholder="Repeat new credentials"
                            value={passwordData.confirm} 
                            onChange={(e) => setPasswordData(prev => ({ ...prev, confirm: e.target.value }))}
                            className="w-full bg-slate-50 border-0 rounded-2xl px-5 py-3 text-sm font-semibold focus:bg-white focus:ring-2 focus:ring-purple-500/20 focus:outline-none transition-all placeholder:text-slate-300"
                          />
                        </div>
                      </div>

                    </div>

                    <div className="pt-2 flex justify-end">
                      <button 
                        type="button"
                        onClick={() => {
                          if (!passwordData.current || !passwordData.new || !passwordData.confirm) {
                            toast.error("Please fill in all password fields.");
                            return;
                          }
                          if (passwordData.new !== passwordData.confirm) {
                            toast.error("Passwords do not match.");
                            return;
                          }
                          toast.success("Security password updated successfully!");
                          setPasswordData({ current: '', new: '', confirm: '' });
                          setPasswordStrength(0);
                        }}
                        className="px-5 py-3 bg-slate-900 hover:bg-slate-850 text-white font-bold rounded-2xl text-xs transition-all tracking-wider uppercase cursor-pointer"
                      >
                        Update Credentials
                      </button>
                    </div>

                  </div>

                </div>
              )}

              {/* SECTION: APPEARANCE */}
              {activeTab === 'appearance' && (
                <div className="space-y-8">
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    
                    {/* Light Option representation */}
                    <button
                      type="button"
                      onClick={() => setSelectedTheme('light')}
                      className={`p-5 rounded-2xl border text-left group transition-all relative overflow-hidden ${
                        selectedTheme === 'light' 
                          ? 'border-purple-500 bg-purple-50/20 shadow-sm' 
                          : 'border-slate-100 bg-slate-50 hover:bg-slate-100/50'
                      }`}
                    >
                      <div className="w-full h-24 bg-white rounded-xl mb-4 overflow-hidden relative border border-slate-150">
                        <div className="absolute inset-0 p-3 space-y-1.5 bg-gradient-to-b from-purple-50/20 to-white">
                          <div className="h-2 w-1/3 bg-slate-200 rounded" />
                          <div className="h-3 w-3/4 bg-purple-100 rounded" />
                          <div className="flex gap-1.5 pt-1.5">
                            <div className="h-4 w-10 bg-purple-600 rounded" />
                            <div className="h-4 w-10 bg-slate-100 rounded" />
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="text-sm font-bold text-slate-800">Light Theme</h4>
                          <p className="text-xs text-slate-400">Default bright clinical contrast</p>
                        </div>
                        {selectedTheme === 'light' && (
                          <div className="w-5 h-5 bg-purple-600 rounded-full flex items-center justify-center text-white shrink-0">
                            <Check className="w-3 h-3" />
                          </div>
                        )}
                      </div>
                    </button>

                    {/* System Option representation */}
                    <button
                      type="button"
                      onClick={() => setSelectedTheme('system')}
                      className={`p-5 rounded-2xl border text-left group transition-all relative overflow-hidden ${
                        selectedTheme === 'system' 
                          ? 'border-purple-500 bg-purple-50/20 shadow-sm' 
                          : 'border-slate-100 bg-slate-50 hover:bg-slate-100/50'
                      }`}
                    >
                      <div className="w-full h-24 bg-slate-200 rounded-xl mb-4 overflow-hidden relative border border-slate-150">
                        <div className="absolute inset-0 bg-gradient-to-r from-white via-white to-slate-800 p-3 space-y-1.5">
                          <div className="h-2 w-1/3 bg-slate-200 rounded" />
                          <div className="h-3 w-3/4 bg-slate-350 rounded" />
                          <div className="flex gap-1.5 pt-1.5">
                            <div className="h-4 w-10 bg-purple-400 rounded" />
                            <div className="h-4 w-10 bg-slate-400 rounded" />
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="text-sm font-bold text-slate-800">System Sync</h4>
                          <p className="text-xs text-slate-400">Matches native browser settings</p>
                        </div>
                        {selectedTheme === 'system' && (
                          <div className="w-5 h-5 bg-purple-600 rounded-full flex items-center justify-center text-white shrink-0">
                            <Check className="w-3 h-3" />
                          </div>
                        )}
                      </div>
                    </button>

                  </div>

                  <div className="p-4 bg-amber-50 rounded-xl border border-amber-100 flex items-start gap-3">
                    <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <p className="text-[11px] text-amber-700 leading-normal font-medium">
                      CertiGuard dynamically optimizes client contrast according to high-contrast guidelines. Deep dark modes are automatically governed by system parameters.
                    </p>
                  </div>

                </div>
              )}

              {/* SECTION: CONNECTED ACCOUNTS */}
              {activeTab === 'connections' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                    {/* Google Connected Account Card */}
                    <div className="bg-white hover:shadow-[0_0_24px_rgba(168,85,247,0.06)] hover:border-purple-200/50 transition-all duration-300 relative rounded-2xl p-5 border border-slate-100 flex flex-col justify-between h-[180px]">
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <div className="w-10 h-10 bg-slate-50 border border-slate-100/85 rounded-xl flex items-center justify-center shadow-inner">
                            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                              <path d="M5.84 14.1c-.22-.66-.35-1.36-.35-2.1s.13-1.44.35-2.1V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.84z" fill="#FBBC05" />
                              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335" />
                            </svg>
                          </div>
                          <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider ${
                            googleConnected 
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' 
                              : 'bg-slate-50 text-slate-400 border border-slate-100'
                          }`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${googleConnected ? 'bg-emerald-500 animate-pulse' : 'bg-slate-350'}`} />
                            {googleConnected ? 'Connected' : 'Not Connected'}
                          </span>
                        </div>
                        <h4 className="text-sm font-bold text-slate-900">Google Account</h4>
                        <p className="text-xs text-slate-400 mt-1">Federate login with Google OAuth links</p>
                      </div>
                      
                      <div className="pt-2">
                        <button
                          type="button"
                          onClick={toggleGoogle}
                          className={`w-full py-2 rounded-xl text-xs font-bold transition-all border ${
                            googleConnected 
                              ? 'border-slate-200 hover:bg-slate-50 text-slate-650' 
                              : 'border-purple-200 bg-purple-50/50 hover:bg-purple-50 text-purple-650'
                          }`}
                        >
                          {googleConnected ? 'Disconnect' : 'Connect'}
                        </button>
                      </div>
                    </div>

                    {/* GitHub Connected Account Card */}
                    <div className="bg-white hover:shadow-[0_0_24px_rgba(168,85,247,0.06)] hover:border-purple-200/50 transition-all duration-300 relative rounded-2xl p-5 border border-slate-100 flex flex-col justify-between h-[180px]">
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <div className="w-10 h-10 bg-slate-50 border border-slate-100/85 rounded-xl flex items-center justify-center shadow-inner">
                            <svg className="w-5 h-5 text-slate-850 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                              <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.47715 2 2 6.47715 2 12C2 16.42 4.87 20.17 8.85 21.5C9.35 21.58 9.53 21.28 9.53 21.02C9.53 20.78 9.52 19.98 9.52 19.13C7 19.67 6.35 18.17 6.15 17.6C6.04 17.32 5.56 16.44 5.14 16.2C4.79 16.01 4.29 15.55 5.13 15.54C5.92 15.53 6.48 16.27 6.67 16.57C7.57 18.09 9.02 17.66 9.6 17.4C9.69 16.75 9.95 16.31 10.24 16.06C8.01 15.81 5.68 14.95 5.68 11.12C5.68 10.03 6.07 9.13 6.71 8.43C6.61 8.18 6.26 7.15 6.81 5.78C6.81 5.78 7.65 5.51 9.56 6.8C10.36 6.58 11.21 6.47 12 6.47C12.79 6.47 13.64 6.58 14.44 6.8C16.35 5.5 17.19 5.78 17.19 5.78C17.74 7.15 17.39 8.18 17.29 8.43C17.93 9.13 18.32 10.02 18.32 11.12C18.32 14.96 15.98 15.8 13.75 16.05C14.11 16.36 14.42 16.97 14.42 17.91C14.42 19.26 14.41 20.35 14.41 20.68C14.41 20.68 14.59 21.26 15.1 21.16C19.09 19.82 22 16.07 22 12C22 6.47715 17.5228 2 12 2Z" />
                            </svg>
                          </div>
                          <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider ${
                            githubConnected 
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' 
                              : 'bg-slate-50 text-slate-400 border border-slate-100'
                          }`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${githubConnected ? 'bg-emerald-500 animate-pulse' : 'bg-slate-350'}`} />
                            {githubConnected ? 'Connected' : 'Not Connected'}
                          </span>
                        </div>
                        <h4 className="text-sm font-bold text-slate-900">GitHub Account</h4>
                        <p className="text-xs text-slate-400 mt-1">Deploy credentials through code repository sync</p>
                      </div>
                      
                      <div className="pt-2">
                        <button
                          type="button"
                          onClick={toggleGithub}
                          className={`w-full py-2 rounded-xl text-xs font-bold transition-all border ${
                            githubConnected 
                              ? 'border-slate-200 hover:bg-slate-50 text-slate-650' 
                              : 'border-purple-200 bg-purple-50/50 hover:bg-purple-50 text-purple-650'
                          }`}
                        >
                          {githubConnected ? 'Disconnect' : 'Connect'}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* SECTION: NOTIFICATIONS */}
              {activeTab === 'notifications' && (
                <div className="space-y-6 pt-2">
                  <div className="bg-slate-50/50 rounded-2xl border border-slate-100 divide-y divide-slate-100 overflow-hidden">
                    {/* Toggle Email */}
                    <div className="p-5 flex items-center justify-between gap-4 transition-colors hover:bg-white">
                      <div className="space-y-1">
                        <h4 className="text-sm font-bold text-slate-800">Email Notifications</h4>
                        <p className="text-xs text-slate-450 leading-normal">
                          Receive verification log digests and account summaries in your mailbox.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleNotif('email', notifEmail, setNotifEmail, 'Email Notification')}
                        className={`w-10 h-6 rounded-full p-0.5 transition-colors duration-300 shrink-0 focus:outline-none focus:ring-2 focus:ring-purple-500/20 ${
                          notifEmail ? 'bg-purple-600' : 'bg-slate-200'
                        }`}
                      >
                        <div
                          className={`w-5 h-5 bg-white rounded-full shadow-sm transform transition-transform duration-300 ${
                            notifEmail ? 'translate-x-4' : 'translate-x-0'
                          }`}
                        />
                      </button>
                    </div>

                    {/* Toggle Verification Alerts */}
                    <div className="p-5 flex items-center justify-between gap-4 transition-colors hover:bg-white">
                      <div className="space-y-1">
                        <h4 className="text-sm font-bold text-slate-800">Verification Alerts</h4>
                        <p className="text-xs text-slate-450 leading-normal">
                          Receive real-time alerts when certificate tampering or mismatch error is detected.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleNotif('verification', notifVerification, setNotifVerification, 'Verification Alert')}
                        className={`w-10 h-6 rounded-full p-0.5 transition-colors duration-300 shrink-0 focus:outline-none focus:ring-2 focus:ring-purple-500/20 ${
                          notifVerification ? 'bg-purple-600' : 'bg-slate-200'
                        }`}
                      >
                        <div
                          className={`w-5 h-5 bg-white rounded-full shadow-sm transform transition-transform duration-300 ${
                            notifVerification ? 'translate-x-4' : 'translate-x-0'
                          }`}
                        />
                      </button>
                    </div>

                    {/* Toggle Security Alerts */}
                    <div className="p-5 flex items-center justify-between gap-4 transition-colors hover:bg-white">
                      <div className="space-y-1">
                        <h4 className="text-sm font-bold text-slate-800">Security Alerts</h4>
                        <p className="text-xs text-slate-450 leading-normal">
                          Instant notifications regarding login location updates.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleNotif('security', notifSecurity, setNotifSecurity, 'Security Alerts')}
                        className={`w-10 h-6 rounded-full p-0.5 transition-colors duration-300 shrink-0 focus:outline-none focus:ring-2 focus:ring-purple-500/20 ${
                          notifSecurity ? 'bg-purple-600' : 'bg-slate-200'
                        }`}
                      >
                        <div
                          className={`w-5 h-5 bg-white rounded-full shadow-sm transform transition-transform duration-300 ${
                            notifSecurity ? 'translate-x-4' : 'translate-x-0'
                          }`}
                        />
                      </button>
                    </div>

                    {/* Toggle AI Analysis */}
                    <div className="p-5 flex items-center justify-between gap-4 transition-colors hover:bg-white">
                      <div className="space-y-1">
                        <h4 className="text-sm font-bold text-slate-800">AI Analysis Completion Alerts</h4>
                        <p className="text-xs text-slate-450 leading-normal">
                          Alert once deep layout analysis on documents is completed by secure AI models.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleNotif('aianalysis', notifAIAnalysis, setNotifAIAnalysis, 'AI Analysis Completion')}
                        className={`w-10 h-6 rounded-full p-0.5 transition-colors duration-300 shrink-0 focus:outline-none focus:ring-2 focus:ring-purple-500/20 ${
                          notifAIAnalysis ? 'bg-purple-600' : 'bg-slate-200'
                        }`}
                      >
                        <div
                          className={`w-5 h-5 bg-white rounded-full shadow-sm transform transition-transform duration-300 ${
                            notifAIAnalysis ? 'translate-x-4' : 'translate-x-0'
                          }`}
                        />
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* SECTION: TERMINATE ACCOUNT */}
              {activeTab === 'terminate' && (
                <div className="space-y-6">
                  
                  <div className="p-6 bg-rose-50 border border-rose-100 rounded-2xl space-y-4">
                    <h4 className="text-sm font-bold text-rose-800 flex items-center gap-2">
                      <ShieldAlert className="w-4 h-4" />
                      Critical Account Liquidation
                    </h4>
                    <p className="text-xs text-rose-600 leading-relaxed font-semibold">
                      Terminating your profile will purge all local drive caches, verified credential certificates, and verification history maps permanently. This action is absolutely irreversible.
                    </p>
                    
                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={() => setShowDeleteModal(true)}
                        className="px-5 py-3 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-bold tracking-wider uppercase transition-all shadow-sm shadow-rose-600/10 active:scale-[0.98] cursor-pointer"
                      >
                        Terminate Account
                      </button>
                    </div>
                  </div>

                </div>
              )}

            </motion.div>
          </AnimatePresence>
        </div>

      </div>

      {/* TERMINATE CONFIRMATION MODAL */}
      <AnimatePresence>
        {showDeleteModal && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-[1000] flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white border border-slate-100 rounded-3xl p-6 max-w-sm w-full shadow-2xl relative text-left"
            >
              <h4 className="text-base font-extrabold text-slate-900 mb-2 font-jakarta">Terminate Account</h4>
              <p className="text-xs text-slate-500 mb-6 leading-relaxed">
                This action will permanently delete your account and certificate history.
              </p>
              
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowDeleteModal(false)}
                  className="flex-1 py-3 border border-slate-200 hover:bg-slate-50 text-slate-600 rounded-xl text-xs font-bold uppercase tracking-wider"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleTerminateAccount}
                  className="flex-1 py-3 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-bold uppercase tracking-wider shadow-md shadow-rose-600/10"
                >
                  Confirm Termination
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
