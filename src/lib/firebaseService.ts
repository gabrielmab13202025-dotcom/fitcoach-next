import { initializeApp, getApps } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithRedirect,
  getRedirectResult,
  signOut as firebaseSignOut,
  onAuthStateChanged,
  User
} from 'firebase/auth';
import { getFirestore, doc, getDoc, setDoc, updateDoc, serverTimestamp, enableIndexedDbPersistence, collection, getDocs, writeBatch } from 'firebase/firestore';
import { UserProfile, Meal, Workout, WorkoutLog, CardioSession } from '@/store/useStore';
import { calculateTargets } from '@/services/fitnessMath';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

// Initialize Firebase only once
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
export const auth = getAuth(app);
export const db = getFirestore(app);

// Enable offline persistence (only on client side)
if (typeof window !== 'undefined') {
  enableIndexedDbPersistence(db).catch((err) => {
    console.warn("Firestore offline persistence fallback:", err.code);
  });
}

const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

// ─── Auth ───────────────────────────────────────────────────────────────────

export const signInWithGoogle = async () => {
  const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
  const isStandalone = (typeof window !== 'undefined') && (window.matchMedia('(display-mode: standalone)').matches || (window.navigator as any).standalone);
  const isIframe = (typeof window !== 'undefined') && window.self !== window.top;

  if (isMobile && !isStandalone) {
    return signInWithRedirect(auth, googleProvider);
  } else {
    try {
      return await signInWithPopup(auth, googleProvider);
    } catch (error: any) {
      if (error.code === 'auth/popup-blocked') {
        if (isIframe) {
          throw new Error("Google bloqueia login dentro de previews. Por favor, abra o app em uma nova aba normal, entre na sua conta, e depois atualize o preview.");
        }
        console.warn("Popup bloqueado, tentando redirecionamento...");
        return signInWithRedirect(auth, googleProvider);
      }
      throw error;
    }
  }
};

export const getRedirectResultAuth = () => getRedirectResult(auth);
export const signOut = () => {
  if (typeof window !== 'undefined') {
    localStorage.clear();
  }
  return firebaseSignOut(auth);
};
export const onAuthChange = (callback: (user: User | null) => void) =>
  onAuthStateChanged(auth, callback);

// ─── User Data ───────────────────────────────────────────────────────────────

export interface FirestoreUserData {
  profile?: UserProfile;
  dietPlan?: Meal[];
  workoutPlan?: Workout[];
  cardioData?: CardioSession[];
  adherenceData?: number[];
  workoutLog?: WorkoutLog;
  displayName?: string;
  photoURL?: string;
  updatedAt?: any;
}

export const loadUserData = async (uid: string): Promise<FirestoreUserData | null> => {
  try {
    const ref = doc(db, 'users', uid);
    const snap = await getDoc(ref);
    
    if (!snap.exists()) {
      // First login: Auto-create profile
      const user = auth.currentUser;
      const baseProfile = {
        profile: {
          onboardingCompleto: false
        } as any,
        displayName: user?.displayName || '',
        photoURL: user?.photoURL || '',
        email: user?.email || '',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      };
      await setDoc(ref, baseProfile);
      return baseProfile as unknown as FirestoreUserData;
    }

    const baseData = snap.data();

    // Load subcollections for Diet and Workout
    const dietSnap = await getDocs(collection(db, 'users', uid, 'dieta'));
    const dietPlan: Meal[] = [];
    dietSnap.forEach(d => {
      const data = d.data();
      if (data.meals) dietPlan.push(...data.meals);
    });

    const workoutSnap = await getDocs(collection(db, 'users', uid, 'treino'));
    const workoutPlan: Workout[] = [];
    workoutSnap.forEach(d => {
      workoutPlan.push(d.data() as Workout);
    });

    return {
      ...baseData,
      dietPlan: dietPlan.length ? dietPlan : baseData.dietPlan, // Fallback for old schema
      workoutPlan: workoutPlan.length ? workoutPlan : baseData.workoutPlan,
    } as FirestoreUserData;

  } catch (e) {
    console.error('Erro ao carregar dados do usuário:', e);
    return null;
  }
};

