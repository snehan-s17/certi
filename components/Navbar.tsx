'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Shield, 
  Menu, 
  X, 
  ChevronRight, 
  ChevronDown, 
  User as UserIcon, 
  History, 
  Settings, 
  LogOut, 
  FileCheck,
  FolderLock
} from 'lucide-react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from '@/lib/AuthContext';

function ProfileDropdown() {
  const { user, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = React.useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  if (!user) return null;

  const initials = user.name 
    ? user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    : user.email.slice(0, 1).toUpperCase();

  const menuItems = [
    { name: 'My Profile', icon: UserIcon, href: '/profile' },
    { name: 'Verify Certificate', icon: FileCheck, href: '/verify' },
    { name: 'Certificate Holder', icon: FolderLock, href: '/certificate-holder' },
    { name: 'Verification History', icon: History, href: '/history' },
    { name: 'Settings', icon: Settings, href: '/settings' },
  ];

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-3 p-1.5 pl-4 bg-white/50 backdrop-blur-md border border-brand-200/30 rounded-full hover:border-brand-400/50 transition-all hover:shadow-lg hover:shadow-brand-500/10 active:scale-[0.98] group"
      >
        <span className="text-sm font-bold text-slate-700 hidden sm:block">
          {user.name || user.email.split('@')[0]}
        </span>
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-600 to-blue-600 flex items-center justify-center text-white text-xs font-black shadow-lg shadow-brand-500/20 relative overflow-hidden shrink-0">
          <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
          {user.avatarUrl ? (
            <img src={user.avatarUrl} alt={user.name || 'User'} className="w-full h-full object-cover rounded-full" />
          ) : (
            initials
          )}
        </div>
        <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="absolute top-full right-0 mt-3 w-64 bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden z-[100] p-2"
          >
            <div className="px-4 py-3 border-b border-slate-50 mb-1">
              <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Account</p>
              <p className="text-sm font-bold text-slate-900 truncate">{user.email}</p>
            </div>
            
            <div className="space-y-1">
              {menuItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  prefetch={false}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 rounded-2xl text-slate-600 hover:text-brand-600 hover:bg-brand-50 transition-all group"
                >
                  <item.icon className="w-4 h-4 group-hover:scale-110 transition-transform" />
                  <span className="text-sm font-bold">{item.name}</span>
                </Link>
              ))}
            </div>

            <div className="mt-1 pt-1 border-t border-slate-50">
              <button
                onClick={() => {
                  setIsOpen(false);
                  logout();
                }}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-red-500 hover:bg-red-50 transition-all"
              >
                <LogOut className="w-4 h-4" />
                <span className="text-sm font-bold">Logout</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Navbar() {
  const { user, logout } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Features', href: '/features' },
    { name: 'How it Works', href: '/how-it-works' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 font-jakarta ${
        scrolled ? 'py-4' : 'py-6'
      }`}
    >
      <div className="container mx-auto px-6">
        <div className={`relative flex items-center justify-between rounded-full px-6 transition-all duration-300 ${
          scrolled ? 'glass py-3' : 'bg-transparent py-0'
        }`}>
          <Link href="/" prefetch={false} className="flex items-center gap-2 group">
            <div className="p-2 bg-brand-600 rounded-xl group-hover:rotate-12 transition-transform duration-300 shadow-lg shadow-brand-500/30">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-700">
              CertiGuard<span className="text-brand-600">AI</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <div className="flex items-center gap-6">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    prefetch={false}
                    className={`relative text-sm font-medium transition-colors py-1 ${
                      isActive ? 'text-brand-600' : 'text-slate-600 hover:text-brand-600'
                    }`}
                  >
                    {link.name}
                    {isActive && (
                      <motion.div
                        layoutId="nav-active"
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-600 rounded-full"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </Link>
                );
              })}
            </div>
            <div className="flex items-center">
              {user ? (
                <ProfileDropdown />
              ) : (
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link
                    href="/login"
                    prefetch={false}
                    className="relative px-8 py-2.5 rounded-full overflow-hidden flex items-center gap-2 text-sm font-bold text-slate-800 transition-all border border-brand-200/30 glass hover:border-brand-400/50 hover:shadow-[0_0_30px_rgba(124,58,237,0.2)] shadow-sm group"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-brand-500/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <span className="relative z-10 flex items-center gap-2">
                      Login
                      <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </Link>
                </motion.div>
              )}
            </div>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2 text-slate-900"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 p-6 md:hidden"
          >
            <div className="glass rounded-3xl p-6 flex flex-col gap-4">
              {user && (
                <div className="px-3 py-4 border-b border-slate-100 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-brand-600 to-blue-600 flex items-center justify-center text-white font-black shadow-lg shadow-brand-500/20 relative overflow-hidden shrink-0">
                    {user.avatarUrl ? (
                      <img src={user.avatarUrl} alt={user.name || 'User'} className="w-full h-full object-cover rounded-2xl" />
                    ) : (
                      user.name ? user.name[0].toUpperCase() : user.email[0].toUpperCase()
                    )}
                  </div>
                  <div>
                    <p className="font-black text-slate-900">{user.name || 'User'}</p>
                    <p className="text-xs font-semibold text-slate-400 truncate max-w-[180px]">{user.email}</p>
                  </div>
                </div>
              )}

              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    prefetch={false}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`text-lg font-bold py-3 border-b border-slate-100 flex items-center justify-between group ${
                      isActive ? 'text-brand-600' : 'text-slate-700'
                    }`}
                  >
                    {link.name}
                    {isActive && <div className="w-2 h-2 bg-brand-600 rounded-full" />}
                  </Link>
                );
              })}

              {user ? (
                <>
                  <Link
                    href="/profile"
                    prefetch={false}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-lg font-bold py-3 border-b border-slate-100 flex items-center gap-3 text-slate-700"
                  >
                    <UserIcon className="w-5 h-5 text-brand-600" />
                    My Profile
                  </Link>
                  <Link
                    href="/verify"
                    prefetch={false}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-lg font-bold py-3 border-b border-slate-100 flex items-center gap-3 text-slate-700"
                  >
                    <FileCheck className="w-5 h-5 text-brand-600" />
                    Verify Certificate
                  </Link>
                  <Link
                    href="/certificate-holder"
                    prefetch={false}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-lg font-bold py-3 border-b border-slate-100 flex items-center gap-3 text-slate-700"
                  >
                    <FolderLock className="w-5 h-5 text-brand-600" />
                    Certificate Holder
                  </Link>
                  <Link
                    href="/history"
                    prefetch={false}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-lg font-bold py-3 border-b border-slate-100 flex items-center gap-3 text-slate-700"
                  >
                    <History className="w-5 h-5 text-brand-600" />
                    Verification History
                  </Link>
                  <Link
                    href="/settings"
                    prefetch={false}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-lg font-bold py-3 border-b border-slate-100 flex items-center gap-3 text-slate-700"
                  >
                    <Settings className="w-5 h-5 text-brand-600" />
                    Settings
                  </Link>
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      logout();
                    }}
                    className="mt-4 w-full py-4 glass text-red-600 text-center font-black rounded-2xl border border-red-200/30 hover:border-red-400/50 transition-all flex items-center justify-center gap-2 group"
                  >
                    <LogOut className="w-5 h-5" />
                    Logout
                  </button>
                </>
              ) : (
                <Link
                  href="/login"
                  prefetch={false}
                  onClick={() => setMobileMenuOpen(false)}
                  className="mt-2 w-full py-4 glass text-slate-800 text-center font-bold rounded-2xl border border-brand-200/30 hover:border-brand-400/50 transition-all flex items-center justify-center gap-2 group"
                >
                  Login
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
