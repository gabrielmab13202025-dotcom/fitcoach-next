import { Food } from '@/store/useStore';

// Uma base de dados local com base na TACO (Tabela Brasileira de Composição de Alimentos)
// e marcas famosas para garantir latência ZERO nas buscas mais comuns.
// Todos os valores são por 100g, exceto quando especificado no nome.

export const LOCAL_BR_FOODS: Food[] = [
  // Carnes e Aves
  { name: 'Peito de Frango (Grelhado)', amount: '100g', protein: 31.5, carbs: 0, fat: 3.2, calories: 159, nutriscore: 'A' },
  { name: 'Peito de Frango (Cozido)', amount: '100g', protein: 30, carbs: 0, fat: 3, calories: 150, nutriscore: 'A' },
  { name: 'Patinho (Moído/Grelhado)', amount: '100g', protein: 35.9, carbs: 0, fat: 7.3, calories: 219, nutriscore: 'B' },
  { name: 'Coxão Mole (Grelhado)', amount: '100g', protein: 32.4, carbs: 0, fat: 8.9, calories: 219, nutriscore: 'B' },
  { name: 'Filé Mignon (Sem gordura, Grelhado)', amount: '100g', protein: 32.8, carbs: 0, fat: 8.8, calories: 220, nutriscore: 'B' },
  { name: 'Alcatra (Grelhada)', amount: '100g', protein: 31.9, carbs: 0, fat: 11.6, calories: 241, nutriscore: 'C' },
  { name: 'Carne Suína (Lombo Assado)', amount: '100g', protein: 35.7, carbs: 0, fat: 6.4, calories: 210, nutriscore: 'B' },
  { name: 'Peixe (Tilápia Grelhada)', amount: '100g', protein: 26.2, carbs: 0, fat: 2.7, calories: 129, nutriscore: 'A' },
  { name: 'Salmão (Grelhado)', amount: '100g', protein: 25.4, carbs: 0, fat: 8.1, calories: 182, nutriscore: 'A' },
  { name: 'Atum Sólido ao Natural (Lata)', amount: '100g', protein: 25.5, carbs: 0, fat: 0.9, calories: 110, nutriscore: 'A' },

  // Ovos
  { name: 'Ovo de Galinha Inteiro (Cozido)', amount: '100g (~2 ovos)', protein: 13.3, carbs: 0.6, fat: 9.5, calories: 146, nutriscore: 'A' },
  { name: 'Clara de Ovo (Cozida)', amount: '100g (~3 claras)', protein: 11.1, carbs: 0, fat: 0, calories: 47, nutriscore: 'A' },
  { name: 'Gema de Ovo (Cozida)', amount: '100g', protein: 16.5, carbs: 1.5, fat: 30.5, calories: 353, nutriscore: 'C' },
  { name: 'Ovo Mexido', amount: '100g', protein: 13.5, carbs: 1.5, fat: 11.5, calories: 165, nutriscore: 'B' },

  // Carboidratos Base
  { name: 'Arroz Branco (Cozido)', amount: '100g', protein: 2.5, carbs: 28.1, fat: 0.2, calories: 128, nutriscore: 'B' },
  { name: 'Arroz Integral (Cozido)', amount: '100g', protein: 2.6, carbs: 25.8, fat: 1.0, calories: 124, nutriscore: 'A' },
  { name: 'Feijão Carioca (Cozido)', amount: '100g', protein: 4.8, carbs: 13.6, fat: 0.5, calories: 76, nutriscore: 'A' },
  { name: 'Feijão Preto (Cozido)', amount: '100g', protein: 4.5, carbs: 14.0, fat: 0.5, calories: 77, nutriscore: 'A' },
  { name: 'Batata Doce (Cozida)', amount: '100g', protein: 1.2, carbs: 18.4, fat: 0.1, calories: 77, nutriscore: 'A' },
  { name: 'Batata Inglesa (Cozida)', amount: '100g', protein: 1.2, carbs: 11.9, fat: 0.1, calories: 52, nutriscore: 'A' },
  { name: 'Mandioca / Aipim (Cozido)', amount: '100g', protein: 0.8, carbs: 30.1, fat: 0.3, calories: 125, nutriscore: 'B' },
  { name: 'Macarrão de Sêmola (Cozido sem molho)', amount: '100g', protein: 3.7, carbs: 25.9, fat: 0.4, calories: 124, nutriscore: 'B' },
  { name: 'Macarrão Integral (Cozido)', amount: '100g', protein: 5.3, carbs: 26.5, fat: 0.6, calories: 124, nutriscore: 'A' },
  { name: 'Tapioca (Goma Preparada)', amount: '100g', protein: 0.2, carbs: 54.8, fat: 0, calories: 220, nutriscore: 'C' },
  { name: 'Cuscuz de Milho (Cozido)', amount: '100g', protein: 2.2, carbs: 25.3, fat: 0.7, calories: 113, nutriscore: 'B' },
  { name: 'Aveia em Flocos', amount: '100g', protein: 13.9, carbs: 60.5, fat: 8.5, calories: 394, nutriscore: 'A' },
  { name: 'Farelo de Aveia', amount: '100g', protein: 17.3, carbs: 50.8, fat: 7.0, calories: 346, nutriscore: 'A' },

  // Pães e Derivados
  { name: 'Pão Francês', amount: '100g (~2 unidades)', protein: 8.0, carbs: 58.7, fat: 3.1, calories: 300, nutriscore: 'C' },
  { name: 'Pão de Forma Tradicional', amount: '100g (~4 fatias)', protein: 8.5, carbs: 49.9, fat: 3.5, calories: 253, nutriscore: 'C' },
  { name: 'Pão de Forma Integral', amount: '100g', protein: 9.4, carbs: 41.5, fat: 3.7, calories: 253, nutriscore: 'A' },
  { name: 'Rap10 Tradicional (Massa de Wrap)', amount: '100g', protein: 7.5, carbs: 52.0, fat: 6.8, calories: 310, nutriscore: 'C' },

  // Frutas Clássicas
  { name: 'Banana Prata', amount: '100g (1 média)', protein: 1.3, carbs: 26.0, fat: 0.1, calories: 98, nutriscore: 'A' },
  { name: 'Banana Nanica', amount: '100g', protein: 1.4, carbs: 23.8, fat: 0.1, calories: 92, nutriscore: 'A' },
  { name: 'Maçã Fuji (com casca)', amount: '100g (1 média)', protein: 0.3, carbs: 15.2, fat: 0.2, calories: 56, nutriscore: 'A' },
  { name: 'Mamão Formosa', amount: '100g', protein: 0.8, carbs: 11.6, fat: 0.1, calories: 45, nutriscore: 'A' },
  { name: 'Morango', amount: '100g', protein: 0.9, carbs: 6.8, fat: 0.3, calories: 30, nutriscore: 'A' },
  { name: 'Abacate', amount: '100g', protein: 1.2, carbs: 6.0, fat: 8.4, calories: 96, nutriscore: 'B' },
  { name: 'Laranja Pêra', amount: '100g', protein: 1.0, carbs: 8.9, fat: 0.1, calories: 37, nutriscore: 'A' },

  // Laticínios
  { name: 'Leite Integral (Líquido)', amount: '100g/ml', protein: 3.3, carbs: 4.6, fat: 3.0, calories: 59, nutriscore: 'B' },
  { name: 'Leite Desnatado (Líquido)', amount: '100g/ml', protein: 3.2, carbs: 4.7, fat: 0.1, calories: 33, nutriscore: 'A' },
  { name: 'Iogurte Natural Integral', amount: '100g', protein: 4.1, carbs: 4.8, fat: 3.0, calories: 61, nutriscore: 'B' },
  { name: 'Iogurte Natural Desnatado', amount: '100g', protein: 4.5, carbs: 5.5, fat: 0.2, calories: 43, nutriscore: 'A' },
  { name: 'Queijo Muçarela', amount: '100g', protein: 22.6, carbs: 3.0, fat: 25.2, calories: 330, nutriscore: 'D' },
  { name: 'Queijo Prato', amount: '100g', protein: 22.7, carbs: 1.9, fat: 29.1, calories: 360, nutriscore: 'D' },
  { name: 'Queijo Minas Frescal', amount: '100g', protein: 17.4, carbs: 3.2, fat: 20.2, calories: 264, nutriscore: 'C' },
  { name: 'Queijo Cottage', amount: '100g', protein: 11.0, carbs: 2.7, fat: 4.3, calories: 93, nutriscore: 'A' },
  { name: 'Requeijão Tradicional', amount: '100g', protein: 9.6, carbs: 2.4, fat: 23.4, calories: 257, nutriscore: 'D' },
  { name: 'Requeijão Light', amount: '100g', protein: 11.2, carbs: 3.1, fat: 12.0, calories: 165, nutriscore: 'C' },

  // Suplementos (Média Padrão)
  { name: 'Whey Protein Concentrado (80%)', amount: '100g', protein: 80.0, carbs: 6.0, fat: 6.0, calories: 400, nutriscore: 'A', brand: 'Genérico' },
  { name: 'Whey Protein Isolado (90%)', amount: '100g', protein: 90.0, carbs: 1.5, fat: 1.0, calories: 375, nutriscore: 'A', brand: 'Genérico' },
  { name: 'Hipercalórico Padrão', amount: '100g', protein: 15.0, carbs: 75.0, fat: 2.0, calories: 378, nutriscore: 'C', brand: 'Genérico' },
  { name: 'Creatina', amount: '100g', protein: 0, carbs: 0, fat: 0, calories: 0, nutriscore: 'A', brand: 'Genérico' },
  { name: 'Pasta de Amendoim Integral', amount: '100g', protein: 26.0, carbs: 16.0, fat: 50.0, calories: 600, nutriscore: 'C', brand: 'Genérico' },

  // Óleos e Gorduras
  { name: 'Azeite de Oliva Extravirgem', amount: '100g/ml', protein: 0, carbs: 0, fat: 100.0, calories: 884, nutriscore: 'C' },
  { name: 'Manteiga com Sal', amount: '100g', protein: 0.4, carbs: 0.1, fat: 82.2, calories: 726, nutriscore: 'E' },
  { name: 'Margarina com Sal', amount: '100g', protein: 0.1, carbs: 0, fat: 81.7, calories: 717, nutriscore: 'D' },
  { name: 'Óleo de Soja', amount: '100g/ml', protein: 0, carbs: 0, fat: 100.0, calories: 884, nutriscore: 'D' }
];

