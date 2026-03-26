'use client';

import React, { useRef, useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';

export interface AppleStepperProps {
  value: number;
  onChange: (val: number) => void;
  step: number;
  min: number;
  max: number;
  format?: 'int' | 'decimal';
  ariaLabel?: string;
  disabled?: boolean;
}

const AppleStepper: React.FC<AppleStepperProps> = ({
  value,
  onChange,
  step,
  min,
  max,
  format = 'int',
  ariaLabel = 'Stepper',
  disabled = false,
}) => {
  const controls = useAnimation();
  const timeoutRef = useRef<number | NodeJS.Timeout | null>(null);
  const intervalRef = useRef<number | NodeJS.Timer | null>(null);

  const displayValue = format === 'int' ? Math.round(value).toString() : value.toFixed(1);

  const triggerHaptic = () => {
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate(5);
    }
  };

  const handleChange = (direction: 'up' | 'down') => {
    let newValue = value + (direction === 'up' ? step : -step);
    // Fix floating point issues
    newValue = Math.round(newValue * 100) / 100;
    
    if (newValue >= min && newValue <= max) {
      onChange(newValue);
      triggerHaptic();
      controls.start({
        scale: [1, 1.15, 1],
        transition: { duration: 0.12, ease: "easeOut" }
      });
    }
  };

  const startHold = (direction: 'up' | 'down') => {
    if (disabled) return;
    
    // Check boundaries before starting
    if (direction === 'up' && value >= max) return;
    if (direction === 'down' && value <= min) return;

    handleChange(direction);
    
    // Clear any existing
    stopHold();

    timeoutRef.current = setTimeout(() => {
      intervalRef.current = setInterval(() => {
        handleChange(direction);
      }, 120);
    }, 400);
  };

  const stopHold = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current as any);
    if (intervalRef.current) clearInterval(intervalRef.current as any);
    timeoutRef.current = null;
    intervalRef.current = null;
  };

  useEffect(() => {
    return stopHold;
  }, []);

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
        background: '#2C2C2E',
        borderRadius: '8px',
        height: '32px',
        userSelect: 'none',
        WebkitUserSelect: 'none',
        opacity: disabled ? 0.5 : 1,
        pointerEvents: disabled ? 'none' : 'auto'
      }}
    >
      <button
        type="button"
        onPointerDown={() => startHold('down')}
        onPointerUp={stopHold}
        onPointerLeave={stopHold}
        onPointerCancel={stopHold}
        disabled={atMin || disabled}
        aria-label="Diminuir"
        style={{
          width: '36px',
          height: '32px',
          background: 'transparent',
          border: 'none',
          padding: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: atMin ? 'default' : 'pointer',
          opacity: atMin ? 0.3 : 1,
          WebkitTapHighlightColor: 'transparent',
        }}
      >
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M2.5 7H11.5" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round"/>
        </svg>
      </button>

      <div style={{ width: '0.5px', height: '18px', background: '#444444' }} />

      <motion.div
        animate={controls}
        style={{
          fontSize: '15px',
          fontWeight: 500,
          color: '#FFFFFF',
          minWidth: '44px',
          textAlign: 'center',
          fontVariantNumeric: 'tabular-nums',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        {displayValue}
      </motion.div>

      <div style={{ width: '0.5px', height: '18px', background: '#444444' }} />

      <button
        type="button"
        onPointerDown={() => startHold('up')}
        onPointerUp={stopHold}
        onPointerLeave={stopHold}
        onPointerCancel={stopHold}
        disabled={atMax || disabled}
        aria-label="Aumentar"
        style={{
          width: '36px',
          height: '32px',
          background: 'transparent',
          border: 'none',
          padding: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: atMax ? 'default' : 'pointer',
          opacity: atMax ? 0.3 : 1,
          WebkitTapHighlightColor: 'transparent',
        }}
      >
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M7 2.5V11.5M2.5 7H11.5" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round"/>
        </svg>
      </button>
    </div>
  );
};

export default AppleStepper;
