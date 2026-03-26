import { doc, getDoc, updateDoc, arrayUnion, serverTimestamp } from 'firebase/firestore';
import { db } from '@/lib/firebaseService';

// Adicionar itens a uma refeição sem apagar os existentes
export async function addItemsToMeal(
  uid: string,
  dia: number,
  refeicao: string,
  itens: any[]
) {
  try {
    const ref = doc(db, 'users', uid, 'dieta', String(dia));
    
    // Certificar que refeicao é string limpa caso o DB use chaves lowercased
    const safeRefeicao = refeicao.toLowerCase().replace(/\s/g, '');

    await updateDoc(ref, {
      [safeRefeicao]: arrayUnion(...itens),
      atualizadoEm: serverTimestamp()
    });
  } catch (error) {
    console.error("Erro ao addItemsToMeal:", error);
  }
}

// Substituir um item específico em uma refeição
export async function replaceItemInMeal(
  uid: string,
  dia: number,
  refeicao: string,
  idRemover: string,
  itemNovo: any
) {
  try {
    const ref = doc(db, 'users', uid, 'dieta', String(dia));
    const safeRefeicao = refeicao.toLowerCase().replace(/\s/g, '');
    const snap = await getDoc(ref);
    if (!snap.exists()) return;

    const refeicaoAtual = snap.data()[safeRefeicao] ?? [];
    const atualizada = refeicaoAtual.filter((i: any) => i.id !== idRemover);
    atualizada.push(itemNovo);

    await updateDoc(ref, {
      [safeRefeicao]: atualizada,
      atualizadoEm: serverTimestamp()
    });
  } catch (error) {
    console.error("Erro ao replaceItemInMeal:", error);
  }
}

// Recalcular macros após mudança de perfil
export async function recalcularMacros(uid: string) {
  try {
    const snap = await getDoc(doc(db, 'users', uid));
    if (!snap.exists()) return;
    
    // Handle nested profile mapping if using standard fitcoach structure
    const data = snap.data();
    const p = data.profile || data;

    if (!p.peso || !p.altura || !p.idade) {
       console.warn("Faltam dados essenciais para recalcular macros.");
       return;
    }

    const tmb = p.sexo === 'masculino'
      ? (10 * p.peso) + (6.25 * p.altura) - (5 * p.idade) + 5
      : (10 * p.peso) + (6.25 * p.altura) - (5 * p.idade) - 161;

    const fatores: Record<string, number> = {
      sedentario: 1.2, leve: 1.375, moderado: 1.55, muito_ativo: 1.725
    };
    const get = tmb * (fatores[p.nivelAtividade] ?? 1.2);

    const ajustes: Record<string, number> = {
      perder_gordura: -400, ganhar_massa: 300, manter: 0, performance: 0, saude: -200
    };
    const kcal = Math.round(get + (ajustes[p.objetivo] ?? 0));

    const distrib: Record<string, number[]> = {
      perder_gordura: [0.30, 0.40, 0.30],
      ganhar_massa:   [0.30, 0.50, 0.20],
      manter:         [0.25, 0.50, 0.25],
      performance:    [0.25, 0.55, 0.20],
      saude:          [0.25, 0.50, 0.25],
    };
    const [pp, pc, pg] = distrib[p.objetivo] ?? [0.25, 0.50, 0.25];

    await updateDoc(doc(db, 'users', uid), {
      caloriasAlvo: kcal,
      macrosAlvo: {
        proteina:     Math.round((kcal * pp) / 4),
        carboidratos: Math.round((kcal * pc) / 4),
        gordura:      Math.round((kcal * pg) / 9),
      },
      atualizadoEm: serverTimestamp()
    });
  } catch (error) {
    console.error("Erro ao recalcularMacros:", error);
  }
}
