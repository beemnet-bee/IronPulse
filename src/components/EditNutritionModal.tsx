import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MealItemTemplate } from '../types';
import { 
  X, 
  Utensils, 
  Droplets, 
  Plus, 
  Trash2, 
  Check, 
  RotateCcw
} from 'lucide-react';

interface EditNutritionModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: 'meals' | 'water';
  meals?: MealItemTemplate[];
  waterSlots?: MealItemTemplate[];
  currentMeals?: MealItemTemplate[];
  currentWater?: MealItemTemplate[];
  onSaveNutrition?: (meals: MealItemTemplate[], water: MealItemTemplate[]) => void;
  onSaveMeals?: (meals: MealItemTemplate[]) => void;
  onSaveWater?: (water: MealItemTemplate[]) => void;
  onResetToDefaults?: () => void;
  onResetMeals?: () => void;
  onResetWater?: () => void;
}

export const EditNutritionModal: React.FC<EditNutritionModalProps> = ({
  isOpen,
  onClose,
  initialTab = 'meals',
  meals,
  waterSlots,
  currentMeals,
  currentWater,
  onSaveNutrition,
  onSaveMeals,
  onSaveWater,
  onResetToDefaults,
  onResetMeals,
  onResetWater
}) => {
  const [activeTab, setActiveTab] = useState<'meals' | 'water'>(initialTab);
  
  const effectiveMeals = meals || currentMeals || [];
  const effectiveWater = waterSlots || currentWater || [];

  // Local editable copies
  const [localMeals, setLocalMeals] = useState<MealItemTemplate[]>([]);
  const [localWater, setLocalWater] = useState<MealItemTemplate[]>([]);

  // Synchronize when opened or props update
  React.useEffect(() => {
    if (isOpen) {
      setLocalMeals(Array.isArray(effectiveMeals) ? [...effectiveMeals] : []);
      setLocalWater(Array.isArray(effectiveWater) ? [...effectiveWater] : []);
      setActiveTab(initialTab);
    }
  }, [isOpen, initialTab, meals, currentMeals, waterSlots, currentWater]);

  // New item inputs
  const [newMealName, setNewMealName] = useState('');
  const [newMealPortion, setNewMealPortion] = useState('');
  const [newMealTime, setNewMealTime] = useState('12PM - 1PM');
  const [newMealRecTime, setNewMealRecTime] = useState('12:30');

  const [newWaterLabel, setNewWaterLabel] = useState('');
  const [newWaterAmount, setNewWaterAmount] = useState<number>(250);
  const [newWaterTime, setNewWaterTime] = useState('2:00 PM');
  const [newWaterRecTime, setNewWaterRecTime] = useState('14:00');

  if (!isOpen) return null;

  // Meal handlers
  const handleUpdateMeal = (index: number, field: keyof MealItemTemplate, value: any) => {
    const copy = [...localMeals];
    copy[index] = { ...copy[index], [field]: value };
    setLocalMeals(copy);
  };

  const handleAddMeal = () => {
    if (!newMealName.trim()) return;
    const newItem: MealItemTemplate = {
      id: `meal_custom_${Date.now()}`,
      name: newMealName.trim(),
      portion: newMealPortion.trim() || '1 Serving',
      timeWindow: newMealTime.trim() || '12:00 PM',
      recommendedTime: newMealRecTime || '12:00',
      category: 'meal'
    };
    setLocalMeals([...localMeals, newItem]);
    setNewMealName('');
    setNewMealPortion('');
  };

  const handleDeleteMeal = (index: number) => {
    const copy = [...localMeals];
    copy.splice(index, 1);
    setLocalMeals(copy);
  };

  // Water handlers
  const handleUpdateWater = (index: number, field: keyof MealItemTemplate, value: any) => {
    const copy = [...localWater];
    copy[index] = { ...copy[index], [field]: value };
    setLocalWater(copy);
  };

  const handleAddWater = () => {
    const ml = newWaterAmount || 250;
    const newItem: MealItemTemplate = {
      id: `water_custom_${Date.now()}`,
      name: newWaterLabel.trim() || `Water Intake (${ml}ml)`,
      portion: `${(ml / 1000).toFixed(2)}L (${ml}ml)`,
      timeWindow: newWaterTime.trim() || '2:00 PM',
      recommendedTime: newWaterRecTime || '14:00',
      category: 'water',
      amountMl: ml
    };
    setLocalWater([...localWater, newItem]);
    setNewWaterLabel('');
  };

  const handleDeleteWater = (index: number) => {
    const copy = [...localWater];
    copy.splice(index, 1);
    setLocalWater(copy);
  };

  const handleSave = () => {
    if (onSaveNutrition) {
      onSaveNutrition(localMeals, localWater);
    }
    if (onSaveMeals) {
      onSaveMeals(localMeals);
    }
    if (onSaveWater) {
      onSaveWater(localWater);
    }
    onClose();
  };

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
              <Utensils className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-orange-500/15 text-orange-600 uppercase tracking-widest">
                  Planner
                </span>
                <h2 className="text-base sm:text-lg font-black text-slate-900">Edit Nutrition & Hydration</h2>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">Customize daily meals, portions, timing, and hydration quotas.</p>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                if (confirm(`Reset ${activeTab === 'meals' ? 'Meals' : 'Hydration'} back to default schedule?`)) {
                  if (onResetToDefaults) {
                    onResetToDefaults();
                  } else if (activeTab === 'meals') {
                    onResetMeals?.();
                  } else {
                    onResetWater?.();
                  }
                  onClose();
                }
              }}
              className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-amber-600 border border-slate-200 transition-colors cursor-pointer"
              title="Reset to defaults"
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

        {/* Tab Switcher */}
        <div className="px-4 sm:px-6 pt-4 pb-2 border-b border-slate-200 flex items-center gap-2 bg-slate-50">
          <button
            type="button"
            onClick={() => setActiveTab('meals')}
            className={`flex-1 py-2 px-3 rounded-2xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
              activeTab === 'meals'
                ? 'bg-orange-500 text-white shadow-md shadow-orange-500/25'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
            }`}
          >
            <Utensils className="w-4 h-4" />
            <span>Meals Schedule ({localMeals.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('water')}
            className={`flex-1 py-2 px-3 rounded-2xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
              activeTab === 'water'
                ? 'bg-cyan-500 text-white shadow-md shadow-cyan-500/25'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
            }`}
          >
            <Droplets className="w-4 h-4" />
            <span>Water Schedule ({localWater.length})</span>
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-5 flex-1">
          {activeTab === 'meals' ? (
            <div className="space-y-4">
              <div className="space-y-2.5">
                {localMeals.map((meal, idx) => (
                  <div
                    key={meal.id}
                    className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 flex-1">
                        <span className="w-6 h-6 rounded-xl bg-orange-500/15 text-orange-600 text-xs font-bold flex items-center justify-center shrink-0">
                          {idx + 1}
                        </span>
                        <input
                          type="text"
                          value={meal.name}
                          onChange={(e) => handleUpdateMeal(idx, 'name', e.target.value)}
                          placeholder="Meal Name (e.g. Boiled Potato)"
                          className="w-full bg-white border border-slate-300 rounded-xl px-2.5 py-1.5 text-xs font-bold text-slate-900 focus:outline-none focus:border-orange-500"
                        />
                      </div>

                      <button
                        type="button"
                        onClick={() => handleDeleteMeal(idx)}
                        className="p-1.5 rounded-xl hover:bg-slate-200 text-slate-400 hover:text-red-500 transition-colors cursor-pointer"
                        title="Delete meal"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                      <div>
                        <label className="block text-[9px] font-bold text-slate-500 uppercase tracking-widest mb-1">
                          Portion / Serving
                        </label>
                        <input
                          type="text"
                          value={meal.portion}
                          onChange={(e) => handleUpdateMeal(idx, 'portion', e.target.value)}
                          placeholder="e.g. 1 x Peeled"
                          className="w-full bg-white border border-slate-300 rounded-xl px-2.5 py-1.5 text-xs text-slate-800 focus:outline-none focus:border-orange-500"
                        />
                      </div>

                      <div>
                        <label className="block text-[9px] font-bold text-slate-500 uppercase tracking-widest mb-1">
                          Time Window
                        </label>
                        <input
                          type="text"
                          value={meal.timeWindow}
                          onChange={(e) => handleUpdateMeal(idx, 'timeWindow', e.target.value)}
                          placeholder="5AM - 6AM"
                          className="w-full bg-white border border-slate-300 rounded-xl px-2.5 py-1.5 text-xs text-slate-800 focus:outline-none focus:border-orange-500"
                        />
                      </div>

                      <div>
                        <label className="block text-[9px] font-bold text-slate-500 uppercase tracking-widest mb-1">
                          Reminder Time (24h)
                        </label>
                        <input
                          type="time"
                          value={meal.recommendedTime || '08:00'}
                          onChange={(e) => handleUpdateMeal(idx, 'recommendedTime', e.target.value)}
                          className="w-full bg-white border border-slate-300 rounded-xl px-2.5 py-1.5 text-xs text-orange-600 font-bold focus:outline-none focus:border-orange-500"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Add New Meal Form */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-widest text-orange-600 flex items-center gap-1.5">
                  <Plus className="w-3.5 h-3.5" /> Add New Meal Item
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
                  <input
                    type="text"
                    value={newMealName}
                    onChange={(e) => setNewMealName(e.target.value)}
                    placeholder="Meal Name (e.g. Oatmeal & Banana)"
                    className="sm:col-span-2 bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-orange-500"
                  />
                  <input
                    type="text"
                    value={newMealPortion}
                    onChange={(e) => setNewMealPortion(e.target.value)}
                    placeholder="Portion (e.g. 1 Bowl)"
                    className="bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-orange-500"
                  />
                  <button
                    type="button"
                    disabled={!newMealName.trim()}
                    onClick={handleAddMeal}
                    className="py-2 px-3 rounded-xl bg-orange-500 hover:bg-orange-600 disabled:opacity-40 font-bold text-xs text-white flex items-center justify-center gap-1 transition-all active:scale-95 shadow-md cursor-pointer"
                  >
                    <Plus className="w-4 h-4 stroke-[3]" />
                    <span>Add Meal</span>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            /* Water Schedule Editor */
            <div className="space-y-4">
              <div className="space-y-2.5">
                {localWater.map((water, idx) => (
                  <div
                    key={water.id}
                    className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-2.5 flex-1">
                      <span className="w-6 h-6 rounded-xl bg-cyan-500/15 text-cyan-600 text-xs font-bold flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 flex-1">
                        <input
                          type="text"
                          value={water.name}
                          onChange={(e) => handleUpdateWater(idx, 'name', e.target.value)}
                          placeholder="Intake Label"
                          className="bg-white border border-slate-300 rounded-xl px-2.5 py-1.5 text-xs font-bold text-slate-900 focus:outline-none focus:border-cyan-500"
                        />
                        <div className="flex items-center gap-1 bg-white border border-slate-300 rounded-xl px-2 py-1">
                          <input
                            type="number"
                            step="50"
                            min="50"
                            max="2000"
                            value={water.amountMl || 250}
                            onChange={(e) => {
                              const val = parseInt(e.target.value, 10) || 250;
                              handleUpdateWater(idx, 'amountMl', val);
                              handleUpdateWater(idx, 'portion', `${(val / 1000).toFixed(2)}L (${val}ml)`);
                            }}
                            className="w-16 bg-transparent text-xs font-bold text-cyan-600 focus:outline-none"
                          />
                          <span className="text-[10px] text-slate-400">ml</span>
                        </div>
                        <input
                          type="text"
                          value={water.timeWindow}
                          onChange={(e) => handleUpdateWater(idx, 'timeWindow', e.target.value)}
                          placeholder="Time Window (e.g. 7:00 AM)"
                          className="bg-white border border-slate-300 rounded-xl px-2.5 py-1.5 text-xs text-slate-800 focus:outline-none focus:border-cyan-500"
                        />
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleDeleteWater(idx)}
                      className="p-1.5 rounded-xl hover:bg-slate-200 text-slate-400 hover:text-red-500 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              {/* Add Water Slot Form */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-widest text-cyan-600 flex items-center gap-1.5">
                  <Plus className="w-3.5 h-3.5" /> Add Hydration Checkpoint
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
                  <input
                    type="text"
                    value={newWaterLabel}
                    onChange={(e) => setNewWaterLabel(e.target.value)}
                    placeholder="Label (e.g. Midday Hydration)"
                    className="bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-cyan-500"
                  />
                  <div className="flex items-center gap-1 bg-white border border-slate-300 rounded-xl px-3 py-1.5">
                    <input
                      type="number"
                      step="50"
                      min="50"
                      max="2000"
                      value={newWaterAmount}
                      onChange={(e) => setNewWaterAmount(parseInt(e.target.value, 10) || 250)}
                      className="w-16 bg-transparent text-xs font-bold text-cyan-600 focus:outline-none"
                    />
                    <span className="text-[10px] text-slate-500 font-bold">ml</span>
                  </div>
                  <input
                    type="text"
                    value={newWaterTime}
                    onChange={(e) => setNewWaterTime(e.target.value)}
                    placeholder="Time (e.g. 2:00 PM)"
                    className="bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-cyan-500"
                  />
                  <button
                    type="button"
                    onClick={handleAddWater}
                    className="py-2 px-3 rounded-xl bg-cyan-500 hover:bg-cyan-600 font-bold text-xs text-white flex items-center justify-center gap-1 transition-all active:scale-95 shadow-md cursor-pointer"
                  >
                    <Plus className="w-4 h-4 stroke-[3]" />
                    <span>Add Slot</span>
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
            <span>Save Nutrition Plan</span>
          </button>
        </div>
      </motion.div>
    </div>
  );
};
