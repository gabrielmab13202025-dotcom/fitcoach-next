'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface WeekDaySelectorProps {
  id: string; // Unique ID for each tab to avoid layoutId conflicts
  selectedDay: number;
  onDayChange: (dayIndex: number) => void;
}

const WeekDaySelector: React.FC<WeekDaySelectorProps> = ({ id, selectedDay, onDayChange }) => {
  const days = ['S', 'T', 'Q', 'Q', 'S', 'S', 'D'];
  
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'space-between',
      margin: '0 16px',
      alignItems: 'center',
    }}>
      {days.map((dayInit, index) => {
        const isActive = selectedDay === index;

        return (
          <div key={index} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
            <button
              onClick={() => onDayChange(index)}
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                display: 'grid',
                placeItems: 'center',
                fontSize: '15px',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'background 150ms ease, color 150ms ease',
                WebkitTapHighlightColor: 'transparent',
                border: isActive ? 'none' : '1px solid rgba(255, 255, 255, 0.2)',
                background: isActive ? '#007AFF' : 'transparent',
                color: isActive ? '#FFFFFF' : 'rgba(255, 255, 255, 0.5)',
                padding: 0,
                lineHeight: 1,
              }}
            >
              <span style={{ 
                margin: 0,
                padding: 0,
                display: 'block',
                transform: 'translateY(-1px)',
              }}>
                {dayInit}
              </span>
            </button>
            <div style={{ height: '4px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              {isActive && (
                <motion.div
                  layoutId={`${id}-active-dot`}
                  style={{
                    width: '4px',
                    height: '4px',
                    borderRadius: '50%',
                    background: '#007AFF',
                  }}
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                />
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default WeekDaySelector;