export const saveUserDBSync = async (uid: string, patch: Partial<FirestoreUserData>) => {
  try {
    const batch = writeBatch(db);
    const userRef = doc(db, 'users', uid);
    
    const { dietPlan, workoutPlan, ...basePatch } = patch;
    
    // Update base user doc
    if (Object.keys(basePatch).length > 0) {
      batch.set(userRef, { ...basePatch, updatedAt: serverTimestamp() }, { merge: true });
    }

    // Update Dieta subcollection grouping by dayIndex
    if (dietPlan && dietPlan.length > 0) {
      const mealsByDay: Record<number, Meal[]> = {};
      dietPlan.forEach(meal => {
        const d = meal.dayIndex ?? 0;
        if (!mealsByDay[d]) mealsByDay[d] = [];
        mealsByDay[d].push(meal);
      });
      
      Object.entries(mealsByDay).forEach(([day, meals]) => {
        const dRef = doc(db, 'users', uid, 'dieta', String(day));
        batch.set(dRef, { meals }, { merge: true });
      });
    }

    // Update Treino subcollection (using mapping of day to index 0-6 if needed, or string id)
    if (workoutPlan && workoutPlan.length > 0) {
      const days = ['Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira', 'Sábado-feira', 'Domingo'];
      workoutPlan.forEach(workout => {
        const dayIdx = days.indexOf(workout.day);
        if (dayIdx !== -1) {
          const wRef = doc(db, 'users', uid, 'treino', String(dayIdx));
          batch.set(wRef, workout, { merge: true });
        }
      });
    }

    await batch.commit();
  } catch (e) {
    console.error('Erro ao sincronizar dados via Batch:', e);
    throw e;
  }
};

export const saveUserData = async (uid: string, data: FirestoreUserData) => {
  try {
    // Legacy fallback, forward to the new batch sync logic
    await saveUserDBSync(uid, data);
  } catch (e) {
    console.error('Erro ao salvar dados antigos:', e);
  }
};

export const updateProfileField = async (
  uid: string,
  field: string,
  value: any
) => {
  try {
    const ref = doc(db, 'users', uid);
    await updateDoc(ref, {
      [`profile.${field}`]: value,
      updatedAt: serverTimestamp(),
    });
    console.log(`[Firebase] Campo atualizado: ${field} = ${value}`);
  } catch (e) {
    console.error('Erro ao atualizar campo:', e);
  }
};

export const updateProfileAndRecalculate = async (
  uid: string,
  field: string,
  value: any
) => {
  try {
    const ref = doc(db, 'users', uid);
    const snap = await getDoc(ref);
    if (!snap.exists()) return;

    const data = snap.data();
    const profile = data.profile || {};
    profile[field] = value; // update the field in memory

    const updates: any = {
      [`profile.${field}`]: value,
      updatedAt: serverTimestamp(),
    };

    // If the changed field affects macros, recalculate
    if (field === 'nivelAtividade' || field === 'objetivo' || field === 'goal') {
      const newTargets = calculateTargets(profile as UserProfile);
      updates['profile.targetCalories'] = newTargets.targetCalories;
      updates['profile.targetProtein'] = newTargets.targetProtein;
      updates['profile.targetCarbs'] = newTargets.targetCarbs;
      updates['profile.targetFat'] = newTargets.targetFat;
      console.log('[Firebase] Macros recalculados baseados na nova alteração do perfil.');
    }

    await updateDoc(ref, updates);
  } catch (e) {
    console.error('Erro ao atualizar perfil e recalcular macros:', e);
  }
};

export const addItemsToMeal = async (
  uid: string,
  targetDay: number,
  targetMealName: string,
  newFoods: any[]
) => {
  try {
    const mealRef = doc(db, 'users', uid, 'dieta', String(targetDay));
    const snap = await getDoc(mealRef);

    if (snap.exists()) {
      const data = snap.data();
      const meals = data.meals || [];
      const mealIndex = meals.findIndex(
        (m: any) =>
          m.name.toLowerCase().replace(/\s/g, '') ===
          targetMealName.toLowerCase().replace(/\s/g, '')
      );

      if (mealIndex !== -1) {
        // Create new array to trigger reference changes if needed, but here we just need to save to Firestore
        meals[mealIndex].foods = [...meals[mealIndex].foods, ...newFoods];
        await updateDoc(mealRef, { meals });
        console.log(`[Firebase] Itens adicionados à refeição: ${targetMealName}`);
      } else {
        console.warn(`[Firebase] Refeição não encontrada: ${targetMealName}`);
      }
    } else {
      console.warn(`[Firebase] Documento de dieta não encontrado para o dia: ${targetDay}`);
    }
  } catch (error) {
    console.error('[Firebase] Erro ao adicionar itens à refeição:', error);
  }
};
