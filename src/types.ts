export type DayOfWeek = 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';

export type MuscleGroup = 
  | 'Chest' 
  | 'Upper Chest'
  | 'Triceps' 
  | 'Forearms' 
  | 'Back' 
  | 'Biceps' 
  | 'Shoulders' 
  | 'Traps'
  | 'Legs' 
  | 'Calves' 
  | 'Core' 
  | 'Neck' 
  | 'Cardio' 
  | 'Full Body';

export interface ExerciseDefinition {
  id: string;
  name: string;
  targetMuscle: MuscleGroup;
  secondaryMuscles?: MuscleGroup[];
  defaultSets: number;
  defaultReps: string; // e.g. "10", "15", "8", "5 min"
  isTimeBased?: boolean;
  equipment: string;
  instructions: string[];
  tips: string[];
  imageUrl?: string;
  customImageUrl?: string;
}

export interface WorkoutSessionTemplate {
  title: string;
  timeWindow: string; // e.g. "6AM - 7AM" or "8PM - 9PM"
  focus: string;
  exercises: {
    exerciseId: string;
    targetSets: number;
    targetReps: string;
  }[];
}

export interface DailyScheduleTemplate {
  day: DayOfWeek;
  morningWorkout: WorkoutSessionTemplate | null;
  eveningWorkout: WorkoutSessionTemplate;
}

export interface SetLog {
  setNumber: number;
  targetReps: string;
  completedReps: number;
  weight: number; // in kg or lbs
  completed: boolean;
  notes?: string;
}

export interface ExerciseLog {
  exerciseId: string;
  sets: SetLog[];
  completed: boolean;
  notes?: string;
}

export interface MealItemTemplate {
  id: string;
  name: string;
  portion: string;
  timeWindow: string; // e.g. "5AM - 6AM"
  recommendedTime: string;
  category: 'meal' | 'water';
  amountMl?: number;
}

export type MealItem = MealItemTemplate;
export type WaterScheduleItem = MealItemTemplate;

export interface DailyMealLog {
  itemId: string;
  completed: boolean;
  completedAt?: string;
}

export interface DailyLog {
  date: string; // YYYY-MM-DD
  morningCompleted: boolean;
  eveningCompleted: boolean;
  exercises: Record<string, ExerciseLog>; // key is exerciseId
  meals: Record<string, boolean>; // key is meal itemId
  waterLogs: Record<string, boolean>; // key is water itemId
  totalWaterDrankMl: number;
  notes?: string;
  rating?: number; // 1 to 5
}

export interface BodyMetricEntry {
  id: string;
  date: string; // YYYY-MM-DD
  weightKg?: number;
  bodyFatPercentage?: number;
  neckCm?: number;
  chestCm?: number;
  armsCm?: number;
  waistCm?: number;
  thighsCm?: number;
  calvesCm?: number;
  notes?: string;
}

export interface AppSettings {
  darkMode: boolean;
  unit: 'kg' | 'lbs';
  soundEnabled: boolean;
  notificationsEnabled: boolean;
  restTimerDuration: number; // in seconds
  reminderTimes: {
    potatoMeal: string; // "05:15"
    morningWorkout: string; // "06:00"
    eggMeal: string; // "08:15"
    water1: string; // "07:00"
    water2: string; // "09:00"
    water3: string; // "10:00"
    water4: string; // "15:00"
    water5: string; // "19:00"
    water6: string; // "20:00"
    beansMeal: string; // "18:15"
    eveningWorkout: string; // "20:00"
  };
}
