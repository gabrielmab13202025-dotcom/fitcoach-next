'use client';

import React, { useState } from 'react';
import { db } from '@/lib/firebaseService';
import { serverTimestamp } from 'firebase/firestore';

export interface CardChecklistItem {
  id: string;
  name: string;
  macros: string; // e.g. "13.5P · 1.5C · 11.5G"
  kcal: number;
  checked: boolean;
}

export interface CardChecklistPayload {
  type: 'checklist';
  tag: string;
  title: string;
  subtitle: string;
  items: CardChecklistItem[];
  confirmLabel: string;
  targetMeal: string;
  targetDay: number;
}

interface CardChecklistProps {
  data: CardChecklistPayload;
  onConfirm: (payload: any) => void;
  isConfirmed?: boolean;
}

const CardChecklist: React.FC<CardChecklistProps> = ({ data, onConfirm, isConfirmed = false }) => {
  const [items, setItems] = useState<CardChecklistItem[]>(data.items);
  const [confirmed, setConfirmed] = useState(isConfirmed);

  const toggleItem = (id: string) => {
    if (confirmed) return;
    setItems(items.map(item => item.id === id ? { ...item, checked: !item.checked } : item));
  };

  const handleConfirm = () => {
    if (confirmed) return;
    setConfirmed(true);

    const selectedItems = items.filter(i => i.checked);
    const selectedIds = selectedItems.map(i => i.id);

    let totalKcal = 0;
    let totalP = 0;
    let totalC = 0;
    let totalG = 0;

    selectedItems.forEach(item => {
      totalKcal += item.kcal;
      const match = item.macros.match(/([\d.]+)P\s*·\s*([\d.]+)C\s*·\s*([\d.]+)G/);
      if (match) {
        totalP += parseFloat(match[1]) || 0;
        totalC += parseFloat(match[2]) || 0;
        totalG += parseFloat(match[3]) || 0;
      }
    });

    const payload = {
      cardType: 'checklist',
      action: 'confirmed',
      selectedItems: selectedIds,
      fullSelectedItems: selectedItems,
      totals: {
        kcal: Math.round(totalKcal),
        proteina: Number(totalP.toFixed(1)),
        carboidratos: Number(totalC.toFixed(1)),
        gordura: Number(totalG.toFixed(1))
      },
      targetMeal: data.targetMeal,
      targetDay: data.targetDay,
      timestamp: serverTimestamp()
    };

    onConfirm(payload);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%', alignItems: 'flex-end', marginTop: '10px' }}>
      <div style={{
        backgroundColor: '#1C1C1E',
        borderRadius: '18px',
        border: '0.5px solid #2C2C2E',
        overflow: 'hidden',
        width: '100%',
        pointerEvents: confirmed ? 'none' : 'auto',
        opacity: confirmed ? 0.5 : 1,
        transition: 'opacity 0.2s ease',
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
      }}>
        <div style={{
          padding: '14px 16px 12px',
          borderBottom: '0.5px solid #2C2C2E'
        }}>
          <div style={{
            fontSize: '10px',
            fontWeight: 600,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            color: '#0A84FF',
            marginBottom: '4px'
          }}>
            {data.tag}
          </div>
          <div style={{ fontSize: '15px', fontWeight: 600, color: '#FFFFFF' }}>
            {data.title}
          </div>
          <div style={{ fontSize: '12px', color: '#888888', marginTop: '3px' }}>
            {data.subtitle}
          </div>
        </div>

        <div>
          {items.map((item, index) => (
            <div
              key={item.id}
              onClick={() => toggleItem(item.id)}
              style={{
                padding: '11px 16px',
                borderBottom: index < items.length - 1 ? '0.5px solid #2C2C2E' : 'none',
                display: 'flex',
                alignItems: 'center',
                cursor: 'pointer'
              }}
            >
              <div style={{
                width: '22px',
                height: '22px',
                borderRadius: '6px',
                border: item.checked ? '1.5px solid #0A84FF' : '1.5px solid #3A3A3C',
                backgroundColor: item.checked ? '#0A84FF' : 'transparent',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginRight: '12px',
                transition: 'background-color 0.15s ease, border-color 0.15s ease'
              }}>
                {item.checked && (
                  <svg width="12" height="10" viewBox="0 0 12 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M2 6L5 9L10 1" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                )}
              </div>

              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '14px', fontWeight: 400, color: '#FFFFFF' }}>
                  {item.name}
                </div>
                <div style={{ fontSize: '11px', color: '#888888', marginTop: '1px' }}>
                  {item.macros}
                </div>
              </div>

              <div style={{ fontSize: '13px', fontWeight: 500, color: '#FFFFFF', paddingLeft: '8px' }}>
                {item.kcal} kcal
              </div>
            </div>
          ))}
        </div>

        <div style={{ padding: '12px 16px', borderTop: '0.5px solid #2C2C2E' }}>
          <button
            onClick={handleConfirm}
            style={{
              backgroundColor: '#0A84FF',
              borderRadius: '12px',
              height: '42px',
              width: '100%',
              border: 'none',
              fontSize: '15px',
              fontWeight: 600,
              color: '#FFFFFF',
              cursor: 'pointer',
              transition: 'all 0.1s ease',
              outline: 'none',
            }}
          >
            {data.confirmLabel}
          </button>
        </div>
      </div>
      {confirmed && (
        <div style={{
          fontSize: '11px', color: '#555555', marginTop: '6px', paddingRight: '4px'
        }}>
          Enviado
        </div>
      )}
    </div>
  );
};

export default CardChecklist;
