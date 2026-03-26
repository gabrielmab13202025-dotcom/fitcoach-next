'use client';

import React, { useState, useRef, useEffect } from 'react';
import { db, auth } from '@/lib/firebaseService';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';

export interface TreinoExercicio {
  id: string;
  nome: string;
  series: number;
  repeticoes: number;
  carga: number | null;
  descanso: number;
  musculos: string[];
  observacao?: string;
}

export interface TreinoGrupo {
  label: string;
  exercicios: TreinoExercicio[];
}

export interface CardTreinoPayload {
  type: 'treino';
  tag: string;
  title: string;
  subtitle: string;
  targetDay: number;
  grupos: TreinoGrupo[];
  diasAtivos?: number[];
}

interface CardTreinoProps {
  data: CardTreinoPayload;
  onConfirm: (payload: any) => void;
  onSubstitute: () => void;
  isConfirmed?: boolean;
}

const ChipEditavel: React.FC<{
  label: string;
  val: number | string | null;
  unidade?: string;
  onSave: (newVal: number) => void;
}> = ({ label, val, unidade, onSave }) => {
  const [editing, setEditing] = useState(false);
  const [tempVal, setTempVal] = useState(val !== null ? String(val) : '');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editing && inputRef.current) {
      inputRef.current.focus();
    }
  }, [editing]);

  const handleBlurOrEnter = () => {
    setEditing(false);
    const num = parseFloat(tempVal);
    if (!isNaN(num)) {
      onSave(Math.round(num));
    } else if (val !== null) {
      setTempVal(String(val));
    } else {
      setTempVal('');
    }
  };

  return (
    <div
      onClick={() => {
        if (!editing) {
          setEditing(true);
          setTempVal(val !== null ? String(val) : '');
        }
      }}
      style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        background: editing ? '#0A84FF22' : '#2C2C2E',
        borderRadius: '8px',
        padding: '5px 10px',
        minWidth: '52px',
        border: editing ? '1px solid #0A84FF44' : '1px solid transparent',
        cursor: 'pointer',
        transition: 'background 0.12s',
      }}
    >
      <div style={{ fontSize: '9px', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#666' }}>
        {label}
      </div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: '2px', marginTop: '2px' }}>
        {editing ? (
          <input
            ref={inputRef}
            type="number"
            value={tempVal}
            onChange={e => setTempVal(e.target.value)}
            onBlur={handleBlurOrEnter}
            onKeyDown={e => {
              if (e.key === 'Enter') handleBlurOrEnter();
            }}
            style={{
              background: 'transparent', border: 'none', outline: 'none',
              fontSize: '13px', fontWeight: 600, color: '#0A84FF',
              width: '36px', textAlign: 'center', padding: 0
            }}
          />
        ) : (
          <span style={{ fontSize: '13px', fontWeight: 600, color: '#FFFFFF' }}>
            {val !== null ? val : '—'}
          </span>
        )}
        {!editing && unidade && <span style={{ fontSize: '9px', color: '#888' }}>{unidade}</span>}
      </div>
    </div>
  );
};

