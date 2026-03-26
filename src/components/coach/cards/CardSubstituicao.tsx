'use client';

import React, { useState } from 'react';
import { CardCoachProps } from '../types';
import { replaceItemInMeal } from '@/services/coachFirestore';
import { auth } from '@/lib/firebaseService';

export function CardSubstituicao({ card, travado, onConfirmar }: CardCoachProps) {
  const [selecionado, setSelecionado] = useState<string | null>(null);

  function confirmar() {
    if (!selecionado || travado || !auth.currentUser) return;
    const item = card.opcoes_checkbox?.find(o => o.id === selecionado);

    if (card.meta && card.alimento_rejeitado && item) {
      replaceItemInMeal(
        auth.currentUser.uid,
        card.meta.dia,
        card.meta.refeicao,
        card.alimento_rejeitado,
        {
           id: item.id,
           name: item.descricao,
           kcal: item.kcal,
           protein: item.macros ? parseFloat(item.macros.match(/([\d.]+)P/i)?.[1] || '0') : 0,
           carbs: item.macros ? parseFloat(item.macros.match(/([\d.]+)C/i)?.[1] || '0') : 0,
           fat: item.macros ? parseFloat(item.macros.match(/([\d.]+)G/i)?.[1] || '0') : 0,
           amount: '1 un/porção'
        }
      );
    }

    onConfirmar({
      card_tipo: 'substituicao',
      acao_executada: card.botoes_acao?.[0]?.acao ?? 'confirmar_substituicao',
      alimento_removido: card.alimento_rejeitado,
      alimento_inserido: selecionado,
      meta: card.meta ?? null,
      status: 'salvo_firestore'
    });
  }

  const labelBotao = card.botoes_acao?.[0]?.label ?? 'Substituir';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%', alignItems: 'flex-end', marginTop: '10px' }}>
      <div style={{
        backgroundColor: '#1C1C1E', borderRadius: '18px', border: '0.5px solid #2C2C2E',
        overflow: 'hidden', width: '100%', pointerEvents: travado ? 'none' : 'auto',
        opacity: travado ? 0.5 : 1, transition: 'opacity 0.2s ease', boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
      }}>
        <div style={{ padding: '14px 16px', borderBottom: '0.5px solid #2C2C2E' }}>
          <div style={{ fontSize: '10px', color: '#FF9F0A', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: '4px' }}>Opções Equivalentes</div>
          <div style={{ fontSize: '15px', fontWeight: 600, color: '#FFFFFF' }}>Escolha um Substituto</div>
        </div>

        <div>
          {card.opcoes_checkbox?.map((item, index) => {
            // Reusing Checkbox payload styling but with internal Radio behavior as requested
            const isChecked = selecionado === item.id;
            return (
              <div
                key={item.id}
                onClick={() => { if (!travado) setSelecionado(item.id); }}
                style={{
                  padding: '11px 16px',
                  borderBottom: index < (card.opcoes_checkbox!.length - 1) ? '0.5px solid #2C2C2E' : 'none',
                  display: 'flex', alignItems: 'center', cursor: 'pointer'
                }}
              >
                <div style={{
                  width: '22px', height: '22px', borderRadius: '50%',
                  border: isChecked ? '1.5px solid #0A84FF' : '1.5px solid #3A3A3C',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  marginRight: '12px', transition: 'border-color 0.15s ease'
                }}>
                  <div style={{
                    width: '11px', height: '11px', borderRadius: '50%', backgroundColor: '#0A84FF',
                    opacity: isChecked ? 1 : 0, transform: isChecked ? 'scale(1)' : 'scale(0.4)',
                    transition: 'opacity 0.18s cubic-bezier(0.34, 1.4, 0.64, 1), transform 0.18s cubic-bezier(0.34, 1.4, 0.64, 1)'
                  }} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '14px', fontWeight: 400, color: '#FFFFFF' }}>{item.descricao}</div>
                  {item.macros && <div style={{ fontSize: '11px', color: '#888888', marginTop: '1px' }}>{item.macros}</div>}
                </div>
                {item.kcal !== undefined && (
                   <div style={{ fontSize: '13px', fontWeight: 500, color: '#FFFFFF', paddingLeft: '8px' }}>{item.kcal} kcal</div>
                )}
              </div>
            );
          })}
        </div>

        <div style={{ padding: '12px 16px', borderTop: '0.5px solid #2C2C2E' }}>
          <button
            onClick={confirmar} disabled={!selecionado}
            style={{
              backgroundColor: '#0A84FF', borderRadius: '12px', height: '42px', width: '100%',
              border: 'none', fontSize: '15px', fontWeight: 600, color: '#FFFFFF',
              cursor: selecionado ? 'pointer' : 'default', opacity: selecionado ? 1 : 0.5,
              transition: 'all 0.1s ease', outline: 'none'
            }}
          >
            {labelBotao}
          </button>
        </div>
      </div>
    </div>
  );
}
