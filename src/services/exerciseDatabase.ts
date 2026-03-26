export interface ExerciseDbItem {
  name: string;
  muscleGroup: string;
  gifUrl: string;
}

export const exerciseDatabase: ExerciseDbItem[] = [
  // PEITO
  { name: 'Supino Reto com Barra', muscleGroup: 'Peito', gifUrl: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNHJ6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eHAmb3M9cw/3o7TKMGpxVfP9vS1G0/giphy.gif' },
  { name: 'Supino Inclinado com Halteres', muscleGroup: 'Peito', gifUrl: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNHJ6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eHAmb3M9cw/3o7TKMGpxVfP9vS1G0/giphy.gif' },
  { name: 'Crucifixo Máquina (Pec Deck)', muscleGroup: 'Peito', gifUrl: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNHJ6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eHAmb3M9cw/3o7TKMGpxVfP9vS1G0/giphy.gif' },
  { name: 'Crossover Polia Alta', muscleGroup: 'Peito', gifUrl: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNHJ6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eHAmb3M9cw/3o7TKMGpxVfP9vS1G0/giphy.gif' },
  { name: 'Flexão de Braços', muscleGroup: 'Peito', gifUrl: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNHJ6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eHAmb3M9cw/3o7TKMGpxVfP9vS1G0/giphy.gif' },

  // COSTAS
  { name: 'Puxada Frontal Aberta', muscleGroup: 'Costas', gifUrl: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNHJ6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eHAmb3M9cw/3o7TKMGpxVfP9vS1G0/giphy.gif' },
  { name: 'Remada Curvada com Barra', muscleGroup: 'Costas', gifUrl: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNHJ6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eHAmb3M9cw/3o7TKMGpxVfP9vS1G0/giphy.gif' },
  { name: 'Remada Baixa (Triângulo)', muscleGroup: 'Costas', gifUrl: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNHJ6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eHAmb3M9cw/3o7TKMGpxVfP9vS1G0/giphy.gif' },
  { name: 'Pulldown com Corda', muscleGroup: 'Costas', gifUrl: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNHJ6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eHAmb3M9cw/3o7TKMGpxVfP9vS1G0/giphy.gif' },
  { name: 'Levantamento Terra', muscleGroup: 'Costas', gifUrl: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNHJ6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eHAmb3M9cw/3o7TKMGpxVfP9vS1G0/giphy.gif' },

  // PERNAS
  { name: 'Agachamento Livre', muscleGroup: 'Pernas', gifUrl: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNHJ6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eHAmb3M9cw/3o7TKMGpxVfP9vS1G0/giphy.gif' },
  { name: 'Leg Press 45', muscleGroup: 'Pernas', gifUrl: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNHJ6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eHAmb3M9cw/3o7TKMGpxVfP9vS1G0/giphy.gif' },
  { name: 'Cadeira Extensora', muscleGroup: 'Pernas', gifUrl: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNHJ6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eHAmb3M9cw/3o7TKMGpxVfP9vS1G0/giphy.gif' },
  { name: 'Mesa Flexora', muscleGroup: 'Pernas', gifUrl: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNHJ6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eHAmb3M9cw/3o7TKMGpxVfP9vS1G0/giphy.gif' },
  { name: 'Afundo com Halteres', muscleGroup: 'Pernas', gifUrl: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNHJ6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eHAmb3M9cw/3o7TKMGpxVfP9vS1G0/giphy.gif' },

  // OMBROS
  { name: 'Desenvolvimento com Halteres', muscleGroup: 'Ombros', gifUrl: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNHJ6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eHAmb3M9cw/3o7TKMGpxVfP9vS1G0/giphy.gif' },
  { name: 'Elevação Lateral', muscleGroup: 'Ombros', gifUrl: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNHJ6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eHAmb3M9cw/3o7TKMGpxVfP9vS1G0/giphy.gif' },
  { name: 'Elevação Frontal', muscleGroup: 'Ombros', gifUrl: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNHJ6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eHAmb3M9cw/3o7TKMGpxVfP9vS1G0/giphy.gif' },
  { name: 'Crucifixo Inverso Polia', muscleGroup: 'Ombros', gifUrl: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNHJ6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eHAmb3M9cw/3o7TKMGpxVfP9vS1G0/giphy.gif' },

  // BRAÇOS (BÍCEPS/TRÍCEPS)
  { name: 'Rosca Direta com Barra W', muscleGroup: 'Braços', gifUrl: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNHJ6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eHAmb3M9cw/3o7TKMGpxVfP9vS1G0/giphy.gif' },
  { name: 'Rosca Martelo Halteres', muscleGroup: 'Braços', gifUrl: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNHJ6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eHAmb3M9cw/3o7TKMGpxVfP9vS1G0/giphy.gif' },
  { name: 'Tríceps Pulley (Barra Reta)', muscleGroup: 'Braços', gifUrl: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNHJ6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eHAmb3M9cw/3o7TKMGpxVfP9vS1G0/giphy.gif' },
  { name: 'Tríceps Corda', muscleGroup: 'Braços', gifUrl: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNHJ6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eHAmb3M9cw/3o7TKMGpxVfP9vS1G0/giphy.gif' },
  { name: 'Tríceps Testa', muscleGroup: 'Braços', gifUrl: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNHJ6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eXB6eHAmb3M9cw/3o7TKMGpxVfP9vS1G0/giphy.gif' },
];
