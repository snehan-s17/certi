'use client';

import React from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Stats from '@/components/Stats';
import Footer from '@/components/Footer';
import Link from 'next/link';

export default function Home() {
  return (
    <main className="relative min-h-screen bg-white">
      {/* Universal UI Elements */}
      <Navbar />
      
      {/* Sections */}
      <Hero />
      <Stats />
      
      <Footer />
    </main>
  );
}
