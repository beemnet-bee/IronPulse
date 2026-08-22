import React from 'react';
import { motion } from 'motion/react';
import { DailyScheduleTemplate, DayOfWeek, ExerciseDefinition } from '../types';
import { Dumbbell, Flame, ChevronRight, Sparkles, Edit3 } from 'lucide-react';

interface WeeklyScheduleViewProps {
  currentDay: DayOfWeek;
  weeklySchedule: Record<string, DailyScheduleTemplate>;
  exerciseLibrary: Record<string, ExerciseDefinition>;
  onSelectDay: (day: DayOfWeek) => void;
  onSelectExercise: (exercise: ExerciseDefinition) => void;
  onEditDaySchedule: (day: DayOfWeek) => void;
}

const DAYS: DayOfWeek[] = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

export const WeeklyScheduleView: React.FC<WeeklyScheduleViewProps> = ({
  currentDay,
  weeklySchedule,
  exerciseLibrary,
  onSelectDay,
  onSelectExercise,
  onEditDaySchedule
}) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-4 sm:space-y-5"
    >
      {/* Header */}
      <div className="bg-white border border-slate-200 backdrop-blur-xl rounded-3xl p-5 sm:p-6 shadow-xs relative overflow-hidden transition-colors">
        <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="flex items-center gap-2 mb-1.5">
          <span className="text-[10px] sm:text-xs font-bold px-3 py-1 rounded-full bg-orange-500/15 text-orange-600 border border-orange-500/30 tracking-[0.15em] uppercase flex items-center gap-1.5 shadow-xs shadow-orange-500/20">
            <span className="w-1.5 h-1.5 rounded-full bg-orange-500 shadow-[0_0_6px_#f97316]" />
            Weekly Master Blueprint
          </span>
        </div>
        <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
          7-Day Routine Matrix
        </h1>
        <p className="text-xs text-slate-600 mt-1 max-w-xl leading-relaxed">
          Morning Hypertrophy (6AM - 7AM) & Evening Calisthenics (8PM - 9PM) across the entire weekly cycle.
        </p>
      </div>

      {/* Days List */}
      <div className="space-y-3.5 sm:space-y-4">
        {DAYS.map((day, dayIndex) => {
          const schedule = weeklySchedule[day] || {
            day,
            morningWorkout: null,
            eveningWorkout: {
              title: 'Evening Routine',
              timeWindow: '8PM - 9PM',
              focus: 'Core',
              exercises: []
            }
          };
          const isToday = currentDay === day;

          return (
            <motion.div
              key={day}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: dayIndex * 0.04 }}
              className={`bg-white border backdrop-blur-xl rounded-3xl p-5 sm:p-6 shadow-xs transition-all ${
                isToday
                  ? 'border-orange-500/60 ring-1 ring-orange-500/30 shadow-md shadow-orange-500/10'
                  : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3.5 border-b border-slate-200">
                <div className="flex items-center gap-3">
                  <div className={`p-2.5 rounded-2xl font-black text-xs ${
                    isToday ? 'bg-orange-500 text-white shadow-md shadow-orange-500/25' : 'bg-slate-100 text-orange-600'
                  }`}>
                    {day.slice(0, 3).toUpperCase()}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="text-base font-extrabold text-slate-900 tracking-tight">{day}</h2>
                      {isToday && (
                        <span className="text-[10px] font-extrabold px-2.5 py-0.5 rounded-full bg-orange-500/20 text-orange-600 border border-orange-500/40">
                          TODAY
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-600 font-medium mt-0.5">
                      {schedule.morningWorkout ? schedule.morningWorkout.title : 'Rest & Recovery Day'}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.95 }}
                    type="button"
                    onClick={() => onEditDaySchedule(day)}
                    className="py-1.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-orange-600 flex items-center gap-1.5 border border-slate-200 transition-all cursor-pointer"
                    title={`Edit ${day} plan`}
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>Edit Day Plan</span>
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.95 }}
                    type="button"
                    onClick={() => onSelectDay(day)}
                    className="py-1.5 px-4 rounded-xl bg-orange-500 hover:bg-orange-600 text-xs font-bold text-white flex items-center gap-1.5 transition-all shadow-md shadow-orange-500/20 cursor-pointer"
                  >
                    <span>View Day</span>
                    <ChevronRight className="w-3.5 h-3.5 stroke-[3]" />
                  </motion.button>
                </div>
              </div>

              {/* Morning Session Details */}
              {schedule.morningWorkout ? (
                <div className="mt-3.5 space-y-2.5">
                  <div className="flex items-center justify-between text-xs text-slate-600">
                    <span className="font-semibold text-orange-600 flex items-center gap-1.5">
                      <Dumbbell className="w-3.5 h-3.5" /> {schedule.morningWorkout.timeWindow || '6:00 AM - 7:00 AM'} ({schedule.morningWorkout.exercises.length} Exercises)
                    </span>
                    <span className="text-[11px] text-slate-500">{schedule.morningWorkout.focus}</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
                    {schedule.morningWorkout.exercises.map((item, idx) => {
                      const def = exerciseLibrary[item.exerciseId] || {
                        id: item.exerciseId,
                        name: item.exerciseId,
                        targetMuscle: 'Full Body',
                        equipment: 'Gym',
                        defaultSets: item.targetSets,
                        defaultReps: item.targetReps,
                        instructions: [],
                        tips: []
                      };

                      return (
                        <motion.div
                          key={`${item.exerciseId}_${idx}`}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.97 }}
                          onClick={() => onSelectExercise(def)}
                          className="p-3 rounded-2xl bg-slate-50 border border-slate-200 hover:border-orange-500/50 hover:bg-slate-100 cursor-pointer transition-all"
                        >
                          <div className="flex items-center justify-between text-[11px] font-semibold text-slate-600">
                            <span className="text-orange-600 font-bold">{def.targetMuscle}</span>
                            <span className="text-slate-700 font-semibold">{item.targetSets} × {item.targetReps}</span>
                          </div>
                          <h4 className="text-xs font-bold text-slate-900 truncate mt-1">{def.name}</h4>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <div className="mt-3.5 py-3 px-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-600 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-cyan-600 shrink-0" />
                  <span>No morning gym session scheduled. Full muscle recovery, hydration, and nutrition day.</span>
                </div>
              )}

              {/* Evening Session Details */}
              <div className="mt-3.5 pt-3.5 border-t border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between text-xs text-slate-700 gap-2">
                <div className="flex items-center gap-2">
                  <Flame className="w-4 h-4 text-orange-500 shrink-0" />
                  <span className="font-bold text-orange-600">{schedule.eveningWorkout.timeWindow || '8:00 PM - 9:00 PM'}:</span>
                  <span className="text-slate-600">
                    {schedule.eveningWorkout.exercises.map(e => {
                      const def = exerciseLibrary[e.exerciseId];
                      return `${def?.name || e.exerciseId} (${e.targetSets}×${e.targetReps})`;
                    }).join(', ') || schedule.eveningWorkout.title}
                  </span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};
