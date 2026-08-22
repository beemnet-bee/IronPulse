import React from 'react';
import { motion } from 'motion/react';
import { ExerciseDefinition } from '../types';
import { ExerciseVisual } from './ExerciseVisual';
import { X, Dumbbell, ShieldCheck, Zap, Award, Clock, ArrowRight, Sparkles, Edit3 } from 'lucide-react';

interface ExerciseDetailModalProps {
  exercise: ExerciseDefinition | null;
  isOpen: boolean;
  onClose: () => void;
  onSaveCustomImage: (exerciseId: string, url: string) => void;
  onOpenTimer?: () => void;
  onOpenEditExercise?: (exercise: ExerciseDefinition) => void;
  highestWeightLogged?: number;
  weightUnit?: 'kg' | 'lbs';
}

export const ExerciseDetailModal: React.FC<ExerciseDetailModalProps> = ({
  exercise,
  isOpen,
  onClose,
  onSaveCustomImage,
  onOpenTimer,
  onOpenEditExercise,
  highestWeightLogged,
  weightUnit = 'kg'
}) => {
  if (!isOpen || !exercise) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3.5 sm:p-4 bg-slate-900/60 backdrop-blur-md">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 10 }}
        transition={{ duration: 0.2 }}
        id="exercise-detail-modal"
        className="w-full max-w-lg max-h-[90vh] bg-white border border-slate-200 rounded-3xl shadow-2xl flex flex-col overflow-hidden text-slate-900 backdrop-blur-2xl transition-colors"
      >
        {/* Modal Top Header */}
        <div className="p-4 sm:p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-orange-500/15 border border-orange-500/30 text-orange-500 shadow-xs shadow-orange-500/20">
              <Dumbbell className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-black text-slate-900 leading-tight">{exercise.name}</h2>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-orange-500/15 text-orange-600 border border-orange-500/30">
                  {exercise.targetMuscle}
                </span>
                {exercise.secondaryMuscles && exercise.secondaryMuscles.length > 0 && (
                  <span className="text-[11px] text-slate-500">
                    + {exercise.secondaryMuscles.join(', ')}
                  </span>
                )}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            {onOpenEditExercise && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="button"
                onClick={() => {
                  onClose();
                  onOpenEditExercise(exercise);
                }}
                className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-orange-600 border border-slate-200 transition-colors cursor-pointer"
                title="Edit Exercise"
              >
                <Edit3 className="w-4 h-4" />
              </motion.button>
            )}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-900 transition-colors border border-slate-200 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </motion.button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-5">
          {/* Exercise Image */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-slate-700 uppercase tracking-widest flex items-center gap-1.5">
                <Dumbbell className="w-3.5 h-3.5 text-orange-500" />
                Exercise Image
              </span>
              <span className="text-[11px] text-slate-500 font-semibold">
                Default: {exercise.defaultSets} sets × {exercise.defaultReps} reps
              </span>
            </div>
            <ExerciseVisual
              exerciseId={exercise.id}
              exerciseName={exercise.name}
              targetMuscle={exercise.targetMuscle}
              customImageUrl={exercise.customImageUrl || exercise.imageUrl}
              onSaveCustomImage={(url) => onSaveCustomImage(exercise.id, url)}
              className="h-56 w-full"
            />
          </div>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="flex items-center gap-1.5 text-slate-500 text-xs mb-1">
                <Dumbbell className="w-3.5 h-3.5 text-orange-500" />
                <span>Target Plan</span>
              </div>
              <p className="text-sm font-bold text-slate-900">{exercise.defaultSets} Sets × {exercise.defaultReps}</p>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="flex items-center gap-1.5 text-slate-500 text-xs mb-1">
                <Zap className="w-3.5 h-3.5 text-cyan-500" />
                <span>Equipment</span>
              </div>
              <p className="text-xs font-semibold text-slate-800 line-clamp-1" title={exercise.equipment}>{exercise.equipment}</p>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 col-span-2 sm:col-span-1">
              <div className="flex items-center gap-1.5 text-slate-500 text-xs mb-1">
                <Award className="w-3.5 h-3.5 text-emerald-500" />
                <span>Logged PR</span>
              </div>
              <p className="text-sm font-bold text-emerald-600">
                {highestWeightLogged ? `${highestWeightLogged} ${weightUnit}` : 'No Log Yet'}
              </p>
            </div>
          </div>

          {/* Step-by-Step Instructions */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-700 flex items-center gap-1.5">
              <ArrowRight className="w-3.5 h-3.5 text-orange-500" />
              Step-by-Step Execution
            </h3>
            <div className="space-y-2">
              {exercise.instructions.map((step, idx) => (
                <div key={idx} className="flex items-start gap-3 p-3 rounded-2xl bg-slate-50 border border-slate-200 text-xs leading-relaxed text-slate-800">
                  <span className="w-5 h-5 rounded-full bg-orange-500/15 text-orange-600 font-bold flex items-center justify-center shrink-0 text-[11px] border border-orange-500/30">
                    {idx + 1}
                  </span>
                  <span>{step}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Pro Tips & Form Cues */}
          {exercise.tips && exercise.tips.length > 0 && (
            <div className="p-4 rounded-2xl bg-orange-50 border border-orange-200 space-y-1.5">
              <h4 className="text-xs font-bold text-orange-700 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-orange-500" />
                Pro Form Cues & Safety
              </h4>
              <ul className="space-y-1.5">
                {exercise.tips.map((tip, idx) => (
                  <li key={idx} className="text-xs text-slate-700 flex items-start gap-2">
                    <span className="text-orange-500">•</span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between gap-3">
          {onOpenTimer && (
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.95 }}
              type="button"
              onClick={() => {
                onClose();
                onOpenTimer();
              }}
              className="flex-1 py-2.5 px-4 rounded-2xl bg-slate-200 hover:bg-slate-300 font-semibold text-xs text-slate-800 flex items-center justify-center gap-2 border border-slate-300 transition-all cursor-pointer"
            >
              <Clock className="w-4 h-4 text-orange-500" />
              <span>Rest Timer</span>
            </motion.button>
          )}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.95 }}
            type="button"
            onClick={onClose}
            className="flex-1 py-2.5 px-4 rounded-2xl bg-orange-500 hover:bg-orange-600 font-bold text-xs text-white flex items-center justify-center gap-1.5 shadow-md shadow-orange-500/25 transition-all cursor-pointer"
          >
            <span>Close Guide</span>
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
};
