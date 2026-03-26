'use client';

import React from 'react';
import { LogOut, User, Scale, Ruler, Target, Dumbbell, Calendar, ChevronRight, Flame, Beef, Wheat, Droplets, Database } from 'lucide-react';
import { UserProfile } from '@/store/useStore';
import { signOut } from '@/lib/firebaseService';
import { seedFirebaseExercises } from '@/services/databaseSeeder';
import AppleStepper from '@/components/AppleStepper';
import DrumPicker from '@/components/DrumPicker';

const ageValues = Array.from({ length: 90 }, (_, i) => 10 + i);
const weightValues = Array.from({ length: 321 }, (_, i) => 40 + i * 0.5);
const heightValues = Array.from({ length: 131 }, (_, i) => 120 + i);

interface ProfileTabProps {
  profile: UserProfile | null;
  userName: string;
  userPhoto: string;
  onUpdateProfile: (field: string, value: any) => void;
  onCompleteOnboarding?: (profile: UserProfile) => void;
}

const GOAL_LABELS: Record<string, string> = {
  lose_fat: '🔥 Perda de Gordura',
  gain_muscle: '💪 Ganho de Massa',
  recomposition: '⚖️ Recomposição Corporal',
};

const EXPERIENCE_LABELS: Record<string, string> = {
  beginner: 'Iniciante',
  intermediate: 'Intermediário',
  advanced: 'Avançado',
};

const GENDER_LABELS: Record<string, string> = {
  male: 'Masculino',
  female: 'Feminino',
};

const InfoRow: React.FC<{ icon: React.ReactNode; label: string; value: string; onClick?: () => void }> = ({ icon, label, value, onClick }) => (
  <div style={{
    display: 'flex', alignItems: 'center', gap: '14px',
    padding: '14px 0',
    borderBottom: '0.5px solid rgba(255,255,255,0.06)',
    cursor: onClick ? 'pointer' : 'default',
  }} onClick={onClick}>
    <div style={{
      width: '36px', height: '36px', borderRadius: '10px',
      background: 'rgba(0,122,255,0.12)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      flexShrink: 0, color: '#007AFF',
    }}>
      {icon}
    </div>
    <div style={{ flex: 1 }}>
      <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)', fontWeight: 600, marginBottom: '2px' }}>
        {label}
      </div>
      <div style={{ fontSize: '15px', color: 'white', fontWeight: 500 }}>
        {value}
      </div>
    </div>
    {onClick && <ChevronRight size={16} color="rgba(255,255,255,0.2)" />}
  </div>
);

const EditableRow: React.FC<{
  icon: React.ReactNode;
  label: string;
  value: any;
  type: 'stepper' | 'picker';
  pickerValues?: any[];
  pickerUnit?: string;
  stepperConfig?: { step: number; min: number; max: number };
  onChange: (val: any) => void;
}> = ({ icon, label, value, type, pickerValues, pickerUnit, stepperConfig, onChange }) => {
  const [isEditing, setIsEditing] = React.useState(false);
  
  return (
    <div style={{ padding: '14px 0', borderBottom: '0.5px solid rgba(255,255,255,0.06)' }}>
      <div 
        onClick={() => setIsEditing(!isEditing)}
        style={{ display: 'flex', alignItems: 'center', gap: '14px', cursor: 'pointer', WebkitTapHighlightColor: 'transparent' }}
      >
        <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'rgba(0,122,255,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, color: '#007AFF' }}>
          {icon}
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)', fontWeight: 600, marginBottom: '2px' }}>{label}</div>
          <div style={{ fontSize: '15px', color: 'white', fontWeight: 500 }}>
            {value} {pickerUnit && !isEditing ? pickerUnit : ''}
          </div>
        </div>
        <ChevronRight size={16} color="rgba(255,255,255,0.2)" style={{ transform: isEditing ? 'rotate(90deg)' : 'none', transition: '0.2s' }} />
      </div>
      
      {isEditing && (
        <div style={{ paddingTop: '16px', display: 'flex', justifyContent: 'center', paddingBottom: '8px' }}>
          {type === 'picker' && pickerValues && (
             <DrumPicker value={value} values={pickerValues} onChange={onChange} unit={pickerUnit} width={120} />
          )}
          {type === 'stepper' && stepperConfig && (
             <AppleStepper value={value} onChange={onChange} {...stepperConfig} />
          )}
        </div>
      )}
    </div>
  );
};

