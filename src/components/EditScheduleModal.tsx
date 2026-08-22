import React, { useState } from 'react';
import { motion } from 'motion/react';
import { DailyScheduleTemplate, DayOfWeek, ExerciseDefinition, WorkoutSessionTemplate } from '../types';
import { 
  X, 
  Dumbbell, 
  Flame, 
  Plus, 
  Trash2, 
  ArrowUp, 
  ArrowDown, 
  Check, 
  RotateCcw, 
  Sparkles,
  Edit3,
  Moon
} from 'lucide-react';

interface EditScheduleModalProps {
  isOpen: boolean;
  onClose: () => void;
  day: DayOfWeek;
  schedule: DailyScheduleTemplate;
  exerciseLibrary: Record<string, ExerciseDefinition>;
  onSaveDaySchedule: (day: DayOfWeek, updated: DailyScheduleTemplate) => void;
  onResetDaySchedule: (day: DayOfWeek) => void;
  onOpenCreateExercise?: () => void;
}

export const EditScheduleModal: React.FC<EditScheduleModalProps> = ({
  isOpen,
  onClose,
  day,
  schedule,
  exerciseLibrary,
  onSaveDaySchedule,
  onResetDaySchedule,
  onOpenCreateExercise
}) => {
  const [activeSession, setActiveSession] = useState<'morning' | 'evening'>('morning');
  const [isRestDay, setIsRestDay] = useState<boolean>(!schedule.morningWorkout);

  // Editable morning session state
  const [morningTitle, setMorningTitle] = useState(schedule.morningWorkout?.title || 'Hypertrophy Session');
  const [morningTime, setMorningTime] = useState(schedule.morningWorkout?.timeWindow || '6AM - 7AM');
  const [morningFocus, setMorningFocus] = useState(schedule.morningWorkout?.focus || 'Muscle hypertrophy');
  const [morningExercises, setMorningExercises] = useState(
    schedule.morningWorkout ? [...schedule.morningWorkout.exercises] : []
  );

  // Editable evening session state
  const [eveningTitle, setEveningTitle] = useState(schedule.eveningWorkout.title);
  const [eveningTime, setEveningTime] = useState(schedule.eveningWorkout.timeWindow);
  const [eveningFocus, setEveningFocus] = useState(schedule.eveningWorkout.focus);
  const [eveningExercises, setEveningExercises] = useState([...schedule.eveningWorkout.exercises]);

  // Add exercise picker state
  const [selectedNewExerciseId, setSelectedNewExerciseId] = useState('');
  const [newSets, setNewSets] = useState(2);
  const [newReps, setNewReps] = useState('10');

  if (!isOpen) return null;

  const currentExercises = activeSession === 'morning' ? morningExercises : eveningExercises;
  const setCurrentExercises = activeSession === 'morning' ? setMorningExercises : setEveningExercises;

  const handleAddExerciseToSession = () => {
    if (!selectedNewExerciseId) return;
    const item = {
      exerciseId: selectedNewExerciseId,
      targetSets: newSets,
      targetReps: newReps || '10'
    };
    setCurrentExercises([...currentExercises, item]);
    setSelectedNewExerciseId('');
  };

  const handleRemoveExercise = (index: number) => {
    const copy = [...currentExercises];
    copy.splice(index, 1);
    setCurrentExercises(copy);
  };

  const handleMoveExercise = (index: number, direction: 'up' | 'down') => {
    if (direction === 'up' && index === 0) return;
    if (direction === 'down' && index === currentExercises.length - 1) return;
    const targetIdx = direction === 'up' ? index - 1 : index + 1;
    const copy = [...currentExercises];
    const temp = copy[index];
    copy[index] = copy[targetIdx];
    copy[targetIdx] = temp;
    setCurrentExercises(copy);
  };

  const handleUpdateItemSetsReps = (index: number, sets: number, reps: string) => {
    const copy = [...currentExercises];
    copy[index] = {
      ...copy[index],
      targetSets: sets,
      targetReps: reps
    };
    setCurrentExercises(copy);
  };

  const handleSave = () => {
    const updatedMorning: WorkoutSessionTemplate | null = isRestDay
      ? null
      : {
          title: morningTitle.trim() || 'Morning Session',
          timeWindow: morningTime.trim() || '6AM - 7AM',
          focus: morningFocus.trim() || 'Hypertrophy Focus',
          exercises: morningExercises
        };

    const updatedEvening: WorkoutSessionTemplate = {
      title: eveningTitle.trim() || 'Evening Calisthenics',
      timeWindow: eveningTime.trim() || '8PM - 9PM',
      focus: eveningFocus.trim() || 'Core & Bodyweight',
      exercises: eveningExercises
    };

    onSaveDaySchedule(day, {
      day,
      morningWorkout: updatedMorning,
      eveningWorkout: updatedEvening
    });
    onClose();
  };

  const allAvailableExercises = (Object.values(exerciseLibrary || {}) as ExerciseDefinition[]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 10 }}
        transition={{ duration: 0.2 }}
        className="w-full max-w-2xl max-h-[92vh] bg-white border border-slate-200 rounded-3xl shadow-2xl flex flex-col overflow-hidden text-slate-900 backdrop-blur-2xl transition-colors"
      >
        {/* Modal Header */}
        <div className="p-4 sm:p-5 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-orange-500/15 border border-orange-500/30 text-orange-500 shadow-xs shadow-orange-500/20">
              <Edit3 className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-orange-500/15 text-orange-600 uppercase tracking-widest">
                  Customizer
                </span>
                <h2 className="text-base sm:text-lg font-black text-slate-900">Edit {day} Routine</h2>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">Customize workouts, exercises, target sets, and reps.</p>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                if (confirm(`Reset ${day} schedule back to original template?`)) {
                  onResetDaySchedule(day);
                  onClose();
                }
              }}
              className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-amber-600 border border-slate-200 transition-colors cursor-pointer"
              title="Reset day to defaults"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-900 border border-slate-200 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Session Switcher Tabs */}
        <div className="px-4 sm:px-6 pt-4 pb-2 border-b border-slate-200 flex items-center gap-2 bg-slate-50">
          <button
            type="button"
            onClick={() => setActiveSession('morning')}
            className={`flex-1 py-2 px-3 rounded-2xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
              activeSession === 'morning'
                ? 'bg-orange-500 text-white shadow-md shadow-orange-500/25'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
            }`}
          >
            <Dumbbell className="w-4 h-4" />
            <span>Morning Gym (6AM - 7AM)</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveSession('evening')}
            className={`flex-1 py-2 px-3 rounded-2xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
              activeSession === 'evening'
                ? 'bg-orange-500 text-white shadow-md shadow-orange-500/25'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
            }`}
          >
            <Flame className="w-4 h-4" />
            <span>Evening Routine (8PM - 9PM)</span>
          </button>
        </div>

        {/* Content Area */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-5 flex-1">
          {activeSession === 'morning' ? (
            <div className="space-y-4">
              {/* Rest Day Toggle */}
              <div className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                <div className="flex items-center gap-2.5">
                  <Moon className="w-4 h-4 text-cyan-600" />
                  <div>
                    <div className="text-xs font-bold text-slate-900">Rest & Recovery Day</div>
                    <div className="text-[11px] text-slate-500">Mark morning as full muscle rest</div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setIsRestDay(!isRestDay)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    isRestDay
                      ? 'bg-cyan-500 text-white shadow-md shadow-cyan-500/25'
                      : 'bg-slate-200 text-slate-600'
                  }`}
                >
                  {isRestDay ? 'Rest Active' : 'Gym Active'}
                </button>
              </div>

              {!isRestDay && (
                <>
                  {/* Session Title & Focus */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="sm:col-span-2">
                      <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">
                        Session Title
                      </label>
                      <input
                        type="text"
                        value={morningTitle}
                        onChange={(e) => setMorningTitle(e.target.value)}
                        placeholder="e.g. Chest + Triceps Day"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-orange-500"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">
                        Time Slot
                      </label>
                      <input
                        type="text"
                        value={morningTime}
                        onChange={(e) => setMorningTime(e.target.value)}
                        placeholder="6AM - 7AM"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-orange-500"
                      />
                    </div>

                    <div className="sm:col-span-3">
                      <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">
                        Session Focus / Muscle Groups
                      </label>
                      <input
                        type="text"
                        value={morningFocus}
                        onChange={(e) => setMorningFocus(e.target.value)}
                        placeholder="e.g. Upper Chest, Triceps & Forearms"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-orange-500"
                      />
                    </div>
                  </div>
                </>
              )}
            </div>
          ) : (
            /* Evening Session Metadata */
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="sm:col-span-2">
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">
                  Evening Routine Title
                </label>
                <input
                  type="text"
                  value={eveningTitle}
                  onChange={(e) => setEveningTitle(e.target.value)}
                  placeholder="e.g. Evening Calisthenics Routine"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-orange-500"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">
                  Time Slot
                </label>
                <input
                  type="text"
                  value={eveningTime}
                  onChange={(e) => setEveningTime(e.target.value)}
                  placeholder="8PM - 9PM"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-orange-500"
                />
              </div>

              <div className="sm:col-span-3">
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">
                  Focus Description
                </label>
                <input
                  type="text"
                  value={eveningFocus}
                  onChange={(e) => setEveningFocus(e.target.value)}
                  placeholder="e.g. Push-ups, Hanging Legs, Sit-ups"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-orange-500"
                />
              </div>
            </div>
          )}

          {/* Exercise List Editor */}
          {(!isRestDay || activeSession === 'evening') && (
            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold uppercase tracking-widest text-slate-700 flex items-center gap-1.5">
                  <Dumbbell className="w-3.5 h-3.5 text-orange-500" />
                  Scheduled Exercises ({currentExercises.length})
                </h3>
              </div>

              <div className="space-y-2">
                {currentExercises.map((item, idx) => {
                  const def = exerciseLibrary[item.exerciseId];
                  const name = def?.name || item.exerciseId;
                  const muscle = def?.targetMuscle || 'Muscle';

                  return (
                    <div
                      key={`${item.exerciseId}_${idx}`}
                      className="p-3 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3"
                    >
                      {/* Drag / Reorder Controls & Index */}
                      <div className="flex items-center gap-2">
                        <div className="flex flex-col gap-0.5">
                          <button
                            type="button"
                            disabled={idx === 0}
                            onClick={() => handleMoveExercise(idx, 'up')}
                            className="p-0.5 text-slate-400 hover:text-orange-500 disabled:opacity-20 cursor-pointer"
                          >
                            <ArrowUp className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            disabled={idx === currentExercises.length - 1}
                            onClick={() => handleMoveExercise(idx, 'down')}
                            className="p-0.5 text-slate-400 hover:text-orange-500 disabled:opacity-20 cursor-pointer"
                          >
                            <ArrowDown className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <span className="w-5 h-5 rounded-lg bg-slate-200 text-slate-600 text-[10px] font-bold flex items-center justify-center shrink-0">
                          {idx + 1}
                        </span>

                        <div>
                          <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-200 text-orange-600">
                            {muscle}
                          </span>
                          <h4 className="text-xs font-bold text-slate-900 leading-tight mt-0.5 truncate max-w-[180px] sm:max-w-xs">
                            {name}
                          </h4>
                        </div>
                      </div>

                      {/* Sets and Reps Editors */}
                      <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1 bg-slate-200/80 border border-slate-300 rounded-xl px-2 py-1">
                          <input
                            type="number"
                            min="1"
                            max="20"
                            value={item.targetSets}
                            onChange={(e) => handleUpdateItemSetsReps(idx, parseInt(e.target.value, 10) || 1, item.targetReps)}
                            className="w-8 bg-transparent text-center text-xs font-bold text-orange-600 focus:outline-none"
                          />
                          <span className="text-[10px] text-slate-500 font-semibold">sets ×</span>
                          <input
                            type="text"
                            value={item.targetReps}
                            onChange={(e) => handleUpdateItemSetsReps(idx, item.targetSets, e.target.value)}
                            className="w-10 bg-transparent text-center text-xs font-bold text-slate-900 focus:outline-none"
                          />
                          <span className="text-[10px] text-slate-500 font-semibold">reps</span>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleRemoveExercise(idx)}
                          className="p-1.5 rounded-xl hover:bg-slate-200 text-slate-400 hover:text-red-500 transition-colors cursor-pointer"
                          title="Remove from routine"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}

                {currentExercises.length === 0 && (
                  <div className="py-6 text-center text-slate-500 text-xs border border-dashed border-slate-200 rounded-2xl">
                    No exercises added yet. Use the selector below to add routines.
                  </div>
                )}
              </div>

              {/* Add Exercise Selector */}
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3 mt-3">
                <div className="text-[11px] font-bold text-slate-700 uppercase tracking-wider flex items-center justify-between">
                  <span>Add Exercise to Routine</span>
                  {onOpenCreateExercise && (
                    <button
                      type="button"
                      onClick={onOpenCreateExercise}
                      className="text-[10px] text-orange-600 hover:underline font-bold flex items-center gap-1 cursor-pointer"
                    >
                      <Sparkles className="w-3 h-3" />
                      <span>+ Create Brand New Exercise</span>
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
                  <div className="sm:col-span-2">
                    <select
                      value={selectedNewExerciseId}
                      onChange={(e) => {
                        setSelectedNewExerciseId(e.target.value);
                        if (e.target.value && exerciseLibrary[e.target.value]) {
                          setNewSets(exerciseLibrary[e.target.value].defaultSets || 2);
                          setNewReps(exerciseLibrary[e.target.value].defaultReps || '10');
                        }
                      }}
                      className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs font-semibold text-slate-900 focus:outline-none focus:border-orange-500 cursor-pointer"
                    >
                      <option value="">-- Choose Exercise from Vault --</option>
                      {allAvailableExercises.map((ex) => (
                        <option key={ex.id} value={ex.id}>
                          {ex.name} ({ex.targetMuscle})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex items-center gap-1 bg-white border border-slate-300 rounded-xl px-2 py-1">
                    <input
                      type="number"
                      min="1"
                      max="20"
                      value={newSets}
                      onChange={(e) => setNewSets(parseInt(e.target.value, 10) || 1)}
                      className="w-8 bg-transparent text-center text-xs font-bold text-orange-600 focus:outline-none"
                    />
                    <span className="text-[10px] text-slate-400">sets ×</span>
                    <input
                      type="text"
                      value={newReps}
                      onChange={(e) => setNewReps(e.target.value)}
                      className="w-10 bg-transparent text-center text-xs font-bold text-slate-900 focus:outline-none"
                    />
                    <span className="text-[10px] text-slate-400">reps</span>
                  </div>

                  <button
                    type="button"
                    disabled={!selectedNewExerciseId}
                    onClick={handleAddExerciseToSession}
                    className="py-2 px-3 rounded-xl bg-orange-500 hover:bg-orange-600 disabled:opacity-40 font-bold text-xs text-white flex items-center justify-center gap-1.5 transition-all shadow-md active:scale-95 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5 stroke-[3]" />
                    <span>Add to Routine</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onClose}
            className="py-2.5 px-4 rounded-2xl bg-slate-100 hover:bg-slate-200 font-semibold text-xs text-slate-700 transition-colors cursor-pointer"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={handleSave}
            className="py-2.5 px-6 rounded-2xl bg-orange-500 hover:bg-orange-600 font-bold text-xs text-white flex items-center gap-1.5 shadow-md shadow-orange-500/25 active:scale-95 transition-all cursor-pointer"
          >
            <Check className="w-4 h-4 stroke-[3]" />
            <span>Save {day} Plan</span>
          </button>
        </div>
      </motion.div>
    </div>
  );
};