const CardTreino: React.FC<CardTreinoProps> = ({ data, onConfirm, onSubstitute, isConfirmed = false }) => {
  const [grupos, setGrupos] = useState<TreinoGrupo[]>(data.grupos);
  const [confirmed, setConfirmed] = useState(isConfirmed);
  const [subBanner, setSubBanner] = useState(false);
  const [askOverwrite, setAskOverwrite] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleUpdateExercicio = (groupIdx: number, exId: string, field: keyof TreinoExercicio, val: any) => {
    const novosGrupos = [...grupos];
    const exIdx = novosGrupos[groupIdx].exercicios.findIndex(e => e.id === exId);
    if (exIdx > -1) {
      novosGrupos[groupIdx].exercicios[exIdx] = { ...novosGrupos[groupIdx].exercicios[exIdx], [field]: val };
      setGrupos(novosGrupos);
    }
  };

  const handleSubstituir = () => {
    setSubBanner(true);
    onSubstitute();
  };

  const performSave = async () => {
    try {
      const uid = auth.currentUser?.uid;
      if (!uid) throw new Error("Usuário não autenticado");

      const exerciciosSalvos = grupos.flatMap(g => g.exercicios);

      await setDoc(doc(db, 'users', uid, 'treino', String(data.targetDay)), {
        nomeTreino: data.title,
        concluido: false,
        adicionadoPor: "ia_coach",
        atualizadoEm: serverTimestamp(),
        exercicios: exerciciosSalvos
      });

      setConfirmed(true);
      setAskOverwrite(false);
      setSavedSuccess(true);
      
      const payload = {
        cardType: 'treino',
        action: 'saved',
        targetDay: data.targetDay,
        nomeTreino: data.title,
        exercicios: exerciciosSalvos,
        timestamp: serverTimestamp()
      };
      
      onConfirm(payload);

    } catch (error) {
      console.error("Erro ao salvar o treino:", error);
    }
  };

  const handleSalvar = async () => {
    if (confirmed) return;

    const uid = auth.currentUser?.uid;
    if (!uid) return;

    const docRef = doc(db, 'users', uid, 'treino', String(data.targetDay));
    const snap = await getDoc(docRef);

    if (snap.exists() && Object.keys(snap.data()).length > 0 && (snap.data() as any).exercicios?.length > 0) {
      setAskOverwrite(true);
    } else {
      performSave();
    }
  };

  if (savedSuccess) {
    const days = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];
    const ativos = data.diasAtivos || [data.targetDay];
    
    return (
      <div style={{ display: 'flex', flexDirection: 'column', width: '100%', alignItems: 'flex-end', marginTop: '10px' }}>
        <div style={{
          backgroundColor: '#1C1C1E', borderRadius: '18px', border: '0.5px solid #1A3A1A',
          width: '100%', padding: '16px', display: 'flex', alignItems: 'center', gap: '16px',
        }}>
          <div style={{
            width: '36px', height: '36px', borderRadius: '50%', backgroundColor: '#0D2A0D',
            display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
          }}>
            <svg width="20" height="15" viewBox="0 0 20 15" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M2 7.5L7.5 13L18 2" stroke="#30D158" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: '15px', fontWeight: 600, color: '#FFFFFF' }}>Treino salvo</div>
            <div style={{ fontSize: '12px', color: '#888888', marginTop: '2px' }}>Já disponível na aba Treino</div>
            
            <div style={{ display: 'flex', gap: '4px', marginTop: '10px' }}>
              {days.map((d, i) => {
                const isActive = ativos.includes(i);
                return (
                  <div key={i} style={{
                    width: '22px', height: '22px', borderRadius: '11px',
                    backgroundColor: isActive ? '#0A84FF22' : '#252525',
                    color: isActive ? '#0A84FF' : '#888888',
                    fontSize: '11px', fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center'
                  }}>
                    {d}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        <div style={{ fontSize: '11px', color: '#555555', marginTop: '6px', paddingRight: '4px' }}>Enviado</div>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%', alignItems: 'flex-end', marginTop: '10px' }}>
      <div style={{
        backgroundColor: '#1C1C1E', borderRadius: '18px', border: '0.5px solid #2C2C2E',
        overflow: 'hidden', width: '100%',
        pointerEvents: confirmed ? 'none' : 'auto', opacity: confirmed ? 0.5 : 1,
        transition: 'opacity 0.2s ease', boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
      }}>
        <div style={{ padding: '14px 16px 12px', borderBottom: '0.5px solid #2C2C2E' }}>
          <div style={{ fontSize: '10px', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#0A84FF', marginBottom: '4px' }}>
            {data.tag}
          </div>
          <div style={{ fontSize: '15px', fontWeight: 600, color: '#FFFFFF' }}>{data.title}</div>
          <div style={{ fontSize: '12px', color: '#888888', marginTop: '3px' }}>{data.subtitle}</div>
          
          {subBanner && !confirmed && (
            <div style={{ marginTop: '12px', padding: '10px 12px', backgroundColor: '#0A84FF11', borderRadius: '8px', border: '1px solid #0A84FF44', fontSize: '13px', color: '#0A84FF', fontWeight: 500 }}>
              Qual exercício deseja substituir? Digite no chat.
            </div>
          )}
        </div>

        <div>
          {grupos.map((grupo, gIdx) => (
            <div key={gIdx}>
              <div style={{ padding: '8px 16px 4px', fontSize: '10px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.07em', color: '#555555', backgroundColor: '#1C1C1E' }}>
                {grupo.label}
              </div>
              
              {grupo.exercicios.map((ex, idx) => (
                <div key={ex.id} style={{ padding: '12px 16px', borderBottom: '0.5px solid #2C2C2E' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
                    <div style={{ width: '20px', height: '20px', borderRadius: '50%', backgroundColor: '#0A84FF22', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px', fontWeight: 700, color: '#0A84FF' }}>
                      {idx + 1}
                    </div>
                    <div style={{ fontSize: '14px', fontWeight: 500, color: '#FFFFFF' }}>{ex.nome}</div>
                  </div>

                  <div style={{ paddingLeft: '28px' }}>
                    <div style={{ display: 'flex', gap: '6px' }}>
                      <ChipEditavel label="Séries" val={ex.series} onSave={(v) => handleUpdateExercicio(gIdx, ex.id, 'series', v)} />
                      <ChipEditavel label="Reps" val={ex.repeticoes} onSave={(v) => handleUpdateExercicio(gIdx, ex.id, 'repeticoes', v)} />
                      <ChipEditavel label="Carga" val={ex.carga} unidade="kg" onSave={(v) => handleUpdateExercicio(gIdx, ex.id, 'carga', v)} />
                    </div>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', marginTop: '6px' }}>
                      {ex.musculos.map((m, midx) => (
                        <div key={midx} style={{ fontSize: '10px', color: '#888', backgroundColor: '#252525', borderRadius: '20px', padding: '2px 8px' }}>
                          {m}
                        </div>
                      ))}
                    </div>

                    {ex.observacao && (
                      <div style={{ fontSize: '11px', color: '#888', marginTop: '4px' }}>
                        {ex.observacao}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>

        {!askOverwrite ? (
          <div style={{ padding: '12px 16px', display: 'flex', gap: '8px' }}>
            <button
              onClick={handleSubstituir}
              style={{ flex: 1, backgroundColor: '#2C2C2E', borderRadius: '12px', height: '42px', border: 'none', fontSize: '14px', fontWeight: 500, color: '#888', cursor: 'pointer' }}
            >
              Substituir div.
            </button>
            <button
              onClick={handleSalvar}
              style={{ flex: 1, backgroundColor: '#0A84FF', borderRadius: '12px', height: '42px', border: 'none', fontSize: '15px', fontWeight: 600, color: '#FFFFFF', cursor: 'pointer' }}
            >
              Salvar treino
            </button>
          </div>
        ) : (
          <div style={{ padding: '16px', backgroundColor: '#252525' }}>
            <div style={{ fontSize: '14px', color: '#FFFFFF', marginBottom: '12px', textAlign: 'center' }}>
              Você já tem um treino neste dia. O que deseja?
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button
                onClick={() => setAskOverwrite(false)}
                style={{ flex: 1, backgroundColor: '#3A3A3C', borderRadius: '10px', height: '36px', border: 'none', fontSize: '14px', color: '#FFFFFF', cursor: 'pointer' }}
              >
                Cancelar
              </button>
              <button
                onClick={performSave}
                style={{ flex: 1, backgroundColor: '#FF453A', borderRadius: '10px', height: '36px', border: 'none', fontSize: '14px', fontWeight: 600, color: '#FFFFFF', cursor: 'pointer' }}
              >
                Substituir
              </button>
            </div>
          </div>
        )}
      </div>
      {confirmed && !savedSuccess && (
        <div style={{ fontSize: '11px', color: '#555555', marginTop: '6px', paddingRight: '4px' }}>Enviado</div>
      )}
    </div>
  );
};

export default CardTreino;
