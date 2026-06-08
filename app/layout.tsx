import type { Metadata } from 'next';
import { Inter, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
});

export const metadata: Metadata = {
  title: 'CertiGuard AI | Intelligent Certificate Verification',
  description: 'Advanced OCR, Computer Vision, and Machine Learning system for intelligent certificate verification.',
};

import AIAssistant from '@/components/AIAssistant';
import BackgroundParticles from '@/components/BackgroundParticles';
import { AuthProvider } from '@/lib/AuthContext';
import { ToastProvider } from '@/lib/ToastContext';
import AuthModal from '@/components/AuthModal';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${plusJakarta.variable}`}>
      <body className="font-inter bg-white text-slate-900 selection:bg-purple-100 selection:text-purple-900" suppressHydrationWarning>
        <AuthProvider>
          <ToastProvider>
            <BackgroundParticles />
            {children}
            <AIAssistant />
            <AuthModal />
          </ToastProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
