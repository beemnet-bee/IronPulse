import React from 'react';
import { motion } from 'motion/react';
import { DailyLog, DailyScheduleTemplate, DayOfWeek, ExerciseDefinition, MealItemTemplate } from '../types';
import { 
  Dumbbell, 
  Flame, 
  Utensils, 
  Droplets, 
  Check, 
  Play, 
  Timer, 
  Info, 
  Clock, 
  Sparkles,
  Edit3
} from 'lucide-react';

interface TodayDashboardProps {
  currentDate: string;
  selectedDay: DayOfWeek;
  schedule: DailyScheduleTemplate;
  dailyLog: DailyLog;
  mealsSchedule: MealItemTemplate[];
  waterSchedule: MealItemTemplate[];
  exerciseLibrary: Record<string, ExerciseDefinition>;
  onUpdateDailyLog: (log: DailyLog) => void;
  onStartActiveSession: (type: 'morning' | 'evening') => void;
  onSelectExerciseDetail: (exercise: ExerciseDefinition) => void;
  onOpenRestTimer: (initialSecs?: number) => void;
  onOpenEditSchedule: (day: DayOfWeek) => void;
  onOpenEditNutrition: (tab?: 'meals' | 'water') => void;
}

export const TodayDashboard: React.FC<TodayDashboardProps> = ({
  currentDate,
  selectedDay,
  schedule,
  dailyLog,
  mealsSchedule,
  waterSchedule,
  exerciseLibrary,
  onUpdateDailyLog,
  onStartActiveSession,
  onSelectExerciseDetail,
  onOpenRestTimer,
  onOpenEditSchedule,
  onOpenEditNutrition,
}) => {
  const safeMeals = mealsSchedule || [];
  const safeWater = waterSchedule || [];
  const safeMorningEx = schedule?.morningWorkout?.exercises || [];
  const safeEveningEx = schedule?.eveningWorkout?.exercises || [];
  const safeExercisesLog = dailyLog?.exercises || {};
  const safeMealsLog = dailyLog?.meals || {};
  const safeWaterLogs = dailyLog?.waterLogs || {};

  // Compute overall day completion percentage
  const totalCheckItems = 
    safeMorningEx.length +
    safeEveningEx.length +
    safeMeals.length +
    safeWater.length;

  let completedItemsCount = 0;

  // Count morning exercises completed
  if (schedule?.morningWorkout) {
    safeMorningEx.forEach((item) => {
      const log = safeExercisesLog[item.exerciseId];
      if (log?.completed || (log?.sets && log.sets.every(s => s.completed) && log.sets.length > 0)) {
        completedItemsCount++;
      }
    });
  }

  // Count evening exercises completed
  safeEveningEx.forEach((item) => {
    const log = safeExercisesLog[item.exerciseId];
    if (log?.completed || (log?.sets && log.sets.every(s => s.completed) && log.sets.length > 0)) {
      completedItemsCount++;
    }
  });

  // Count meals completed
  safeMeals.forEach((m) => {
    if (safeMealsLog[m.id]) completedItemsCount++;
  });

  // Count water logged
  safeWater.forEach((w) => {
    if (safeWaterLogs[w.id]) completedItemsCount++;
  });

  const completionPercent = totalCheckItems > 0 ? Math.round((completedItemsCount / totalCheckItems) * 100) : 0;
  const totalWaterGoalMl = safeWater.reduce((acc, w) => acc + (w.amountMl || 250), 0);

  const toggleMeal = (mealId: string) => {
    const isDone = !!safeMealsLog[mealId];
    onUpdateDailyLog({
      ...dailyLog,
      meals: {
        ...dailyLog.meals,
        [mealId]: !isDone
      }
    });
  };

  const toggleWater = (waterId: string, amountMl: number = 250) => {
    const isDrank = !!safeWaterLogs[waterId];
    const newStatus = !isDrank;
    const currentTotal = dailyLog.totalWaterDrankMl || 0;
    const delta = newStatus ? amountMl : -amountMl;
    const updatedTotal = Math.max(0, currentTotal + delta);

    onUpdateDailyLog({
      ...dailyLog,
      waterLogs: {
        ...dailyLog.waterLogs,
        [waterId]: newStatus
      },
      totalWaterDrankMl: updatedTotal
    });
  };

  const toggleQuickExercise = (exerciseId: string, targetSets: number, targetReps: string) => {
    const currentEx = safeExercisesLog[exerciseId];
    const isCurrentlyDone = currentEx?.completed || (currentEx?.sets && currentEx.sets.every(s => s.completed) && currentEx.sets.length > 0);

    const defaultSetsArray = Array.from({ length: targetSets }, (_, i) => ({
      setNumber: i + 1,
      targetReps: targetReps,
      actualReps: parseInt(targetReps) || 12,
      completed: !isCurrentlyDone
    }));

    const updatedLog = {
      exerciseId,
      completed: !isCurrentlyDone,
      sets: defaultSetsArray
    };

    onUpdateDailyLog({
      ...dailyLog,
      exercises: {
        ...dailyLog.exercises,
        [exerciseId]: updatedLog
      }
    });
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-4 sm:space-y-5"
    >
      {/* Daily Motivation & Overall Progress Card */}
      <motion.div 
        whileHover={{ scale: 1.005 }}
        className="bg-white border border-slate-200 backdrop-blur-xl rounded-3xl p-5 sm:p-6 shadow-xs relative overflow-hidden transition-colors"
      >
        {/* Glow */}
        <div className="absolute top-0 right-0 w-72 h-72 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1.5 flex-wrap">
              <span className="text-[10px] sm:text-xs font-bold px-3 py-1 rounded-full bg-orange-500/15 text-orange-600 border border-orange-500/30 tracking-[0.15em] uppercase flex items-center gap-1.5 shadow-xs shadow-orange-500/20">
                <span className="w-1.5 h-1.5 rounded-full bg-orange-500 shadow-[0_0_6px_#f97316]" />
                {selectedDay} Routine
              </span>
              <span className="text-xs text-slate-500 font-semibold">{currentDate}</span>

              {/* Quick Edit Today Button */}
              <button
                type="button"
                onClick={() => onOpenEditSchedule(selectedDay)}
                className="text-[11px] font-bold text-orange-600 hover:text-orange-700 px-2 py-0.5 rounded-lg bg-orange-500/10 hover:bg-orange-500/20 border border-orange-500/25 transition-all flex items-center gap-1 cursor-pointer"
                title="Edit Today's Schedule"
              >
                <Edit3 className="w-3 h-3" />
                <span>Edit Today's Plan</span>
              </button>
            </div>

            <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
              {schedule.morningWorkout ? schedule.morningWorkout.title : 'Rest & Recovery Day'}
            </h1>
            <p className="text-xs text-slate-600 mt-1 max-w-xl leading-relaxed font-normal">
              {schedule.morningWorkout 
                ? `Focus: ${schedule.morningWorkout.focus} + Evening Calisthenics at 8PM.`
                : 'Rest muscles, hydrate, hit daily meals and complete 8PM core workout.'}
            </p>
          </div>

          {/* Circular / Pill progress */}
          <div className="flex items-center gap-3 bg-slate-50 border border-slate-200 p-3 sm:p-3.5 rounded-2xl shrink-0">
            <div className="relative flex items-center justify-center w-12 h-12">
              <svg className="w-12 h-12 -rotate-90">
                <circle cx="24" cy="24" r="20" className="stroke-slate-200" strokeWidth="4" fill="transparent" />
                <circle
                  cx="24"
                  cy="24"
                  r="20"
                  stroke="#f97316"
                  strokeWidth="4"
                  strokeDasharray={125.6}
                  strokeDashoffset={125.6 - (125.6 * completionPercent) / 100}
                  strokeLinecap="round"
                  fill="transparent"
                  className="transition-all duration-500"
                />
              </svg>
              <span className="absolute text-[11px] font-black text-orange-600">{completionPercent}%</span>
            </div>
            <div>
              <div className="text-xs font-bold text-slate-900 tracking-tight">Daily Progress</div>
              <div className="text-[11px] text-slate-600 font-medium">
                {completedItemsCount}/{totalCheckItems} Goals Met
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Morning Workout Card */}
      {schedule.morningWorkout ? (
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.05 }}
          className="bg-white border border-slate-200 backdrop-blur-xl rounded-3xl p-5 sm:p-6 shadow-xs space-y-4 transition-colors"
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3.5 border-b border-slate-200">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-orange-500/15 border border-orange-500/30 text-orange-500 shadow-xs shadow-orange-500/20">
                <Dumbbell className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-orange-600 flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {schedule.morningWorkout.timeWindow || '6:00 AM - 7:00 AM'}
                  </span>
                  <span className="text-[11px] text-slate-500 font-semibold">• Morning Gym</span>
                </div>
                <h2 className="text-lg font-extrabold text-slate-900 tracking-tight">{schedule.morningWorkout.title}</h2>
              </div>
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.95 }}
                type="button"
                onClick={() => onOpenEditSchedule(selectedDay)}
                className="py-2 px-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-700 flex items-center gap-1.5 border border-slate-200 transition-all cursor-pointer"
                title="Customize Exercises & Target Sets/Reps"
              >
                <Edit3 className="w-3.5 h-3.5 text-orange-500" />
                <span className="hidden sm:inline">Edit Routine</span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.95 }}
                type="button"
                onClick={() => onOpenRestTimer()}
                className="py-2 px-3.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-700 flex items-center gap-1.5 border border-slate-200 transition-all cursor-pointer"
              >
                <Timer className="w-3.5 h-3.5 text-orange-500" />
                <span>Rest Timer</span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.95 }}
                type="button"
                onClick={() => onStartActiveSession('morning')}
                className="flex-1 sm:flex-none py-2 px-4.5 rounded-2xl bg-orange-500 hover:bg-orange-600 font-bold text-xs text-white flex items-center justify-center gap-1.5 shadow-md shadow-orange-500/25 transition-all cursor-pointer"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>Start Live Session</span>
              </motion.button>
            </div>
          </div>

          {/* Exercise Checklist Table */}
          <div className="space-y-2.5">
            {schedule.morningWorkout.exercises.map((item, idx) => {
              const def = exerciseLibrary[item.exerciseId] || {
                id: item.exerciseId,
                name: item.exerciseId,
                targetMuscle: 'Full Body',
                equipment: 'Gym',
                defaultSets: item.targetSets,
                defaultReps: item.targetReps,
                instructions: ['Perform exercise with strict form.'],
                tips: ['Maintain controlled tempo.']
              };
              const log = dailyLog.exercises[item.exerciseId];
              const isCompleted = log?.completed || (log?.sets && log.sets.every(s => s.completed) && log.sets.length > 0);

              return (
                <motion.div
                  key={`${item.exerciseId}_${idx}`}
                  whileHover={{ scale: 1.008 }}
                  className={`p-3.5 sm:p-4 rounded-2xl border transition-all flex items-center justify-between gap-3 ${
                    isCompleted
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-900 shadow-xs shadow-emerald-500/10'
                      : 'bg-slate-50 border-slate-200 text-slate-800 hover:border-slate-300 hover:bg-slate-100/80'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-6 h-6 rounded-xl bg-slate-200 text-slate-700 text-xs font-bold flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-200 text-slate-700 border border-slate-300">
                          {def.targetMuscle}
                        </span>
                        <span className="text-xs font-bold text-orange-600">
                          {item.targetSets} × {item.targetReps}
                        </span>
                      </div>
                      <h3 
                        onClick={() => onSelectExerciseDetail(def)}
                        className="text-sm font-bold text-slate-900 hover:text-orange-600 cursor-pointer transition-colors truncate mt-0.5"
                      >
                        {def.name}
                      </h3>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      type="button"
                      onClick={() => onSelectExerciseDetail(def)}
                      className="p-2 rounded-xl bg-slate-200/80 hover:bg-slate-300 text-slate-700 transition-colors border border-slate-300 cursor-pointer"
                      title="View Exercise Details"
                    >
                      <Info className="w-4 h-4" />
                    </motion.button>

                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.9 }}
                      type="button"
                      onClick={() => toggleQuickExercise(item.exerciseId, item.targetSets, item.targetReps)}
                      className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all shadow-xs cursor-pointer ${
                        isCompleted
                          ? 'bg-emerald-500 text-white shadow-emerald-500/25'
                          : 'bg-white hover:bg-slate-200 border border-slate-300 text-slate-600 hover:text-slate-900'
                      }`}
                      title={isCompleted ? 'Completed' : 'Mark done'}
                    >
                      <Check className="w-5 h-5 stroke-[3]" />
                    </motion.button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      ) : (
        /* Rest Day Banner */
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white border border-slate-200 backdrop-blur-xl rounded-3xl p-6 shadow-xs flex items-center justify-between"
        >
          <div className="flex items-center gap-4">
            <div className="p-3.5 rounded-2xl bg-cyan-500/15 border border-cyan-500/30 text-cyan-600 shadow-xs shadow-cyan-500/20">
              <Sparkles className="w-7 h-7" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">{selectedDay} Rest & Muscle Recovery</h2>
              <p className="text-xs text-slate-600 mt-0.5">
                Full rest for hypertrophy recovery. Focus on nutritious meals, hydration, and light evening core!
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onOpenEditSchedule(selectedDay)}
            className="py-2 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-800 flex items-center gap-1.5 cursor-pointer"
          >
            <Edit3 className="w-3.5 h-3.5 text-cyan-600" />
            <span>Customize Day</span>
          </button>
        </motion.div>
      )}

      {/* Evening Calisthenics & Core Card (Mon-Sun 8PM - 9PM) */}
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.1 }}
        className="bg-white border border-slate-200 backdrop-blur-xl rounded-3xl p-5 sm:p-6 shadow-xs space-y-4 transition-colors"
      >
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3.5 border-b border-slate-200">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-orange-500/15 border border-orange-500/30 text-orange-500 shadow-xs shadow-orange-500/20">
              <Flame className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-orange-600 flex items-center gap-1">
                  <Clock className="w-3 h-3" /> {schedule.eveningWorkout.timeWindow || '8:00 PM - 9:00 PM'}
                </span>
                <span className="text-[11px] text-slate-500 font-semibold">• Evening Calisthenics</span>
              </div>
              <h2 className="text-lg font-extrabold text-slate-900 tracking-tight">{schedule.eveningWorkout.title}</h2>
            </div>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.95 }}
              type="button"
              onClick={() => onOpenEditSchedule(selectedDay)}
              className="py-2 px-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-700 flex items-center gap-1.5 border border-slate-200 transition-all cursor-pointer"
            >
              <Edit3 className="w-3.5 h-3.5 text-orange-500" />
              <span>Edit Routine</span>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.95 }}
              type="button"
              onClick={() => onStartActiveSession('evening')}
              className="flex-1 sm:flex-none py-2 px-4.5 rounded-2xl bg-orange-500 hover:bg-orange-600 font-bold text-xs text-white flex items-center justify-center gap-1.5 shadow-md shadow-orange-500/25 transition-all cursor-pointer"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Start Evening Routine</span>
            </motion.button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {schedule.eveningWorkout.exercises.map((item, idx) => {
            const def = exerciseLibrary[item.exerciseId] || {
              id: item.exerciseId,
              name: item.exerciseId,
              targetMuscle: 'Core',
              equipment: 'Bodyweight',
              defaultSets: item.targetSets,
              defaultReps: item.targetReps,
              instructions: ['Maintain strict form throughout the set.'],
              tips: ['Control cadence.']
            };
            const log = dailyLog.exercises[item.exerciseId];
            const isCompleted = log?.completed || (log?.sets && log.sets.every(s => s.completed) && log.sets.length > 0);

            return (
              <motion.div
                key={`${item.exerciseId}_${idx}`}
                whileHover={{ scale: 1.01 }}
                className={`p-3.5 rounded-2xl border transition-all flex items-center justify-between ${
                  isCompleted
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-900 shadow-xs shadow-emerald-500/10'
                    : 'bg-slate-50 border-slate-200 text-slate-800'
                }`}
              >
                <div>
                  <span className="text-[11px] font-bold text-orange-600">
                    {item.targetSets} Sets × {item.targetReps}
                  </span>
                  <h3
                    onClick={() => onSelectExerciseDetail(def)}
                    className="text-sm font-bold text-slate-900 hover:text-orange-600 cursor-pointer transition-colors mt-0.5"
                  >
                    {def.name}
                  </h3>
                </div>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.9 }}
                  type="button"
                  onClick={() => toggleQuickExercise(item.exerciseId, item.targetSets, item.targetReps)}
                  className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all shadow-xs cursor-pointer ${
                    isCompleted
                      ? 'bg-emerald-500 text-white shadow-emerald-500/25'
                      : 'bg-white hover:bg-slate-200 border border-slate-300 text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Check className="w-5 h-5 stroke-[3]" />
                </motion.button>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Daily Meals & Hydration Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Meals Schedule */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.15 }}
          className="bg-white border border-slate-200 backdrop-blur-xl rounded-3xl p-5 shadow-xs space-y-4 transition-colors"
        >
          <div className="flex items-center justify-between pb-3.5 border-b border-slate-200">
            <div className="flex items-center gap-2.5">
              <div className="p-2.5 rounded-2xl bg-orange-500/15 text-orange-500 border border-orange-500/30 shadow-xs shadow-orange-500/20">
                <Utensils className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base font-bold text-slate-900 tracking-tight">Daily Meals Schedule</h2>
                <p className="text-xs text-slate-600">Strict nutrition plan & portions.</p>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.95 }}
              type="button"
              onClick={() => onOpenEditNutrition('meals')}
              className="py-1.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-orange-600 border border-slate-200 transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>Edit Meals</span>
            </motion.button>
          </div>

          <div className="space-y-2.5">
            {safeMeals.map((meal) => {
              const isDone = !!safeMealsLog[meal.id];

              return (
                <motion.div
                  key={meal.id}
                  whileHover={{ scale: 1.01 }}
                  onClick={() => toggleMeal(meal.id)}
                  className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                    isDone
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-900 shadow-xs shadow-emerald-500/10'
                      : 'bg-slate-50 border-slate-200 text-slate-800 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-xl text-xs font-bold ${
                      isDone ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-200 text-orange-600'
                    }`}>
                      {meal.timeWindow}
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">{meal.name}</h3>
                      <p className="text-xs text-slate-600">{meal.portion}</p>
                    </div>
                  </div>

                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center transition-all ${
                    isDone
                      ? 'bg-emerald-500 text-white shadow-xs shadow-emerald-500/25'
                      : 'bg-white border border-slate-300 text-slate-400'
                  }`}>
                    <Check className="w-4 h-4 stroke-[3]" />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Water Schedule */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
          className="bg-white border border-slate-200 backdrop-blur-xl rounded-3xl p-5 shadow-xs space-y-4 transition-colors"
        >
          <div className="flex items-center justify-between pb-3.5 border-b border-slate-200">
            <div className="flex items-center gap-2.5">
              <div className="p-2.5 rounded-2xl bg-cyan-500/15 text-cyan-500 border border-cyan-500/30 shadow-xs shadow-cyan-500/20">
                <Droplets className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base font-bold text-slate-900 tracking-tight">Water & Hydration Schedule</h2>
                <p className="text-xs text-slate-600">
                  Total Goal: {(totalWaterGoalMl / 1000).toFixed(2)}L • Logged: {((dailyLog?.totalWaterDrankMl || 0) / 1000).toFixed(2)}L
                </p>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.95 }}
              type="button"
              onClick={() => onOpenEditNutrition('water')}
              className="py-1.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-cyan-600 border border-slate-200 transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>Edit Water</span>
            </motion.button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {safeWater.map((water) => {
              const isDrank = !!safeWaterLogs[water.id];

              return (
                <motion.div
                  key={water.id}
                  whileHover={{ scale: 1.02 }}
                  onClick={() => toggleWater(water.id, water.amountMl)}
                  className={`p-3 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                    isDrank
                      ? 'bg-cyan-50 border-cyan-300 text-cyan-950 shadow-xs shadow-cyan-500/15'
                      : 'bg-slate-50 border-slate-200 text-slate-800 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] font-bold text-cyan-600">{water.timeWindow}</span>
                    <div className={`w-6 h-6 rounded-lg flex items-center justify-center ${
                      isDrank ? 'bg-cyan-500 text-white' : 'bg-white border border-slate-300 text-slate-400'
                    }`}>
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    </div>
                  </div>
                  <div className="text-xs font-bold text-slate-900">{water.portion}</div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};
