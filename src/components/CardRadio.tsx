'use client';

import React, { useState } from 'react';
import { serverTimestamp } from 'firebase/firestore';

export interface CardRadioOption {
  id: string;
  label: string;
  sublabel?: string;
}

export interface CardRadioPayload {
  type: 'radio';
  tag: string;
  title: string;
  subtitle: string;
  field: string;
  options: CardRadioOption[];
  confirmLabel: string;
  defaultSelected: string | null;
}

interface CardRadioProps {
  data: CardRadioPayload;
  onConfirm: (payload: any) => void;
  isConfirmed?: boolean;
}

const CardRadio: React.FC<CardRadioProps> = ({ data, onConfirm, isConfirmed = false }) => {
  const [selectedId, setSelectedId] = useState<string | null>(data.defaultSelected);
  const [confirmed, setConfirmed] = useState(isConfirmed);

  const handleSelect = (id: string) => {
    if (confirmed) return;
    setSelectedId(id);
  };

  const handleConfirm = () => {
    if (confirmed || !selectedId) return;
    setConfirmed(true);

    const selectedOption = data.options.find(opt => opt.id === selectedId);

    const payload = {
      cardType: 'radio',
      action: 'confirmed',
      field: data.field,
      selectedId: selectedId,
      selectedLabel: selectedOption?.label || '',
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
          {data.options.map((opt, index) => {
            const isSelected = selectedId === opt.id;
            return (
              <div
                key={opt.id}
                onClick={() => handleSelect(opt.id)}
                style={{
                  padding: '11px 16px',
                  borderBottom: index < data.options.length - 1 ? '0.5px solid #2C2C2E' : 'none',
                  display: 'flex',
                  alignItems: 'center',
                  cursor: 'pointer'
                }}
              >
                <div style={{
                  width: '22px',
                  height: '22px',
                  borderRadius: '50%',
                  border: isSelected ? '1.5px solid #0A84FF' : '1.5px solid #3A3A3C',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginRight: '12px',
                  transition: 'border-color 0.15s ease'
                }}>
                  <div style={{
                    width: '11px',
                    height: '11px',
                    borderRadius: '50%',
                    backgroundColor: '#0A84FF',
                    opacity: isSelected ? 1 : 0,
                    transform: isSelected ? 'scale(1)' : 'scale(0.4)',
                    transition: 'opacity 0.18s cubic-bezier(0.34, 1.4, 0.64, 1), transform 0.18s cubic-bezier(0.34, 1.4, 0.64, 1)'
                  }} />
                </div>

                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '14px', color: '#FFFFFF' }}>
                    {opt.label}
                  </div>
                  {opt.sublabel && (
                    <div style={{ fontSize: '12px', color: '#888888', marginTop: '1px' }}>
                      {opt.sublabel}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ padding: '12px 16px', borderTop: '0.5px solid #2C2C2E' }}>
          <button
            onClick={handleConfirm}
            disabled={!selectedId}
            style={{
              backgroundColor: '#0A84FF',
              borderRadius: '12px',
              height: '42px',
              width: '100%',
              border: 'none',
              fontSize: '15px',
              fontWeight: 600,
              color: '#FFFFFF',
              cursor: selectedId ? 'pointer' : 'default',
              opacity: selectedId ? 1 : 0.5,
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

export default CardRadio;
