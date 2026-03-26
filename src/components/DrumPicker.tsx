'use client';

import React, { useRef, useEffect, useState } from 'react';

export interface DrumPickerProps {
  value: number | string;
  values: (number | string)[];
  onChange: (val: number | string) => void;
  unit?: string;
  width?: number | string;
  ariaLabel?: string;
}

const ITEM_HEIGHT = 32;

const DrumPicker: React.FC<DrumPickerProps> = ({
  value,
  values,
  onChange,
  unit,
  width = 64,
  ariaLabel = 'Picker'
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [selectedIndex, setSelectedIndex] = useState(() => values.indexOf(value) !== -1 ? values.indexOf(value) : 0);
  const isProgrammaticScroll = useRef(false);

  useEffect(() => {
    const idx = values.indexOf(value);
    if (idx !== -1 && idx !== selectedIndex) {
      setSelectedIndex(idx);
      if (scrollRef.current) {
        isProgrammaticScroll.current = true;
        scrollRef.current.scrollTo({
          top: idx * ITEM_HEIGHT,
          behavior: 'smooth'
        });
        setTimeout(() => { isProgrammaticScroll.current = false; }, 300);
      }
    }
  }, [value, values]);

  useEffect(() => {
    if (scrollRef.current) {
      const idx = values.indexOf(value);
      if (idx !== -1) {
        scrollRef.current.scrollTop = idx * ITEM_HEIGHT;
      }
    }
  }, []);

  const triggerHaptic = () => {
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate(2);
    }
  };

  const handleScroll = () => {
    if (!scrollRef.current) return;
    const scrollTop = scrollRef.current.scrollTop;
    const idx = Math.round(scrollTop / ITEM_HEIGHT);
    const safeIdx = Math.max(0, Math.min(idx, values.length - 1));

    if (safeIdx !== selectedIndex) {
      setSelectedIndex(safeIdx);
      if (!isProgrammaticScroll.current) {
        triggerHaptic();
        onChange(values[safeIdx]);
      }
    }
  };

  const handleItemClick = (idx: number) => {
    if (scrollRef.current) {
      isProgrammaticScroll.current = true;
      scrollRef.current.scrollTo({
        top: idx * ITEM_HEIGHT,
        behavior: 'smooth'
      });
      setTimeout(() => { isProgrammaticScroll.current = false; }, 300);
    }
    if (idx !== selectedIndex) {
      setSelectedIndex(idx);
      triggerHaptic();
      onChange(values[idx]);
    }
  };

  return (
    <div 
      aria-label={ariaLabel}
      aria-valuetext={`${value} ${unit || ''}`}
      style={{
        position: 'relative',
        width: width,
        height: ITEM_HEIGHT * 3,
        background: '#2C2C2E',
        borderRadius: '8px',
        overflow: 'hidden',
        userSelect: 'none',
        WebkitUserSelect: 'none',
      }}
    >
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: `${ITEM_HEIGHT}px`,
        background: 'linear-gradient(to bottom, #1C1C1E 0%, transparent 100%)',
        zIndex: 2, pointerEvents: 'none'
      }} />

      <div style={{
        position: 'absolute', top: `${ITEM_HEIGHT}px`, left: 0, right: 0, height: `${ITEM_HEIGHT}px`,
        borderTop: '0.5px solid #444', borderBottom: '0.5px solid #444',
        zIndex: 1, pointerEvents: 'none'
      }} />

      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, height: `${ITEM_HEIGHT}px`,
        background: 'linear-gradient(to top, #1C1C1E 0%, transparent 100%)',
        zIndex: 2, pointerEvents: 'none'
      }} />

      <div
        ref={scrollRef}
        onScroll={handleScroll}
        style={{
          width: '100%',
          height: '100%',
          overflowY: 'scroll',
          scrollSnapType: 'y mandatory',
          paddingTop: `${ITEM_HEIGHT}px`,
          paddingBottom: `${ITEM_HEIGHT}px`,
          scrollbarWidth: 'none',
        }}
        className="no-scrollbar"
      >
        <style dangerouslySetInnerHTML={{__html: `
          .no-scrollbar::-webkit-scrollbar { display: none; }
        `}} />
        
        {values.map((v, i) => {
          const isSelected = i === selectedIndex;
          const isAdjacent = Math.abs(i - selectedIndex) === 1;
          
          let opacity = 0.1;
          let fontSize = '12px';
          if (isSelected) {
            opacity = 1;
            fontSize = '15px';
          } else if (isAdjacent) {
            opacity = 0.3;
            fontSize = '13px';
          }

          return (
            <div
              key={i}
              onClick={() => handleItemClick(i)}
              style={{
                height: `${ITEM_HEIGHT}px`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: fontSize,
                fontWeight: isSelected ? 500 : 400,
                color: '#FFFFFF',
                opacity: opacity,
                scrollSnapAlign: 'center',
                transition: 'all 0.1s ease',
                cursor: 'pointer',
                fontVariantNumeric: 'tabular-nums',
                gap: '2px'
              }}
            >
              <span>{v}</span>
              {unit && isSelected && (
                <span style={{ fontSize: '11px', color: '#8E8E93', fontWeight: 400, transform: 'translateY(1px)' }}>
                  {unit}
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default DrumPicker;
