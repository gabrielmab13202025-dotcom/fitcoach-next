'use client';

import React, { useState, useMemo } from 'react';
import { Search, X, ChevronLeft, Dumbbell } from 'lucide-react';
import { motion } from 'framer-motion';
import exercisesData from '@/data/exercicios_ptbr.json';

interface ExerciseItem {
  id: string | number;
  name: string;
  muscleGroup: string;
  equipment?: string;
  difficulty?: string;
}

interface ExerciseSearchProps {
  onClose: () => void;
  onSelect: (exercise: { name: string; muscleGroup: string; gifUrl: string }) => void;
  filterCategory?: string;
}

export default function ExerciseSearch({ onSelect, onClose, filterCategory }: ExerciseSearchProps) {
  const [searchTerm, setSearchTerm] = useState('');

  const exercises = useMemo(() => exercisesData as ExerciseItem[], []);

  const filteredExercises = useMemo(() => {
    let list = exercises;
    if (filterCategory) {
      list = list.filter(ex => 
        (ex.muscleGroup || '').toLowerCase() === filterCategory.toLowerCase() || 
        ((ex as any).category || '').toLowerCase() === filterCategory.toLowerCase()
      );
    }

    const search = searchTerm.toLowerCase().trim();
    if (!search) return list;

    return list.filter(ex => {
      const name = ex.name.toLowerCase();
      const nameEn = ((ex as any).name_en || '').toLowerCase();
      const muscle = ex.muscleGroup.toLowerCase();
      const equip = (ex.equipment || '').toLowerCase();
      const primary = ((ex as any).primaryMuscles || []).join(' ').toLowerCase();
      
      const matchesName = name.includes(search);
      const matchesNameEn = nameEn.includes(search);
      const matchesMuscle = muscle.includes(search);
      const matchesEquip = equip.includes(search);
      const matchesPrimary = primary.includes(search);
      
      let isAliasMatch = false;
      const s = search;
      if (s === 'costas') isAliasMatch = muscle.includes('costas') || muscle.includes('dorsal') || primary.includes('lats') || primary.includes('back');
      if (s === 'ombro' || s === 'ombros') isAliasMatch = muscle.includes('ombros') || primary.includes('shoulders');
      if (s === 'cardio') isAliasMatch = muscle.includes('cardio') || ((ex as any).category || '').toLowerCase().includes('cardio');
      if (s === 'peito') isAliasMatch = muscle.includes('peito') || primary.includes('chest');
      if (s === 'pernas' || s === 'perna') isAliasMatch = muscle.includes('quadr') || muscle.includes('posterior') || primary.includes('quadriceps') || primary.includes('hamstrings') || primary.includes('glutes');
      if (s === 'braços' || s === 'braço') isAliasMatch = muscle.includes('bíceps') || muscle.includes('tríceps') || primary.includes('biceps') || primary.includes('triceps');
      if (s === 'abdomen' || s === 'abdominal' || s === 'abs') isAliasMatch = muscle.includes('abdômen') || primary.includes('abdominals');
      if (s === 'gluteo' || s === 'glúteo' || s === 'gluteos') isAliasMatch = muscle.includes('glúteos') || primary.includes('glutes');
      if (s === 'panturrilha') isAliasMatch = muscle.includes('panturrilha') || primary.includes('calves');
      if (s === 'trapézio' || s === 'trapezio') isAliasMatch = muscle.includes('trapézio') || primary.includes('traps');
      if (s === 'lombar') isAliasMatch = muscle.includes('lombar') || primary.includes('lower back');
      if (s === 'antebraço' || s === 'antebraco') isAliasMatch = muscle.includes('antebraço') || primary.includes('forearms');

      return matchesName || matchesNameEn || matchesMuscle || matchesEquip || matchesPrimary || isAliasMatch;
    });
  }, [exercises, searchTerm, filterCategory]);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={styles.overlay}
    >
      <div style={styles.header}>
        <div style={styles.headerTop}>
          <button onClick={onClose} style={styles.backButton}>
            <ChevronLeft size={28} color="white" />
          </button>
          <h1 style={styles.title}>{filterCategory === 'Cardio' ? 'Adicionar Cardio' : 'Buscar Exercício'}</h1>
        </div>

        <div style={styles.searchContainer}>
          <Search size={22} color="#8E8E93" style={styles.searchIcon} />
          <input
            autoFocus
            placeholder="Pesquisar..."
            style={styles.input}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          {searchTerm && (
            <button onClick={() => setSearchTerm('')} style={styles.clearButton}>
              <X size={20} color="#8E8E93" />
            </button>
          )}
        </div>
      </div>

      <div style={styles.list}>
        {filteredExercises.map((item, index) => (
          <div 
            key={item.id || index} 
            style={styles.card}
            onClick={() => {
              onSelect({
                name: item.name,
                muscleGroup: item.muscleGroup,
                gifUrl: ''
              });
              onClose();
            }}
          >
            <div style={styles.iconArea}>
              <Dumbbell size={24} color="#00C6FF" />
            </div>
            <div style={styles.info}>
              <span style={styles.exerciseName}>{item.name}</span>
              <span style={styles.muscleText}>{item.muscleGroup}</span>
              {item.equipment && (
                <span style={{ fontSize: '11px', color: '#00C6FF', fontWeight: 500, marginTop: '2px' }}>
                  {item.equipment}
                </span>
              )}
            </div>
          </div>
        ))}

        {filteredExercises.length === 0 && (
          <div style={styles.emptyState}>
            <span style={{ color: '#8E8E93', fontSize: '16px' }}>Nenhum exercício encontrado.</span>
          </div>
        )}
      </div>
    </motion.div>
  );
}

