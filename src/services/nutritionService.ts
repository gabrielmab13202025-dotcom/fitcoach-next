import { Food } from '@/store/useStore';

export interface OpenFoodFactsProduct {
  product_name?: string;
  product_name_pt?: string;
  brands?: string;
  image_url?: string;
  image_front_url?: string;
  nutriscore_grade?: string;
  allergens_tags?: string[];
  ingredients_text?: string;
  categories_tags?: string[];
  nutriments?: {
    'energy-kcal_100g'?: number;
    'energy-kcal_serving'?: number;
    proteins_100g?: number;
    proteins_serving?: number;
    carbohydrates_100g?: number;
    carbohydrates_serving?: number;
    fat_100g?: number;
    fat_serving?: number;
    [key: string]: any;
  };
  serving_size?: string;
}

// --- Cache ---
const CACHE_KEY = 'fitcoach_product_cache';

const getCache = (): Record<string, Food> => {
  if (typeof window === 'undefined') return {};
  try {
    const saved = localStorage.getItem(CACHE_KEY);
    return saved ? JSON.parse(saved) : {};
  } catch {
    return {};
  }
};

const saveToCache = (barcode: string, food: Food) => {
  if (typeof window === 'undefined') return;
  try {
    const cache = getCache();
    cache[barcode] = food;
    localStorage.setItem(CACHE_KEY, JSON.stringify(cache));
  } catch {
    // localStorage pode falhar em modo privado
  }
};

// --- Mapper ---
// CORREÇÃO 1: sempre usa valores por 100g para consistência.
// O nutritionService antigo usava _serving como prioridade, mas a API
// do Open Food Facts retorna _serving como undefined na maioria dos
// produtos brasileiros, zerando proteína/carbs/fat/calories.
const mapToFood = (p: OpenFoodFactsProduct): Food => {
  const protein   = p.nutriments?.proteins_100g        ?? p.nutriments?.proteins_serving        ?? 0;
  const carbs     = p.nutriments?.carbohydrates_100g   ?? p.nutriments?.carbohydrates_serving   ?? 0;
  const fat       = p.nutriments?.fat_100g             ?? p.nutriments?.fat_serving             ?? 0;
  const calories  = p.nutriments?.['energy-kcal_100g'] ?? p.nutriments?.['energy-kcal_serving'] ?? 0;

  const rawName = p.product_name_pt || p.product_name || 'Produto Desconhecido';

  return {
    name:      rawName.charAt(0).toUpperCase() + rawName.slice(1),
    amount:    '100g',
    protein:   Math.round(protein  * 10) / 10,
    carbs:     Math.round(carbs    * 10) / 10,
    fat:       Math.round(fat      * 10) / 10,
    calories:  Math.round(calories),
    imageUrl:  p.image_url || p.image_front_url,
    brand:     p.brands,
    nutriscore: p.nutriscore_grade?.toUpperCase(),
  };
};

// --- Barcode ---
export const fetchProductByBarcode = async (barcode: string): Promise<Food | null> => {
  try {
    const cache = getCache();
    if (cache[barcode]) return cache[barcode];

    const response = await fetch(`/api/barcode/${barcode}`);

    // CORREÇÃO 2: verificação de response.ok que estava faltando.
    // Sem isso, um 429 ou 500 da API causava crash silencioso.
    if (!response.ok) {
      console.warn(`Barcode API retornou ${response.status} para ${barcode}`);
      return null;
    }

    const data = await response.json();

    if (data.status === 1 && data.product) {
      const food = mapToFood(data.product);
      saveToCache(barcode, food);
      return food;
    }
    return null;
  } catch (error) {
    console.error('Erro ao buscar produto por barcode:', error);
    return null;
  }
};

// --- Search ---
// CORREÇÃO 3: query vazia não deve mandar string "Arroz, Feijão..."
// para a API — isso retorna resultados irrelevantes e confusos.
// Se não há query, retorna vazio e deixa a UI decidir o fallback.
export const searchProducts = async (
  query: string,
  page: number = 1
): Promise<{ foods: Food[]; totalPages: number }> => {
  if (!query.trim()) {
    return { foods: [], totalPages: 0 };
  }

  try {
    const url = `/api/search?query=${encodeURIComponent(query.trim())}&page=${page}`;
    const response = await fetch(url);

    if (!response.ok) {
      console.warn(`Search API retornou ${response.status}`);
      return { foods: [], totalPages: 0 };
    }

    const data = await response.json();

    if (!data.products || data.products.length === 0) {
      return { foods: [], totalPages: 0 };
    }

    const foods = data.products.map((p: OpenFoodFactsProduct) => mapToFood(p));
    const totalPages = Math.ceil((data.count || 0) / 24);

    return { foods, totalPages: Math.max(1, totalPages) };
  } catch (error) {
    console.error('Erro na busca de produtos:', error);
    return { foods: [], totalPages: 0 };
  }
};
