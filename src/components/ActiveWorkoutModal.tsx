import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ExerciseDefinition, ExerciseLog, SetLog, WorkoutSessionTemplate } from '../types';
import { ExerciseVisual } from './ExerciseVisual';
import { SoundService } from '../services/audioNotifications';
import confetti from 'canvas-confetti';
import { 
  X, 
  Check, 
  ChevronLeft, 
  ChevronRight, 
  Timer, 
  Plus, 
  Minus, 
  Award, 
  Info, 
  Flame
} from 'lucide-react';

interface ActiveWorkoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  sessionTemplate: WorkoutSessionTemplate;
  sessionType: 'morning' | 'evening';
  date: string;
  exerciseLibrary: Record<string, ExerciseDefinition>;
  exerciseLogs: Record<string, ExerciseLog>;
  onUpdateExerciseLog: (exerciseId: string, log: ExerciseLog) => void;
  onCompleteSession: (type: 'morning' | 'evening') => void;
  onOpenRestTimer: (initialSecs?: number) => void;
  onSaveCustomImage: (exerciseId: string, url: string) => void;
  customData: Record<string, { customImageUrl?: string }>;
  weightUnit: 'kg' | 'lbs';
  soundEnabled: boolean;
  defaultRestSecs: number;
}

export const ActiveWorkoutModal: React.FC<ActiveWorkoutModalProps> = ({
  isOpen,
  onClose,
  sessionTemplate,
  sessionType,
  exerciseLibrary,
  exerciseLogs,
  onUpdateExerciseLog,
  onCompleteSession,
  onOpenRestTimer,
  onSaveCustomImage,
  customData,
  weightUnit,
  soundEnabled,
  defaultRestSecs
}) => {
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [showHowTo, setShowHowTo] = useState(false);

  const currentItem = sessionTemplate.exercises[currentExerciseIndex];
  const currentDef = currentItem ? (exerciseLibrary[currentItem.exerciseId] || {
    id: currentItem.exerciseId,
    name: currentItem.exerciseId,
    targetMuscle: 'Full Body',
    equipment: 'Gym',
    defaultSets: currentItem.targetSets,
    defaultReps: currentItem.targetReps,
    instructions: ['Execute exercise with strictly controlled cadence.'],
    tips: ['Keep breathing and engage core.']
  }) : null;

  // Initialize or get current exercise log
  const currentLog: ExerciseLog = (currentItem && exerciseLogs[currentItem.exerciseId]) || {
    exerciseId: currentItem?.exerciseId || '',
    completed: false,
    sets: Array.from({ length: currentItem?.targetSets || 2 }, (_, i) => ({
      setNumber: i + 1,
      targetReps: currentItem?.targetReps || '10',
      completedReps: parseInt(currentItem?.targetReps || '10', 10) || 10,
      weight: 0,
      completed: false
    }))
  };

  if (!isOpen || !currentItem || !currentDef) return null;

  const handleSetToggle = (setIndex: number) => {
    const sets = [...currentLog.sets];
    const isNowCompleted = !sets[setIndex].completed;
    sets[setIndex] = {
      ...sets[setIndex],
      completed: isNowCompleted
    };

    const allCompleted = sets.every((s) => s.completed);
    const updatedLog: ExerciseLog = {
      ...currentLog,
      sets,
      completed: allCompleted
    };

    onUpdateExerciseLog(currentItem.exerciseId, updatedLog);

    if (isNowCompleted) {
      if (soundEnabled) {
        SoundService.playTick();
      }
      // Trigger rest timer
      onOpenRestTimer(defaultRestSecs);
    }
  };

  const handleWeightChange = (setIndex: number, delta: number) => {
    const sets = [...currentLog.sets];
    const newWeight = Math.max(0, (sets[setIndex].weight || 0) + delta);
    sets[setIndex] = {
      ...sets[setIndex],
      weight: newWeight
    };
    onUpdateExerciseLog(currentItem.exerciseId, {
      ...currentLog,
      sets
    });
  };

  const handleRepsChange = (setIndex: number, delta: number) => {
    const sets = [...currentLog.sets];
    const newReps = Math.max(1, (sets[setIndex].completedReps || 10) + delta);
    sets[setIndex] = {
      ...sets[setIndex],
      completedReps: newReps
    };
    onUpdateExerciseLog(currentItem.exerciseId, {
      ...currentLog,
      sets
    });
  };

  const handleAddSet = () => {
    const nextSetNum = currentLog.sets.length + 1;
    const lastSet = currentLog.sets[currentLog.sets.length - 1];
    const newSet: SetLog = {
      setNumber: nextSetNum,
      targetReps: lastSet?.targetReps || '10',
      completedReps: lastSet?.completedReps || 10,
      weight: lastSet?.weight || 0,
      completed: false
    };
    onUpdateExerciseLog(currentItem.exerciseId, {
      ...currentLog,
      sets: [...currentLog.sets, newSet],
      completed: false
    });
  };

  const handleFinishWorkout = () => {
    onCompleteSession(sessionType);
    if (soundEnabled) {
      SoundService.playSuccessFanfare();
    }
    try {
      confetti({
        particleCount: 120,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch {
      // ignore
    }
    onClose();
  };

  const totalExercises = sessionTemplate.exercises.length;
  const progressPercent = ((currentExerciseIndex + 1) / totalExercises) * 100;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-4 bg-slate-900/60 backdrop-blur-md">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 10 }}
        transition={{ duration: 0.2 }}
        id="active-workout-modal"
        className="w-full max-w-xl max-h-[95vh] bg-white border border-slate-200 rounded-3xl shadow-2xl flex flex-col overflow-hidden text-slate-900 backdrop-blur-2xl transition-colors"
      >
        {/* Top Progress & Header */}
        <div className="relative bg-slate-50 p-4 border-b border-slate-200 flex items-center justify-between">
          <div className="absolute top-0 left-0 h-1 bg-gradient-to-r from-orange-600 to-amber-500 shadow-xs shadow-orange-500 transition-all duration-300" style={{ width: `${progressPercent}%` }} />
          
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-orange-500/15 text-orange-500 border border-orange-500/30 shadow-xs shadow-orange-500/20">
              <Flame className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-orange-600">
                {sessionType === 'morning' ? 'Morning Gym Session' : 'Evening Routine'}
              </span>
              <div className="text-xs text-slate-500 font-medium">
                Exercise {currentExerciseIndex + 1} of {totalExercises}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.95 }}
              type="button"
              onClick={() => onOpenRestTimer(defaultRestSecs)}
              className="px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-orange-600 flex items-center gap-1 border border-orange-500/30 shadow-xs cursor-pointer"
            >
              <Timer className="w-3.5 h-3.5" />
              <span>Rest Timer</span>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-900 border border-slate-200 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </motion.button>
          </div>
        </div>

        {/* Exercise Main Area */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-4">
          {/* Title & Tag */}
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-orange-500/15 text-orange-600 border border-orange-500/30">
                  {currentDef.targetMuscle}
                </span>
                <span className="text-xs text-slate-500 font-medium">
                  Target: {currentItem.targetSets} sets × {currentItem.targetReps} reps
                </span>
              </div>
              <h2 className="text-xl font-black text-slate-900">{currentDef.name}</h2>
            </div>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.95 }}
              type="button"
              onClick={() => setShowHowTo(!showHowTo)}
              className={`p-2 rounded-2xl border text-xs font-bold flex items-center gap-1 transition-all cursor-pointer ${
                showHowTo 
                  ? 'bg-orange-500 text-white border-orange-400 shadow-md shadow-orange-500/25' 
                  : 'bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-700'
              }`}
            >
              <Info className="w-4 h-4" />
              <span>{showHowTo ? 'Hide Cues' : 'Form Cues'}</span>
            </motion.button>
          </div>

          {/* Toggleable Form Cues Section */}
          <AnimatePresence>
            {showHowTo && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="space-y-3 p-3.5 bg-slate-50 border border-slate-200 rounded-2xl overflow-hidden"
              >
                <ExerciseVisual
                  exerciseId={currentDef.id}
                  exerciseName={currentDef.name}
                  targetMuscle={currentDef.targetMuscle}
                  customImageUrl={customData[currentDef.id]?.customImageUrl || currentDef.customImageUrl}
                  onSaveCustomImage={(url) => onSaveCustomImage(currentDef.id, url)}
                  className="h-44 w-full"
                />
                <div className="text-xs text-slate-700 space-y-1">
                  <p className="font-bold text-orange-600 text-[10px] uppercase tracking-widest">Cues:</p>
                  <p>{currentDef.instructions[0]}</p>
                  {currentDef.tips && currentDef.tips[0] && (
                    <p className="text-slate-500 italic">Tip: {currentDef.tips[0]}</p>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Sets Tracker Table */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-[10px] font-bold text-slate-500 uppercase tracking-widest px-2">
              <span>Set #</span>
              <span>Weight ({weightUnit})</span>
              <span>Reps</span>
              <span>Complete</span>
            </div>

            <div className="space-y-2">
              {currentLog.sets.map((set, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ scale: 1.01 }}
                  className={`p-3 rounded-2xl border transition-all flex items-center justify-between gap-2 ${
                    set.completed
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-900 shadow-xs shadow-emerald-500/10'
                      : 'bg-slate-50 border-slate-200 text-slate-800'
                  }`}
                >
                  {/* Set number */}
                  <div className="flex items-center gap-2">
                    <span className={`w-7 h-7 rounded-xl font-bold flex items-center justify-center text-xs ${
                      set.completed ? 'bg-emerald-500 text-white shadow-md shadow-emerald-500/20' : 'bg-slate-200 text-slate-700'
                    }`}>
                      {set.setNumber}
                    </span>
                    <span className="text-[11px] text-slate-500 hidden sm:inline font-medium">
                      (Goal: {set.targetReps})
                    </span>
                  </div>

                  {/* Weight modifier */}
                  <div className="flex items-center gap-1 bg-slate-200/80 border border-slate-300 rounded-xl px-1.5 py-1">
                    <button
                      type="button"
                      onClick={() => handleWeightChange(idx, -2.5)}
                      className="p-1 rounded-lg hover:bg-slate-300 text-slate-600 active:scale-95 cursor-pointer"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <input
                      type="number"
                      value={set.weight || ''}
                      placeholder="0"
                      onChange={(e) => {
                        const val = parseFloat(e.target.value) || 0;
                        const sets = [...currentLog.sets];
                        sets[idx].weight = val;
                        onUpdateExerciseLog(currentItem.exerciseId, { ...currentLog, sets });
                      }}
                      className="w-12 bg-transparent text-center text-xs font-bold text-slate-900 focus:outline-none"
                    />
                    <span className="text-[10px] text-slate-500 pr-1">{weightUnit}</span>
                    <button
                      type="button"
                      onClick={() => handleWeightChange(idx, 2.5)}
                      className="p-1 rounded-lg hover:bg-slate-300 text-slate-600 active:scale-95 cursor-pointer"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>

                  {/* Reps modifier */}
                  <div className="flex items-center gap-1 bg-slate-200/80 border border-slate-300 rounded-xl px-1.5 py-1">
                    <button
                      type="button"
                      onClick={() => handleRepsChange(idx, -1)}
                      className="p-1 rounded-lg hover:bg-slate-300 text-slate-600 active:scale-95 cursor-pointer"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="w-6 text-center text-xs font-bold text-slate-900">
                      {set.completedReps}
                    </span>
                    <span className="text-[10px] text-slate-500 pr-1">reps</span>
                    <button
                      type="button"
                      onClick={() => handleRepsChange(idx, 1)}
                      className="p-1 rounded-lg hover:bg-slate-300 text-slate-600 active:scale-95 cursor-pointer"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>

                  {/* Check button */}
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.9 }}
                    type="button"
                    onClick={() => handleSetToggle(idx)}
                    className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all shadow-md cursor-pointer ${
                      set.completed
                        ? 'bg-emerald-500 text-white shadow-emerald-500/25'
                        : 'bg-slate-200 hover:bg-slate-300 border border-slate-300 text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <Check className="w-5 h-5 stroke-[3]" />
                  </motion.button>
                </motion.div>
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.97 }}
              type="button"
              onClick={handleAddSet}
              className="w-full py-2.5 rounded-2xl border border-dashed border-slate-300 hover:border-orange-500/50 bg-slate-50 text-xs font-bold text-slate-600 hover:text-orange-600 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5 text-orange-500" />
              <span>Add Extra Set</span>
            </motion.button>
          </div>
        </div>

        {/* Navigation Footer */}
        <div className="p-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between gap-2">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.95 }}
            type="button"
            disabled={currentExerciseIndex === 0}
            onClick={() => setCurrentExerciseIndex(currentExerciseIndex - 1)}
            className="py-2.5 px-4 rounded-2xl bg-slate-200 disabled:opacity-30 hover:bg-slate-300 text-xs font-bold text-slate-800 flex items-center gap-1 border border-slate-300 transition-all cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Prev</span>
          </motion.button>

          {currentExerciseIndex < totalExercises - 1 ? (
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.95 }}
              type="button"
              onClick={() => setCurrentExerciseIndex(currentExerciseIndex + 1)}
              className="py-2.5 px-5 rounded-2xl bg-orange-500 hover:bg-orange-600 font-bold text-xs text-white flex items-center gap-1.5 shadow-md shadow-orange-500/25 transition-all cursor-pointer"
            >
              <span>Next Exercise</span>
              <ChevronRight className="w-4 h-4" />
            </motion.button>
          ) : (
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.95 }}
              type="button"
              onClick={handleFinishWorkout}
              className="py-2.5 px-6 rounded-2xl bg-emerald-500 hover:bg-emerald-600 font-black text-xs text-white flex items-center gap-1.5 shadow-md shadow-emerald-500/25 transition-all cursor-pointer"
            >
              <Award className="w-4 h-4" />
              <span>Complete Workout!</span>
            </motion.button>
          )}
        </div>
      </motion.div>
    </div>
  );
};
