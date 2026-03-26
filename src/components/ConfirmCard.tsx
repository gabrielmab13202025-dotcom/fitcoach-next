'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, X } from 'lucide-react';

export interface QuestionAction {
  type: 'update_food' | 'remove_food' | 'update_exercise' | 'remove_exercise' | 'add_exercise' | 'update_cardio';
  mealId?: string;
  foodId?: string;
  food?: any;
  day?: string;
  exerciseId?: string;
  exercise?: any;
  cardio?: any;
}
export interface QuestionPayload {
  text: string;
  action: QuestionAction;
}

interface ConfirmCardProps {
  question: QuestionPayload;
  onConfirm: (action: QuestionAction) => void;
  onDismiss: () => void;
}

const ConfirmCard: React.FC<ConfirmCardProps> = ({ question, onConfirm, onDismiss }) => {
  const [answered, setAnswered] = useState(false);
  const [answer, setAnswer] = useState<'yes' | 'no' | null>(null);

  const handleConfirm = () => {
    setAnswer('yes');
    setAnswered(true);
    setTimeout(() => onConfirm(question.action), 300);
  };

  const handleDismiss = () => {
    setAnswer('no');
    setAnswered(true);
    setTimeout(() => onDismiss(), 300);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 6, scale: 0.97 }}
        animate={{ opacity: answered ? 0.5 : 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
        style={{
          marginTop: '8px',
          background: '#1C1C1E',
          border: '0.5px solid rgba(255,255,255,0.09)',
          borderRadius: '16px',
          padding: '14px 16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
          maxWidth: '340px',
          pointerEvents: answered ? 'none' : 'auto',
        }}
      >
        <p style={{
          margin: 0,
          fontSize: '14px',
          fontWeight: 500,
          color: answered
            ? answer === 'yes' ? 'rgba(52,199,89,0.7)' : 'rgba(255,59,48,0.6)'
            : 'rgba(255,255,255,0.82)',
          lineHeight: 1.45,
          flex: 1,
          letterSpacing: '-0.1px',
        }}>
          {answered
            ? answer === 'yes' ? '✓ Aplicado!' : '✕ Descartado'
            : question.text}
        </p>

        {!answered && (
          <div style={{ display: 'flex', gap: '8px', flexShrink: 0 }}>
            <button
              onClick={handleConfirm}
              title="Confirmar"
              style={{
                width: '32px', height: '32px',
                borderRadius: '50%',
                border: 'none',
                background: 'rgba(52,199,89,0.15)',
                color: '#34C759',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer',
                transition: 'background 0.15s',
                WebkitTapHighlightColor: 'transparent',
              }}
            >
              <Check size={15} strokeWidth={2.5} />
            </button>

            <button
              onClick={handleDismiss}
              title="Recusar — sugerir alternativa"
              style={{
                width: '32px', height: '32px',
                borderRadius: '50%',
                border: 'none',
                background: 'rgba(255,59,48,0.12)',
                color: '#FF3B30',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer',
                transition: 'background 0.15s',
                WebkitTapHighlightColor: 'transparent',
              }}
            >
              <X size={15} strokeWidth={2.5} />
            </button>
          </div>
        )}
      </motion.div>
    </AnimatePresence>
  );
};

export default ConfirmCard;