// Otimização da busca offline (algoritmo hiper-rápido de O(N))
export const searchLocalBrFoods = (query: string): Food[] => {
  const normQuery = query.toLowerCase().trim().replace(/[áàãâä]/g, 'a').replace(/[éèêë]/g, 'e').replace(/[íìîï]/g, 'i').replace(/[óòõôö]/g, 'o').replace(/[úùûü]/g, 'u').replace(/[ç]/g, 'c');
  
  if (!normQuery) return [];

  const scoredFoods = LOCAL_BR_FOODS.map(food => {
    const normName = food.name.toLowerCase().replace(/[áàãâä]/g, 'a').replace(/[éèêë]/g, 'e').replace(/[íìîï]/g, 'i').replace(/[óòõôö]/g, 'o').replace(/[úùûü]/g, 'u').replace(/[ç]/g, 'c');
    let score = 0;
    
    // Exact full word matches get highest priority
    const words = normName.split(/[() -]+/);
    const queryWords = normQuery.split(' ');

    const hasExactWordMatch = queryWords.every(qw => words.includes(qw));
    if (normName === normQuery) score = 100;
    else if (normName.startsWith(normQuery)) score = 80;
    else if (hasExactWordMatch) score = 60;
    else if (normName.includes(normQuery)) score = 40;
    
    // Keyword specific boosts
    if (normQuery === 'ovo' && (normName.includes('inteiro') || normName.includes('cozido'))) score += 5;
    if (normQuery === 'whey' && normName.includes('concentrado')) score += 5;
    if (normQuery === 'frango' && normName.includes('peito')) score += 5;

    return { food, score };
  });

  return scoredFoods
    .filter(sf => sf.score > 0)
    .sort((a, b) => b.score - a.score)
    .map(sf => sf.food);
};