const ProfileTab: React.FC<ProfileTabProps> = ({ profile, userName, userPhoto, onUpdateProfile, onCompleteOnboarding }) => {
  // Safe exit if no profile (should not happen with new App.tsx flow)
  if (!profile) return null;

  // Calculate BMI
  const heightM = profile.height / 100;
  const bmi = profile.weight / (heightM * heightM);
  const bmiLabel = bmi < 18.5 ? 'Abaixo do peso' : bmi < 25 ? 'Peso normal' : bmi < 30 ? 'Sobrepeso' : 'Obesidade';
  const bmiColor = bmi < 18.5 ? '#007AFF' : bmi < 25 ? '#34C759' : bmi < 30 ? '#FF9500' : '#FF3B30';

  return (
    <div style={{ height: '100%', overflowY: 'auto', WebkitOverflowScrolling: 'touch' as any, paddingBottom: '100px' }}>
      {/* Hero */}
      <div style={{
        padding: '36px 20px 28px',
        background: 'transparent',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '14px',
      }}>
        {userPhoto ? (
          <img src={userPhoto} alt={userName} style={{
            width: '110px', height: '110px', borderRadius: '50%',
            border: '2px solid rgba(255,255,255,0.15)',
            objectFit: 'cover'
          }} />
        ) : (
          <div style={{
            width: '110px', height: '110px', borderRadius: '50%',
            background: '#007AFF',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <User size={48} color="white" />
          </div>
        )}
        <div style={{ textAlign: 'center' }}>
          <h2 style={{ margin: '0 0 8px', fontSize: '22px', fontWeight: 700, color: 'white', letterSpacing: '-0.3px' }}>
            {userName || 'Usuário'}
          </h2>
          <span style={{
            padding: '4px 12px', borderRadius: '20px',
            background: 'rgba(255,255,255,0.08)',
            border: '0.5px solid rgba(255,255,255,0.1)',
            fontSize: '13px', color: '#8E8E93', fontWeight: 500,
          }}>
            {EXPERIENCE_LABELS[profile.experience] || 'Atleta'}
          </span>
        </div>
      </div>

      <div style={{ padding: '0 20px 32px' }}>

        {/* BMI Card */}
        <div style={{
          background: 'rgba(28, 28, 30, 0.8)',
          borderRadius: '16px', padding: '18px 16px',
          border: '0.5px solid rgba(255,255,255,0.06)',
          marginBottom: '16px',
          display: 'flex', justifyContent: 'space-around',
        }}>
          {[
            { label: 'Peso', value: `${profile.weight} kg` },
            { label: 'Altura', value: `${profile.height} cm` },
            { label: 'IMC', value: bmi.toFixed(1), color: bmiColor, sub: bmiLabel },
          ].map(s => (
            <div key={s.label} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '22px', fontWeight: 700, color: s.color || 'white', letterSpacing: '-0.5px', fontVariantNumeric: 'tabular-nums' }}>{s.value}</div>
              <div style={{ fontSize: '11px', color: '#8E8E93', marginTop: '3px', fontWeight: 500, letterSpacing: '0.2px' }}>{s.label}</div>
              {s.sub && <div style={{ fontSize: '10px', color: s.color, marginTop: '1px', fontWeight: 600 }}>{s.sub}</div>}
            </div>
          ))}
        </div>

        {/* Info section */}
        <div style={{
          background: 'rgba(28, 28, 30, 0.8)',
          borderRadius: '16px', padding: '0 16px',
          border: '0.5px solid rgba(255,255,255,0.06)',
          marginBottom: '16px',
        }}>
          <InfoRow icon={<Target size={16} />} label="Objetivo Global" value={GOAL_LABELS[profile.goal] || profile.goal} />
          <EditableRow 
            icon={<Calendar size={16} />} label="Idade" value={profile.age} 
            type="picker" pickerValues={ageValues} pickerUnit="anos" onChange={(v) => onUpdateProfile('age', v)} 
          />
          <EditableRow 
            icon={<Scale size={16} />} label="Peso Atual" value={profile.weight} 
            type="picker" pickerValues={weightValues} pickerUnit="kg" onChange={(v) => onUpdateProfile('weight', v)} 
          />
          <EditableRow 
            icon={<Ruler size={16} />} label="Altura" value={profile.height} 
            type="picker" pickerValues={heightValues} pickerUnit="cm" onChange={(v) => onUpdateProfile('height', v)} 
          />
          <InfoRow icon={<User size={16} />} label="Gênero" value={GENDER_LABELS[profile.gender] || profile.gender} />
          <div style={{
            display: 'flex', alignItems: 'center', gap: '14px',
            padding: '14px 0',
          }}>
            <div style={{
              width: '36px', height: '36px', borderRadius: '10px',
              background: 'rgba(0,122,255,0.12)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0, color: '#007AFF',
            }}>
              <Dumbbell size={16} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)', fontWeight: 600, marginBottom: '2px' }}>Nível de Experiência</div>
              <div style={{ fontSize: '15px', color: 'white', fontWeight: 500 }}>{EXPERIENCE_LABELS[profile.experience]}</div>
            </div>
          </div>
        </div>

        {/* Macros & Calories Section */}
        <h3 style={{ fontSize: '18px', fontWeight: 600, color: 'white', marginBottom: '12px', paddingLeft: '4px' }}>Metas Diárias</h3>
        <div style={{
          background: 'rgba(28, 28, 30, 0.8)',
          borderRadius: '16px', padding: '0 16px',
          border: '0.5px solid rgba(255,255,255,0.06)',
          marginBottom: '20px',
        }}>
          <EditableRow 
            icon={<Flame size={16} />} label="Calorias Alvo" value={profile.targetCalories || 2000} 
            type="stepper" stepperConfig={{ step: 50, min: 500, max: 5000 }} pickerUnit="kcal" onChange={(v) => onUpdateProfile('targetCalories', v)} 
          />
          <EditableRow 
            icon={<Beef size={16} />} label="Proteínas" value={profile.targetProtein || 150} 
            type="stepper" stepperConfig={{ step: 5, min: 0, max: 500 }} pickerUnit="g" onChange={(v) => onUpdateProfile('targetProtein', v)} 
          />
          <EditableRow 
            icon={<Wheat size={16} />} label="Carboidratos" value={profile.targetCarbs || 200} 
            type="stepper" stepperConfig={{ step: 5, min: 0, max: 500 }} pickerUnit="g" onChange={(v) => onUpdateProfile('targetCarbs', v)} 
          />
          <EditableRow 
            icon={<Droplets size={16} />} label="Gorduras" value={profile.targetFat || 60} 
            type="stepper" stepperConfig={{ step: 5, min: 0, max: 500 }} pickerUnit="g" onChange={(v) => onUpdateProfile('targetFat', v)} 
          />
        </div>

        {/* AI tip */}
        <div style={{
          background: 'rgba(28, 28, 30, 0.8)',
          borderRadius: '16px', padding: '14px 16px',
          border: '0.5px solid rgba(255,255,255,0.06)',
          borderLeft: '3px solid #007AFF',
          marginBottom: '20px',
          display: 'flex', gap: '10px', alignItems: 'flex-start',
        }}>
          <span style={{ fontSize: '18px', flexShrink: 0 }}>💡</span>
          <div style={{ fontSize: '13px', color: '#8E8E93', lineHeight: 1.55 }}>
            Para atualizar seu peso ou objetivo, basta dizer ao <strong style={{ color: 'rgba(255,255,255,0.7)' }}>FitCoach AI</strong>. Ex: <em>&quot;Me pesei hoje: 80kg&quot;</em> ou <em>&quot;Quero mudar para ganho de massa&quot;</em>.
          </div>
        </div>

        {/* Seeding Button - Temporary */}
        <button
          onClick={() => {
            if (window.confirm('Tem certeza que deseja popular o banco de dados? Isso enviará todos os exercícios do arquivo JSON para o Firestore.')) {
              seedFirebaseExercises();
            }
          }}
          style={{
            width: '100%', padding: '14px',
            background: 'rgba(0,122,255,0.08)',
            border: '0.5px solid rgba(0,122,255,0.2)',
            borderRadius: '14px', color: '#007AFF',
            fontWeight: 600, fontSize: '16px', letterSpacing: '-0.1px', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
            marginBottom: '12px',
            fontFamily: 'inherit', WebkitTapHighlightColor: 'transparent' as any,
          }}
        >
          <Database size={16} strokeWidth={1.8} />
          Popular Banco de Dados
        </button>

        {/* Logout */}
        <button
          onClick={() => signOut()}
          style={{
            width: '100%', padding: '14px',
            background: 'rgba(255,59,48,0.08)',
            border: '0.5px solid rgba(255,59,48,0.2)',
            borderRadius: '14px', color: '#FF3B30',
            fontWeight: 600, fontSize: '16px', letterSpacing: '-0.1px', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
            fontFamily: 'inherit', WebkitTapHighlightColor: 'transparent' as any,
          }}
        >
          <LogOut size={16} strokeWidth={1.8} />
          Sair da conta
        </button>
      </div>
    </div>
  );
};

export default ProfileTab;
