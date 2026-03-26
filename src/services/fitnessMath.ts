import { UserProfile } from "@/store/useStore";

/**
 * TMB — Mifflin-St Jeor (Krause)
 * Homens: TMB = (10 × peso) + (6.25 × altura) - (5 × idade) + 5
 * Mulheres: TMB = (10 × peso) + (6.25 × altura) - (5 × idade) - 161
 */
export const calculateBMR = (profile: UserProfile): number => {
  const { weight, height, age, gender } = profile;
  const bmr = (10 * weight) + (6.25 * height) - (5 * age);
  return gender === 'male' ? bmr + 5 : bmr - 161;
};

/**
 * GET — Gasto Energético Total
 */
export const getActivityMultiplier = (level: string): number => {
  switch (level) {
    case 'sedentario': return 1.2;
    case 'leve': return 1.375;
    case 'moderado': return 1.55;
    case 'muito_ativo': return 1.725;
    default: return 1.2;
  }
};

/**
 * Ajuste por objetivo
 */
export const getGoalAdjustment = (goal: string): number => {
  switch (goal) {
    case 'lose_fat': return -400;
    case 'gain_muscle': return 300;
    case 'performance': return 0;
    case 'health': return -200;
    default: return 0;
  }
};

/**
 * Distribuição de macros
 * Perder gordura: Prot 30% | Carb 40% | Gord 30%
 * Ganhar massa: Prot 30% | Carb 50% | Gord 20%
 * Manter: Prot 25% | Carb 50% | Gord 25%
 * Performance: Prot 25% | Carb 55% | Gord 20%
 */
export const getMacroDistribution = (goal: string) => {
  switch (goal) {
    case 'lose_fat': return { p: 0.30, c: 0.40, f: 0.30 };
    case 'gain_muscle': return { p: 0.30, c: 0.50, f: 0.20 };
    case 'performance': return { p: 0.25, c: 0.55, f: 0.20 };
    case 'health': 
    case 'recomposition':
    default: return { p: 0.25, c: 0.50, f: 0.25 };
  }
};

export const calculateTargets = (profile: UserProfile) => {
  const bmr = calculateBMR(profile);
  const activeLevel = profile.nivelAtividade || 'sedentario';
  const get = bmr * getActivityMultiplier(activeLevel);
  const targetCalories = Math.round(get + getGoalAdjustment(profile.goal));
  
  const dist = getMacroDistribution(profile.goal);
  const targetProtein = Math.round((targetCalories * dist.p) / 4);
  const targetCarbs = Math.round((targetCalories * dist.c) / 4);
  const targetFat = Math.round((targetCalories * dist.f) / 9);

  return { targetCalories, targetProtein, targetCarbs, targetFat };
};
