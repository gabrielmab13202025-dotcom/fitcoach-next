'use client';

import React from 'react';
import { CardCoachProps, BotaoAcao } from '../types';

export function CardAlerta({ card, travado, onConfirmar }: CardCoachProps) {
  function acionarBotao(btn: BotaoAcao) {
    if (travado) return;
    onConfirmar({
      card_tipo: 'alerta_protocolo',
      protocolo: card.protocolo_ativado,
      acao_executada: btn.id,
      status: 'usuario_respondeu'
    });
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%', alignItems: 'flex-end', marginTop: '10px' }}>
      <div style={{
        backgroundColor: '#1C1C1E', borderRadius: '18px', border: '0.5px solid #FF9F0A44',
        overflow: 'hidden', width: '100%', pointerEvents: travado ? 'none' : 'auto',
        opacity: travado ? 0.5 : 1, transition: 'opacity 0.2s ease', boxShadow: '0 4px 12px rgba(255,159,10,0.05)'
      }}>
        {/* Banner Area */}
        <div style={{ padding: '16px', borderBottom: '0.5px solid #2C2C2E', backgroundColor: '#FF9F0A11', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '28px', height: '28px', borderRadius: '14px', backgroundColor: '#FF9F0A' }}>
             <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#000000" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
          </div>
          <div style={{ fontSize: '15px', fontWeight: 600, color: '#FF9F0A' }}>Alerta de Protocolo</div>
        </div>
        
        <div style={{ padding: '16px' }}>
          <div style={{ fontSize: '14px', color: '#FFFFFF', lineHeight: '1.4' }}>
             {card.mensagem_ia}
          </div>

          {card.itens_info && card.itens_info.length > 0 && (
            <div style={{ marginTop: '12px', padding: '12px', backgroundColor: '#252525', borderRadius: '10px' }}>
              {card.itens_info.map((info, idx) => (
                <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', marginBottom: idx < card.itens_info!.length - 1 ? '8px' : 0 }}>
                  <div style={{ width: '4px', height: '4px', borderRadius: '2px', backgroundColor: '#FF9F0A', marginTop: '6px', marginRight: '8px' }} />
                  <div style={{ fontSize: '13px', color: '#CCCCCC' }}>{info}</div>
                </div>
              ))}
            </div>
          )}
        </div>

        {card.botoes_acao && card.botoes_acao.length > 0 && (
          <div style={{ padding: '12px 16px', display: 'flex', flexDirection: 'column', gap: '8px', borderTop: '0.5px solid #2C2C2E' }}>
            {card.botoes_acao.map((btn, index) => (
              <button
                key={btn.id}
                onClick={() => acionarBotao(btn)}
                style={{
                  backgroundColor: index === 0 ? '#0A84FF' : '#2C2C2E',
                  borderRadius: '10px', height: '40px', width: '100%',
                  border: 'none', fontSize: '14px', fontWeight: 600, color: index === 0 ? '#FFFFFF' : '#888888',
                  cursor: 'pointer', transition: 'all 0.1s ease', outline: 'none'
                }}
              >
                {btn.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
