'use client';

import React, { useState } from 'react';
import { CardCoachProps } from '../types';
import { addItemsToMeal } from '@/services/coachFirestore';

export function CardChecklist({ card, travado, onConfirmar, onOpenCatalog }: CardCoachProps) {
  const [selecionados, setSelecionados] = useState<string[]>(
    card.opcoes_checkbox?.filter(o => o.selecionado).map(o => o.id) ?? []
  );
  const [localTravado, setLocalTravado] = useState(false);

  function toggleItem(id: string) {
    if (travado || localTravado) return;
    setSelecionados(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  }

  async function confirmar() {
    if (!selecionados.length || travado || localTravado) return;

    // 1. Coletar itens marcados (objetos completos)
    const itensSelecionados = card.opcoes_checkbox
      ?.filter(item => selecionados.includes(item.id))
      .map(item => ({
        id:            item.id,
        nome:          item.descricao,
        kcal:          item.kcal,
        macros:        item.macros, // ex: "12P · 1C · 10G"
        selecionado:   true,
        adicionadoPor: 'ia_coach',
        timestamp:     new Date().toISOString()
      })) || [];

    // 2. Calcular totais para feedback na conversa
    const totais = itensSelecionados.reduce((acc, item) => {
      const match = item.macros ? item.macros.match(/([\d.]+)P\s*·\s*([\d.]+)C\s*·\s*([\d.]+)G/i) : null;
      const p = match ? parseFloat(match[1]) : 0;
      const c = match ? parseFloat(match[2]) : 0;
      const g = match ? parseFloat(match[3]) : 0;

      return {
        kcal: acc.kcal + (item.kcal ?? 0),
        proteina: acc.proteina + p,
        carb: acc.carb + c,
        gordura: acc.gordura + g,
      };
    }, { kcal: 0, proteina: 0, carb: 0, gordura: 0 });

    // 3. Payload de retorno ao Gemini/Backend
    const payloadRetorno = {
      card_tipo:          'selecao_alimentos',
      acao_executada:     'confirmar_refeicao',
      itens_confirmados:  itensSelecionados,
      totais_calculados:  totais,
      meta: {
        refeicao: card.meta?.refeicao,  // ex: "cafeDaManha"
        dia:      card.meta?.dia,       // ex: 0 = Segunda
        tag_dia:  card.tag_dia          // ex: "Segunda-feira"
      },
      status: 'salvo_firestore'
    };

    // 4. Travar card imediatamente (feedback visual)
    setLocalTravado(true);

    // 5. Enviar para o orquestrador — ele salva no Firestore E retorna o próximo card
    await onConfirmar(payloadRetorno);
  }

  function handleCatalogo() {
    if (!onOpenCatalog || travado) return;
    
    onOpenCatalog((itensSelecionados) => {
      // Usuário escolheu do catálogo — enviar de volta para a IA ajustar
      onConfirmar({
        card_tipo: 'selecao_alimentos',
        acao_executada: 'abrir_catalogo',
        itens_catalogo: itensSelecionados,
        meta: card.meta,
        status: 'aguardando_ajuste_ia'
      });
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
        {/* Header Message */}
        <div style={{ padding: '14px 16px', borderBottom: '0.5px solid #2C2C2E' }}>
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: '4px' }}>
            <div style={{ fontSize: '10px', fontWeight: 600, color: '#0A84FF', backgroundColor: 'rgba(10,132,255,0.1)', padding: '2px 6px', borderRadius: '4px', textTransform: 'uppercase' }}>
              SELEÇÃO
            </div>
            {card.tag_dia && (
              <div style={{ fontSize: '10px', fontWeight: 600, color: '#30D158', backgroundColor: '#1A2A1A', padding: '2px 7px', borderRadius: '4px', marginLeft: '8px' }}>
                {card.tag_dia}
              </div>
            )}
          </div>
          <div style={{ fontSize: '16px', fontWeight: 700, color: '#FFFFFF' }}>{card.mensagem_ia || 'Sugestão de Refeição'}</div>
        </div>

        {/* Options */}
        <div style={{ backgroundColor: '#1C1C1E' }}>
          {card.opcoes_checkbox?.map((item, index) => {
            const isChecked = selecionados.includes(item.id);
            return (
              <div
                key={item.id}
                onClick={() => toggleItem(item.id)}
                style={{
                  padding: '11px 16px',
                  borderBottom: index < (card.opcoes_checkbox!.length - 1) ? '0.5px solid #2C2C2E' : 'none',
                  display: 'flex', alignItems: 'center', cursor: 'pointer'
                }}
              >
                <div style={{
                  width: '22px', height: '22px', borderRadius: '6px',
                  border: isChecked ? '1.5px solid #0A84FF' : '1.5px solid #3A3A3C',
                  backgroundColor: isChecked ? '#0A84FF' : 'transparent',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  marginRight: '12px', transition: 'all 0.15s ease'
                }}>
                  {isChecked && (
                    <svg width="12" height="10" viewBox="0 0 12 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M2 6L5 9L10 1" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  )}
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

        {/* Action Buttons */}
        <div style={{ padding: '12px 16px', borderTop: '0.5px solid #2C2C2E', display: 'flex', gap: '10px' }}>
          <button
            onClick={confirmar}
            style={{
              flex: 1, backgroundColor: '#0A84FF', borderRadius: '12px', height: '42px',
              border: 'none', fontSize: '14px', fontWeight: 600, color: '#FFFFFF', cursor: 'pointer',
              opacity: selecionados.length ? 1 : 0.5, outline: 'none',
            }}
          >
            {labelBotao === 'Confirmar' ? 'Confirmar refeição' : labelBotao}
          </button>
          
          <button
            onClick={handleCatalogo}
            style={{
              flex: 1, backgroundColor: '#2C2C2E', borderRadius: '12px', height: '42px',
              border: 'none', fontSize: '14px', fontWeight: 500, color: '#888888', cursor: 'pointer',
              outline: 'none',
            }}
          >
            Escolher do catálogo
          </button>
        </div>
      </div>
    </div>
  );
}
