'use client';

import React, { useState } from 'react';
import { CardCoachProps } from '../types';
import { recalcularMacros } from '@/services/coachFirestore';
import { db, auth } from '@/lib/firebaseService';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

export function CardRadio({ card, travado, onConfirmar }: CardCoachProps) {
  const [selecionado, setSelecionado] = useState<string | null>(null);

  function confirmar() {
    if (!selecionado || travado || !auth.currentUser) return;

    // Salvar campo de perfil
    if (card.campo) {
      updateDoc(doc(db, 'users', auth.currentUser.uid), {
        [card.campo]: selecionado,
        atualizadoEm: serverTimestamp()
      });

      // Recalcular
      const camposCalculados = ['naf', 'objetivo', 'peso', 'altura', 'idade', 'sexo'];
      const fieldMatch = camposCalculados.some(c => card.campo?.includes(c));
      if (fieldMatch) {
         recalcularMacros(auth.currentUser.uid);
      }
    }

    onConfirmar({
      card_tipo: 'coleta_dado',
      acao_executada: card.botoes_acao?.[0]?.acao ?? 'salvar_campo_perfil',
      campo: card.campo,
      valor_salvo: selecionado,
      status: 'salvo_firestore'
    });
  }

  const labelBotao = card.botoes_acao?.[0]?.label ?? 'Confirmar';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%', alignItems: 'flex-end', marginTop: '10px' }}>
      <div style={{
        backgroundColor: '#1C1C1E', borderRadius: '18px', border: '0.5px solid #2C2C2E',
        overflow: 'hidden', width: '100%', pointerEvents: travado ? 'none' : 'auto',
        opacity: travado ? 0.5 : 1, transition: 'opacity 0.2s ease', boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
      }}>
        <div style={{ padding: '14px 16px', borderBottom: '0.5px solid #2C2C2E' }}>
          <div style={{ fontSize: '15px', fontWeight: 600, color: '#FFFFFF' }}>Selecione uma opção</div>
        </div>

        <div>
          {card.opcoes_radio?.map((opt, index) => {
            const isSelected = selecionado === opt.id;
            return (
              <div
                key={opt.id}
                onClick={() => { if (!travado) setSelecionado(opt.id); }}
                style={{
                  padding: '11px 16px',
                  borderBottom: index < (card.opcoes_radio!.length - 1) ? '0.5px solid #2C2C2E' : 'none',
                  display: 'flex', alignItems: 'center', cursor: 'pointer'
                }}
              >
                <div style={{
                  width: '22px', height: '22px', borderRadius: '50%',
                  border: isSelected ? '1.5px solid #0A84FF' : '1.5px solid #3A3A3C',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  marginRight: '12px', transition: 'border-color 0.15s ease'
                }}>
                  <div style={{
                    width: '11px', height: '11px', borderRadius: '50%', backgroundColor: '#0A84FF',
                    opacity: isSelected ? 1 : 0, transform: isSelected ? 'scale(1)' : 'scale(0.4)',
                    transition: 'opacity 0.18s cubic-bezier(0.34, 1.4, 0.64, 1), transform 0.18s cubic-bezier(0.34, 1.4, 0.64, 1)'
                  }} />
                </div>

                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '14px', color: '#FFFFFF' }}>{opt.descricao}</div>
                  {opt.subdescricao && <div style={{ fontSize: '12px', color: '#888888', marginTop: '1px' }}>{opt.subdescricao}</div>}
                </div>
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
