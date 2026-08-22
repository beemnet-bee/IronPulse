import React, { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { ExerciseDefinition, MuscleGroup, DayOfWeek, DailyScheduleTemplate } from '../types';
import { Search, Dumbbell, ChevronRight, Image as ImageIcon, Plus, Edit3 } from 'lucide-react';

interface ExerciseBrowserProps {
  exerciseLibrary: Record<string, ExerciseDefinition>;
  weeklySchedule: Record<string, DailyScheduleTemplate>;
  onSelectExercise: (exercise: ExerciseDefinition) => void;
  onOpenCreateExercise: () => void;
  onOpenEditExercise: (exercise: ExerciseDefinition) => void;
  customData: Record<string, { customImageUrl?: string }>;
}

const MUSCLE_FILTERS: (MuscleGroup | 'All')[] = [
  'All',
  'Chest',
  'Back',
  'Biceps',
  'Triceps',
  'Forearms',
  'Shoulders',
  'Legs',
  'Calves',
  'Core',
  'Neck',
  'Cardio'
];

const DAYS: DayOfWeek[] = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

export const ExerciseBrowser: React.FC<ExerciseBrowserProps> = ({
  exerciseLibrary,
  weeklySchedule,
  onSelectExercise,
  onOpenCreateExercise,
  onOpenEditExercise,
  customData
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMuscle, setSelectedMuscle] = useState<MuscleGroup | 'All'>('All');
  const [selectedDayFilter, setSelectedDayFilter] = useState<DayOfWeek | 'All'>('All');

  const exerciseList = useMemo(() => {
    return (Object.values(exerciseLibrary || {}) as ExerciseDefinition[]).map((ex) => ({
      ...ex,
      customImageUrl: customData[ex.id]?.customImageUrl || ex.customImageUrl
    }));
  }, [exerciseLibrary, customData]);

  // Filter exercises
  const filteredExercises = useMemo(() => {
    return exerciseList.filter((ex) => {
      // Search text
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesName = ex.name.toLowerCase().includes(q);
        const matchesMuscle = ex.targetMuscle.toLowerCase().includes(q);
        const matchesEquipment = ex.equipment.toLowerCase().includes(q);
        if (!matchesName && !matchesMuscle && !matchesEquipment) return false;
      }

      // Muscle group
      if (selectedMuscle !== 'All' && ex.targetMuscle !== selectedMuscle && !ex.secondaryMuscles?.includes(selectedMuscle as MuscleGroup)) {
        return false;
      }

      // Day filter
      if (selectedDayFilter !== 'All') {
        const daySchedule = weeklySchedule[selectedDayFilter];
        if (daySchedule) {
          const inMorning = daySchedule.morningWorkout?.exercises.some(e => e.exerciseId === ex.id);
          const inEvening = daySchedule.eveningWorkout?.exercises.some(e => e.exerciseId === ex.id);
          if (!inMorning && !inEvening) return false;
        }
      }

      return true;
    });
  }, [exerciseList, searchQuery, selectedMuscle, selectedDayFilter, weeklySchedule]);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-4 sm:space-y-5"
    >
      {/* Search and Filters Header */}
      <div className="bg-white border border-slate-200 backdrop-blur-xl rounded-3xl p-5 space-y-4 shadow-xs relative overflow-hidden transition-colors">
        <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1.5 flex-wrap">
              <span className="text-[10px] sm:text-xs font-bold px-3 py-1 rounded-full bg-orange-500/15 text-orange-600 border border-orange-500/30 tracking-[0.15em] uppercase flex items-center gap-1.5 shadow-xs shadow-orange-500/20">
                <span className="w-1.5 h-1.5 rounded-full bg-orange-500 shadow-[0_0_6px_#f97316]" />
                Exercise Vault
              </span>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.95 }}
                type="button"
                onClick={onOpenCreateExercise}
                className="py-1 px-3 rounded-full bg-orange-500 hover:bg-orange-600 text-xs font-bold text-white flex items-center gap-1.5 shadow-md shadow-orange-500/20 transition-all cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5 stroke-[3]" />
                <span>Create New Exercise</span>
              </motion.button>
            </div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
              Form & Technique Directory
            </h1>
            <p className="text-xs text-slate-600 mt-1 max-w-xl leading-relaxed">
              Browse all scheduled routines, form instructions, muscle diagrams, and customize exercises anytime.
            </p>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              placeholder="Search exercise, muscle, machine..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-100 border border-slate-200 rounded-2xl pl-10 pr-4 py-2.5 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-orange-500/60 focus:ring-1 focus:ring-orange-500/30 transition-all shadow-inner"
            />
          </div>
        </div>

        {/* Day Filter Pills */}
        <div className="space-y-1.5">
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Filter By Routine Day</span>
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
            <button
              type="button"
              onClick={() => setSelectedDayFilter('All')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                selectedDayFilter === 'All'
                  ? 'bg-orange-500 text-white shadow-md shadow-orange-500/25'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
              }`}
            >
              All Days
            </button>
            {DAYS.map((day) => (
              <button
                key={day}
                type="button"
                onClick={() => setSelectedDayFilter(day)}
                className={`px-3 py-1.5 rounded-xl text-xs whitespace-nowrap transition-all cursor-pointer ${
                  selectedDayFilter === day
                    ? 'bg-orange-500 text-white shadow-md shadow-orange-500/25 font-bold'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold'
                }`}
              >
                {day.slice(0, 3)}
              </button>
            ))}
          </div>
        </div>

        {/* Muscle Group Filter Chips */}
        <div className="space-y-1.5">
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Target Muscle Group</span>
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
            {MUSCLE_FILTERS.map((muscle) => (
              <button
                key={muscle}
                type="button"
                onClick={() => setSelectedMuscle(muscle)}
                className={`px-3 py-1 rounded-xl text-xs whitespace-nowrap transition-all cursor-pointer ${
                  selectedMuscle === muscle
                    ? 'bg-slate-900 text-white font-bold shadow-md'
                    : 'bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-600 hover:text-slate-900 font-semibold'
                }`}
              >
                {muscle}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between text-xs text-slate-500 px-1">
        <span>Showing <strong className="text-slate-800">{filteredExercises.length}</strong> exercises</span>
        {filteredExercises.length === 0 && (
          <button 
            type="button"
            onClick={() => { setSearchQuery(''); setSelectedMuscle('All'); setSelectedDayFilter('All'); }}
            className="text-orange-600 underline font-semibold hover:text-orange-500 cursor-pointer"
          >
            Clear all filters
          </button>
        )}
      </div>

      {/* Exercise Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-3.5">
        {filteredExercises.map((exercise, idx) => {
          const hasCustomImg = !!exercise.customImageUrl;

          return (
            <motion.div
              key={exercise.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: idx * 0.03 }}
              whileHover={{ scale: 1.015 }}
              id={`exercise-card-${exercise.id}`}
              className="group bg-white hover:bg-slate-50 border border-slate-200 hover:border-orange-500/50 backdrop-blur-xl rounded-3xl p-5 transition-all duration-200 shadow-xs hover:shadow-orange-500/10 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-2.5">
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-orange-500/15 text-orange-600 border border-orange-500/30">
                    {exercise.targetMuscle}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {hasCustomImg && (
                      <span className="flex items-center gap-1 text-[10px] font-semibold text-emerald-600 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                        <ImageIcon className="w-3 h-3" /> Custom Photo
                      </span>
                    )}
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenEditExercise(exercise);
                      }}
                      className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-orange-600 border border-slate-200 transition-colors cursor-pointer"
                      title="Edit Exercise"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </motion.button>
                  </div>
                </div>

                <h3 
                  onClick={() => onSelectExercise(exercise)}
                  className="text-base font-bold text-slate-900 group-hover:text-orange-600 cursor-pointer transition-colors leading-snug"
                >
                  {exercise.name}
                </h3>

                <p 
                  onClick={() => onSelectExercise(exercise)}
                  className="text-xs text-slate-600 mt-1.5 line-clamp-2 leading-relaxed cursor-pointer"
                >
                  {exercise.instructions[0] || 'Click to view execution form and details.'}
                </p>
              </div>

              <div className="mt-4 pt-3.5 border-t border-slate-200 flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-xs text-slate-700 font-semibold">
                  <Dumbbell className="w-3.5 h-3.5 text-orange-500" />
                  <span>{exercise.defaultSets} × {exercise.defaultReps}</span>
                </div>

                <div 
                  onClick={() => onSelectExercise(exercise)}
                  className="flex items-center gap-1 text-xs font-bold text-orange-600 group-hover:translate-x-1 cursor-pointer transition-transform"
                >
                  <span>Details</span>
                  <ChevronRight className="w-4 h-4" />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};
