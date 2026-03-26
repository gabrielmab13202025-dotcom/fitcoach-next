'use client';

import React from 'react';
import { motion } from 'framer-motion';

export function TypingIndicator() {
  const dotVariants = {
    start: { y: 0 },
    end: { y: -6 }
  };

  const transition = {
    duration: 0.5,
    repeat: Infinity,
    repeatType: "reverse" as const,
    ease: "easeInOut" as const
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'flex-start', width: '100%', marginTop: '10px' }}>
      <div style={{
        backgroundColor: '#1C1C1E',
        borderRadius: '18px',
        padding: '14px 18px',
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
      }}>
        <motion.div
           variants={dotVariants} initial="start" animate="end" transition={{ ...transition, delay: 0 }}
           style={{ width: '8px', height: '8px', backgroundColor: '#555555', borderRadius: '50%' }}
        />
        <motion.div
           variants={dotVariants} initial="start" animate="end" transition={{ ...transition, delay: 0.15 }}
           style={{ width: '8px', height: '8px', backgroundColor: '#555555', borderRadius: '50%' }}
        />
        <motion.div
           variants={dotVariants} initial="start" animate="end" transition={{ ...transition, delay: 0.3 }}
           style={{ width: '8px', height: '8px', backgroundColor: '#555555', borderRadius: '50%' }}
        />
      </div>
    </div>
  );
}
