import { writeBatch, doc, collection } from 'firebase/firestore';
import { db } from '@/lib/firebaseService';
// We import the data file directly. 
import exercisesData from '@/data/exercicios_ptbr.json';

export const seedFirebaseExercises = async () => {
  try {
    console.log('[Seeder] Starting to seed exercises database...');
    console.log(`[Seeder] Found ${exercisesData.length} exercises to upload.`);

    if (!Array.isArray(exercisesData) || exercisesData.length === 0) {
      alert("Nenhum dado encontrado no arquivo JSON ou o formato está incorreto.");
      return;
    }

    // Firestore allows a maximum of 500 writes per batch.
    const BATCH_SIZE = 450; 
    let batchCount = 0;
    let currentBatch = writeBatch(db);
    let operationCounter = 0;

    const exercisesRef = collection(db, 'exercises');

    for (let i = 0; i < exercisesData.length; i++) {
      const exercise = exercisesData[i];
      
      // Ensure required fields
      if (!exercise.id || !exercise.name) {
        console.warn(`[Seeder] Skipped item at index ${i} due to missing id or name`);
        continue;
      }

      const docRef = doc(exercisesRef, exercise.id);
      currentBatch.set(docRef, {
        id: exercise.id,
        name: exercise.name,
        name_en: exercise.name_en || '',
        muscleGroup: exercise.muscleGroup || 'Geral',
        primaryMuscles: exercise.primaryMuscles || [],
        secondaryMuscles: exercise.secondaryMuscles || [],
        equipment: exercise.equipment || 'Nenhum',
        mechanic: exercise.mechanic || null,
        level: exercise.level || 'Intermediário',
        category: exercise.category || 'Força',
        instructions: exercise.instructions || [],
        force: exercise.force || null,
      });

      operationCounter++;

      // If we hit the batch limit, commit and start a new batch
      if (operationCounter === BATCH_SIZE) {
        await currentBatch.commit();
        batchCount++;
        console.log(`[Seeder] Committed batch ${batchCount} (${operationCounter} items)`);
        
        // Reset for next batch
        currentBatch = writeBatch(db);
        operationCounter = 0;
      }
    }

    // Commit any remaining operations in the final batch
    if (operationCounter > 0) {
      await currentBatch.commit();
      batchCount++;
      console.log(`[Seeder] Committed final batch ${batchCount} (${operationCounter} items)`);
    }

    console.log('[Seeder] Seeding completed successfully!');
    alert("Banco populado com sucesso!");

  } catch (error) {
    console.error("[Seeder] Error populating database: ", error);
    alert("Erro ao popular banco de dados. Verifique o console.");
  }
};
