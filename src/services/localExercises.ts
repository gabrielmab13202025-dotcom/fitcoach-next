/**
 * Compact exercise catalog for Gemini AI Coach context.
 * Loaded from the full exercicios_ptbr.json but only sends
 * name + muscleGroup + mechanics to avoid blowing up the token limit.
 */
import exercisesData from '@/data/exercicios_ptbr.json';

interface ExerciseRef {
  name: string;
  muscleGroup: string;
  mechanics: string;
  equipment: string;
}

// Export compact list (name, muscle, mechanics, equipment) for AI context
// Take top 200 strength exercises to stay within token limits
export const commonExercises: ExerciseRef[] = (() => {
  const filtered = (exercisesData as any[]).filter(e => !['Alongamento', 'Stretching'].includes(e.category || e.muscleGroup));
  const cardios = filtered.filter(e => (e.muscleGroup || '').toLowerCase() === 'cardio' || (e.category || '').toLowerCase() === 'cardio');
  const nonCardios = filtered.filter(e => (e.muscleGroup || '').toLowerCase() !== 'cardio' && (e.category || '').toLowerCase() !== 'cardio');
  
  return [...cardios, ...nonCardios.slice(0, 180)].map(e => ({
    name: e.name,
    muscleGroup: e.muscleGroup || 'Geral',
    mechanics: e.mechanic === 'compound' ? 'Composto' 
             : e.mechanic === 'isolation' ? 'Isolador'
             : e.mechanic || 'N/A',
    equipment: e.equipment || 'N/A',
  }));
})();
