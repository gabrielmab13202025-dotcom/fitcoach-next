'use client';

import React from 'react';
import { motion } from 'framer-motion';

export interface RoundStepperProps {
  value: number;
  onChange: (val: number) => void;
  min?: number;
  max?: number;
  step?: number;
  ariaLabel?: string;
}

const RoundStepper: React.FC<RoundStepperProps> = ({
  value,
  onChange,
  min = 1,
  max = 100,
  step = 1,
  ariaLabel = 'Round Stepper',
}) => {
  const triggerHaptic = () => {
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate(5);
    }
  };

  const handleTap = (direction: 'up' | 'down') => {
    let newValue = value + (direction === 'up' ? step : -step);
    newValue = Math.max(min, Math.min(newValue, max));
    if (newValue !== value) {
      onChange(newValue);
      triggerHaptic();
    }
  };

  const atMin = value <= min;
  const atMax = value >= max;

  return (
    <div 
      role="spinbutton"
      aria-label={ariaLabel}
      aria-valuenow={value}
      aria-valuemin={min}
      aria-valuemax={max}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        userSelect: 'none',
        WebkitUserSelect: 'none',
      }}
    >
      <motion.button
        type="button"
        onPointerDown={() => handleTap('down')}
        disabled={atMin}
        aria-label="Diminuir"
        whileTap={{ scale: atMin ? 1 : 0.92 }}
        transition={{ duration: 0.1 }}
        style={{
          width: '28px',
          height: '28px',
          borderRadius: '50%',
          background: '#2C2C2E',
          border: 'none',
          padding: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: atMin ? 'default' : 'pointer',
          opacity: atMin ? 0.3 : 1,
          WebkitTapHighlightColor: 'transparent',
          touchAction: 'manipulation'
        }}
      >
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M2.5 6H9.5" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round"/>
        </svg>
      </motion.button>

      <div style={{
        fontSize: '15px',
        fontWeight: 500,
        color: '#FFFFFF',
        minWidth: '28px',
        textAlign: 'center',
        margin: '0 10px',
        fontVariantNumeric: 'tabular-nums'
      }}>
        {value}
      </div>

      <motion.button
        type="button"
        onPointerDown={() => handleTap('up')}
        disabled={atMax}
        aria-label="Aumentar"
        whileTap={{ scale: atMax ? 1 : 0.92 }}
        transition={{ duration: 0.1 }}
        style={{
          width: '28px',
          height: '28px',
          borderRadius: '50%',
          background: '#0A84FF',
          border: 'none',
          padding: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: atMax ? 'default' : 'pointer',
          opacity: atMax ? 0.3 : 1,
          WebkitTapHighlightColor: 'transparent',
          touchAction: 'manipulation'
        }}
      >
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M6 2.5V9.5M2.5 6H9.5" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round"/>
        </svg>
      </motion.button>
    </div>
  );
};

export default RoundStepper;