const styles = {
  overlay: {
    position: 'fixed' as const,
    top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: '#000000',
    zIndex: 9999,
    display: 'flex',
    flexDirection: 'column' as const,
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    color: 'white',
    height: '100dvh',
    width: '100vw'
  },
  header: {
    paddingTop: 'calc(env(safe-area-inset-top) + 24px)',
    paddingBottom: '20px',
    backgroundColor: '#000000',
  },
  headerTop: {
    display: 'flex',
    alignItems: 'center',
    padding: '0 20px',
    marginBottom: '24px'
  },
  backButton: {
    background: 'none',
    border: 'none',
    padding: '8px',
    marginLeft: '-8px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center'
  },
  title: {
    fontSize: '34px',
    fontWeight: 700,
    margin: 0,
    letterSpacing: '-0.5px'
  },
  searchContainer: {
    position: 'relative' as const,
    padding: '0 20px',
    display: 'flex',
    alignItems: 'center'
  },
  searchIcon: {
    position: 'absolute' as const,
    left: '35px'
  },
  input: {
    flex: 1,
    backgroundColor: '#1C1C1E',
    border: 'none',
    borderRadius: '12px',
    padding: '14px 44px',
    color: 'white',
    fontSize: '17px',
    outline: 'none',
    height: '44px'
  },
  clearButton: {
    position: 'absolute' as const,
    right: '35px',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center'
  },
  list: {
    flex: 1,
    overflowY: 'auto' as const,
    WebkitOverflowScrolling: 'touch' as const,
    padding: '10px 20px 100px',
  },
  card: {
    backgroundColor: '#1C1C1E',
    borderRadius: '16px',
    padding: '16px',
    marginBottom: '12px',
    display: 'flex',
    alignItems: 'center',
    cursor: 'pointer',
    border: '1px solid #2C2C2E'
  },
  iconArea: {
    width: '48px',
    height: '48px',
    backgroundColor: '#2C2C2E',
    borderRadius: '12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: '16px'
  },
  info: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '2px',
    flex: 1
  },
  exerciseName: {
    fontSize: '17px',
    fontWeight: 600,
    color: 'white',
    lineHeight: '1.2'
  },
  muscleText: {
    fontSize: '14px',
    color: '#8E8E93',
    fontWeight: 400
  },
  emptyState: {
    textAlign: 'center' as const,
    marginTop: '60px',
    padding: '0 40px'
  }
};
