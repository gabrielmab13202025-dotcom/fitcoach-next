'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
  Plus, Heart, Zap, Flame, Clock, 
  Target, Dumbbell, Coffee, Apple, 
  CheckCircle2, AlertCircle, TrendingUp
} from 'lucide-react';

export interface SelectionOption {
  id: string;
  label: string;
  icon?: string;
}

export interface SelectionWindowData {
  type: 'selection_window';
  title: string;
  description?: string;
  options: SelectionOption[];
}

interface SelectionWindowProps {
  data: SelectionWindowData;
  onSelect: (option: SelectionOption) => void;
  onClose: () => void;
}

const IconMap: Record<string, any> = {
  'plus': Plus,
  'heart.fill': Heart,
  'bolt.fill': Zap,
  'flame.fill': Flame,
  'clock.fill': Clock,
  'target': Target,
  'dumbbell.fill': Dumbbell,
  'cup.and.saucer.fill': Coffee,
  'applelogo': Apple,
  'checkmark.circle.fill': CheckCircle2,
  'exclamationmark.triangle.fill': AlertCircle,
  'chart.line.uptrend.xyaxis': TrendingUp,
  'pencil.circle.fill': TrendingUp,
  'arrow.triangle.2.circlepath': Plus,
};

const SelectionWindow: React.FC<SelectionWindowProps> = ({ data, onSelect, onClose }) => {
  return (
    <div style={{
      position: 'fixed',
      top: 0, left: 0, right: 0, bottom: 0,
      zIndex: 2000,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      background: 'rgba(0,0,0,0.4)',
      backdropFilter: 'blur(4px)',
    }}>
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        style={{
          width: '100%',
          maxWidth: '320px',
          background: 'rgba(28, 28, 30, 0.75)',
          backdropFilter: 'blur(20px) saturate(180%)',
          WebkitBackdropFilter: 'blur(20px) saturate(180%)',
          borderRadius: '24px',
          border: '0.5px solid rgba(255,255,255,0.15)',
          boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <div style={{
          padding: '24px 20px 16px',
          textAlign: 'center',
        }}>
          <h3 style={{
            margin: 0,
            fontSize: '19px',
            fontWeight: 700,
            color: 'white',
            letterSpacing: '-0.4px',
          }}>{data.title}</h3>
          {data.description && (
            <p style={{
              margin: '8px 0 0',
              fontSize: '14px',
              color: 'rgba(255,255,255,0.6)',
              lineHeight: '1.4',
              whiteSpace: 'pre-wrap'
            }}>
              {data.description}
            </p>
          )}
        </div>

        <div style={{
          padding: '0 12px 12px',
          display: 'flex',
          flexDirection: 'column',
          gap: '8px',
        }}>
          {data.options.map((opt) => {
            const Icon = opt.icon ? (IconMap[opt.icon] || IconMap[opt.icon.toLowerCase()] || Target) : Target;
            
            return (
              <motion.button
                key={opt.id}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => onSelect(opt)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '14px 16px',
                  background: 'rgba(255,255,255,0.06)',
                  border: 'none',
                  borderRadius: '14px',
                  color: 'white',
                  fontSize: '16px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  textAlign: 'left',
                }}
              >
                <div style={{
                  width: '32px', height: '32px',
                  borderRadius: '8px',
                  background: 'rgba(0,122,255,0.15)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#007AFF',
                }}>
                  <Icon size={18} strokeWidth={2.5} />
                </div>
                {opt.label}
              </motion.button>
            );
          })}
        </div>

        <button
          onClick={onClose}
          style={{
            padding: '16px',
            background: 'none',
            border: 'none',
            borderTop: '0.5px solid rgba(255,255,255,0.1)',
            color: 'rgba(255,255,255,0.4)',
            fontSize: '15px',
            fontWeight: 500,
            cursor: 'pointer',
          }}
        >
          Cancelar
        </button>
      </motion.div>
    </div>
  );
};

export default SelectionWindow;
