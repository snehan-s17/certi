'use client';

import React from 'react';
import { Shield, Github, Twitter, Linkedin, Mail } from 'lucide-react';
import Link from 'next/link';

export default function Footer() {
  const productLinks = [
    { name: 'Home', href: '/' },
    { name: 'How It Works', href: '/how-it-works' },
    { name: 'Rules', href: '#' },
  ];

  const companyLinks = [
    { name: 'Contact', href: '/contact' },
    { name: 'Privacy Policy', href: '#' },
    { name: 'Terms of Service', href: '#' },
  ];

  const socialLinks = [
    { icon: Twitter, label: 'Twitter', href: '#' },
    { icon: Github, label: 'GitHub', href: '#' },
    { icon: Linkedin, label: 'LinkedIn', href: '#' },
    { icon: Mail, label: 'Email', href: 'mailto:support@certiguard.ai' }
  ];

  return (
    <footer id="footer-main" className="bg-gradient-to-b from-white via-slate-50/10 to-slate-50/40 border-t border-slate-100 py-12 md:py-16 relative z-10">
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        
        {/* Modern 3-section Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 pb-10 border-b border-slate-100">
          
          {/* LEFT COLUMN: BRAND */}
          <div className="md:col-span-6 flex flex-col items-start space-y-5 max-w-sm">
            <Link id="footer-logo-link" href="/" prefetch={false} className="flex items-center gap-2 group">
              <div 
                id="footer-logo-shield-container"
                className="p-2 bg-purple-600 rounded-xl group-hover:rotate-6 transition-all duration-300 shadow-md shadow-purple-500/10 group-hover:shadow-[0_0_15px_rgba(168,85,247,0.35)]"
              >
                <Shield id="footer-logo-shield" className="w-4.5 h-4.5 text-white" />
              </div>
              <span id="footer-logo-text" className="text-base font-extrabold tracking-tight text-slate-900 font-jakarta">
                CertiGuard<span className="text-purple-600">AI</span>
              </span>
            </Link>
            
            <p 
              id="js6g0u" 
              className="text-xs text-slate-500 leading-relaxed font-normal"
            >
              Securing professional integrity with advanced AI-powered certificate forgery detection. Verified once, trusted forever.
            </p>

            {/* Social Icons inside Left Section */}
            <div className="flex gap-2.5 pt-1">
              {socialLinks.map((social) => (
                <Link 
                  id={`footer-social-btn-${social.label.toLowerCase()}`}
                  key={social.label} 
                  href={social.href} 
                  prefetch={false}
                  className="w-8 h-8 rounded-lg bg-slate-50/80 hover:bg-white flex items-center justify-center text-slate-400 hover:text-purple-600 hover:border-purple-200 transition-all duration-300 border border-slate-100/50 shadow-sm hover:shadow-[0_0_12px_rgba(168,85,247,0.12)] hover:-translate-y-0.5 active:scale-95"
                  title={social.label}
                >
                  <social.icon className="w-3.5 h-3.5" />
                </Link>
              ))}
            </div>
          </div>

          {/* MIDDLE COLUMN: PRODUCT */}
          <div className="md:col-span-3 flex flex-col items-start space-y-4">
            <h4 
              id="9dx9zr" 
              className="text-slate-900 font-bold font-jakarta text-[11px] uppercase tracking-[0.2em]"
            >
              PRODUCT
            </h4>
            <ul className="flex flex-col gap-2.5">
              {productLinks.map((link) => (
                <li key={link.name}>
                  <Link 
                    id={`footer-product-link-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
                    href={link.href} 
                    prefetch={false}
                    className="text-xs text-slate-500 hover:text-purple-600 font-medium transition-all duration-200 relative py-0.5 border-b border-transparent hover:border-purple-500/40"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* RIGHT COLUMN: COMPANY */}
          <div className="md:col-span-3 flex flex-col items-start space-y-4">
            <h4 
              id="6l3u4v" 
              className="text-slate-900 font-bold font-jakarta text-[11px] uppercase tracking-[0.2em]"
            >
              COMPANY
            </h4>
            <ul className="flex flex-col gap-2.5">
              {companyLinks.map((link) => (
                <li key={link.name}>
                  <Link 
                    id={`footer-company-link-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
                    href={link.href} 
                    prefetch={false}
                    className="text-xs text-slate-500 hover:text-purple-600 font-medium transition-all duration-200 relative py-0.5 border-b border-transparent hover:border-purple-500/40"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* BOTTOM BAR */}
        <div className="pt-6 text-center flex flex-col items-center justify-center gap-1">
          <p 
            id="7u6x4n" 
            className="text-[11px] text-slate-400 font-semibold tracking-normal"
          >
            © 2026 CertiGuard AI. All rights reserved.
          </p>
          <p 
            id="v5r0kd" 
            className="text-[9px] text-slate-400/80 font-mono font-bold uppercase tracking-widest"
          >
            Built for secure AI-powered certificate verification.
          </p>
        </div>

      </div>
    </footer>
  );
}
