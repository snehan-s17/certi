'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';

interface Particle {
  id: number;
  initialX: string;
  initialY: string;
  initialOpacity: number;
  duration: number;
  left: string;
  top: string;
}

export default function BackgroundParticles() {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      const newParticles = [...Array(20)].map((_, i) => ({
        id: i,
        initialX: Math.random() * 100 + '%',
        initialY: Math.random() * 100 + '%',
        initialOpacity: Math.random() * 0.5 + 0.2,
        duration: Math.random() * 20 + 20,
        left: Math.random() * 100 + '%',
        top: Math.random() * 100 + '%',
      }));
      setParticles(newParticles);
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      <div className="absolute inset-0 opacity-40">
        {particles.map((p) => (
          <motion.div
            key={p.id}
            initial={{ 
              x: p.initialX, 
              y: p.initialY,
              opacity: p.initialOpacity
            }}
            animate={{
              y: ['0%', '100%', '0%'],
              x: ['0%', '100%', '0%'],
              rotate: [0, 360],
              scale: [1, 1.2, 1]
            }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              ease: 'linear'
            }}
            className="absolute w-2 h-2 md:w-3 md:h-3 rounded-full bg-brand-300/30 blur-sm"
            style={{
              left: p.left,
              top: p.top,
            }}
          />
        ))}
        
        {/* Gradient Orbs */}
        <div className="absolute top-[20%] left-[10%] w-96 h-96 bg-brand-200/10 blur-[120px] rounded-full animate-float" />
        <div className="absolute bottom-[20%] right-[10%] w-[30rem] h-[30rem] bg-purple-200/10 blur-[150px] rounded-full animate-pulse-slow" />
      </div>
    </div>
  );
}
