import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ExerciseDefinition, MuscleGroup } from '../types';
import { 
  X, 
  Dumbbell, 
  Trash2, 
  Check, 
  Image as ImageIcon,
  Upload
} from 'lucide-react';

const MUSCLE_OPTIONS: MuscleGroup[] = [
  'Chest',
  'Upper Chest',
  'Back',
  'Biceps',
  'Triceps',
  'Forearms',
  'Shoulders',
  'Traps',
  'Legs',
  'Calves',
  'Core',
  'Neck',
  'Cardio',
  'Full Body'
];

interface EditExerciseModalProps {
  isOpen: boolean;
  onClose: () => void;
  exerciseToEdit?: ExerciseDefinition | null;
  onSaveExercise: (exercise: ExerciseDefinition) => void;
  onDeleteExercise?: (exerciseId: string) => void;
}

export const EditExerciseModal: React.FC<EditExerciseModalProps> = ({
  isOpen,
  onClose,
  exerciseToEdit,
  onSaveExercise,
  onDeleteExercise
}) => {
  const isEditing = !!exerciseToEdit;

  const [name, setName] = useState(exerciseToEdit?.name || '');
  const [targetMuscle, setTargetMuscle] = useState<MuscleGroup>(exerciseToEdit?.targetMuscle || 'Chest');
  const [equipment, setEquipment] = useState(exerciseToEdit?.equipment || 'Dumbbells');
  const [defaultSets, setDefaultSets] = useState<number>(exerciseToEdit?.defaultSets || 2);
  const [defaultReps, setDefaultReps] = useState<string>(exerciseToEdit?.defaultReps || '10');
  const [instructions, setInstructions] = useState<string[]>(
    exerciseToEdit?.instructions?.length
      ? [...exerciseToEdit.instructions]
      : ['Set up proper position with neutral spine.', 'Perform repetition with smooth tempo and peak contraction.']
  );
  const [tips, setTips] = useState<string[]>(
    exerciseToEdit?.tips?.length
      ? [...exerciseToEdit.tips]
      : ['Keep breathing steadily and avoid using momentum.']
  );
  const [imageUrl, setImageUrl] = useState(exerciseToEdit?.customImageUrl || exerciseToEdit?.imageUrl || '');

  // Step input
  const [newStepText, setNewStepText] = useState('');
  const [newTipText, setNewTipText] = useState('');

  if (!isOpen) return null;

  const handleAddStep = () => {
    if (!newStepText.trim()) return;
    setInstructions([...instructions, newStepText.trim()]);
    setNewStepText('');
  };

  const handleRemoveStep = (idx: number) => {
    const copy = [...instructions];
    copy.splice(idx, 1);
    setInstructions(copy);
  };

  const handleAddTip = () => {
    if (!newTipText.trim()) return;
    setTips([...tips, newTipText.trim()]);
    setNewTipText('');
  };

  const handleRemoveTip = (idx: number) => {
    const copy = [...tips];
    copy.splice(idx, 1);
    setTips(copy);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const id = exerciseToEdit?.id || `ex_${name.toLowerCase().replace(/[^a-z0-9]/g, '-')}_${Date.now()}`;
    const ex: ExerciseDefinition = {
      id,
      name: name.trim(),
      targetMuscle,
      equipment: equipment.trim() || 'Bodyweight',
      defaultSets: defaultSets || 2,
      defaultReps: defaultReps.trim() || '10',
      instructions: instructions.filter(s => s.trim().length > 0),
      tips: tips.filter(t => t.trim().length > 0),
      customImageUrl: imageUrl.trim() || undefined
    };

    onSaveExercise(ex);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 10 }}
        transition={{ duration: 0.2 }}
        className="w-full max-w-xl max-h-[92vh] bg-white border border-slate-200 rounded-3xl shadow-2xl flex flex-col overflow-hidden text-slate-900 backdrop-blur-2xl transition-colors"
      >
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-orange-500/15 border border-orange-500/30 text-orange-500 shadow-xs shadow-orange-500/20">
              <Dumbbell className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-orange-500/15 text-orange-600 uppercase tracking-widest">
                  Vault Editor
                </span>
                <h2 className="text-base sm:text-lg font-black text-slate-900">
                  {isEditing ? `Edit: ${exerciseToEdit.name}` : 'Create Custom Exercise'}
                </h2>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">Customize form guides, target muscles, and default sets.</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-900 border border-slate-200 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Form */}
        <form onSubmit={handleSave} className="p-4 sm:p-6 overflow-y-auto space-y-4 flex-1">
          {/* Name & Target Muscle */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">
                Exercise Name *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Incline Cable Fly"
                className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs font-bold text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-orange-500"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">
                Primary Muscle Group
              </label>
              <select
                value={targetMuscle}
                onChange={(e) => setTargetMuscle(e.target.value as MuscleGroup)}
                className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs font-bold text-slate-900 focus:outline-none focus:border-orange-500 cursor-pointer"
              >
                {MUSCLE_OPTIONS.map((m) => (
                  <option key={m} value={m}>{m}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Equipment, Sets & Reps */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">
                Equipment
              </label>
              <input
                type="text"
                value={equipment}
                onChange={(e) => setEquipment(e.target.value)}
                placeholder="e.g. Dumbbells & Bench"
                className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-orange-500"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">
                Default Sets
              </label>
              <input
                type="number"
                min="1"
                max="10"
                value={defaultSets}
                onChange={(e) => setDefaultSets(parseInt(e.target.value, 10) || 1)}
                className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs font-bold text-orange-600 focus:outline-none focus:border-orange-500"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">
                Default Reps / Time
              </label>
              <input
                type="text"
                value={defaultReps}
                onChange={(e) => setDefaultReps(e.target.value)}
                placeholder="10 or 15 or 5 min"
                className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs font-bold text-slate-900 focus:outline-none focus:border-orange-500"
              />
            </div>
          </div>

          {/* Custom Photo / Diagram URL */}
          <div>
            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5 flex items-center justify-between">
              <span className="flex items-center gap-1">
                <ImageIcon className="w-3 h-3 text-orange-500" />
                Custom Image / Diagram (Optional)
              </span>
            </label>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="https://... or paste image link"
                  className="flex-1 bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-orange-500"
                />
                <label className="py-2 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-700 text-xs font-semibold flex items-center gap-1.5 cursor-pointer shrink-0">
                  <Upload className="w-3.5 h-3.5 text-orange-500" />
                  <span>Upload</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        const reader = new FileReader();
                        reader.onload = (uploadEvent) => {
                          const res = uploadEvent.target?.result as string;
                          if (res) setImageUrl(res);
                        };
                        reader.readAsDataURL(file);
                      }
                    }}
                    className="hidden"
                  />
                </label>
              </div>

              {imageUrl && (
                <div className="relative w-full h-28 rounded-xl bg-slate-100 border border-slate-200 overflow-hidden flex items-center justify-center">
                  <img
                    src={imageUrl}
                    alt="Preview"
                    className="w-full h-full object-contain p-1"
                    onError={(e) => {
                      (e.target as HTMLElement).style.display = 'none';
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => setImageUrl('')}
                    className="absolute top-1 right-1 p-1 px-2 rounded-lg bg-red-500 hover:bg-red-600 text-white text-[10px] font-bold shadow-xs cursor-pointer"
                  >
                    Remove
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Step-by-Step Instructions */}
          <div className="space-y-2 pt-2">
            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest">
              Step-by-Step Execution Instructions
            </label>
            
            <div className="space-y-1.5">
              {instructions.map((step, idx) => (
                <div key={idx} className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="w-5 h-5 rounded-full bg-orange-500/15 text-orange-600 text-[10px] font-bold flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>
                  <input
                    type="text"
                    value={step}
                    onChange={(e) => {
                      const copy = [...instructions];
                      copy[idx] = e.target.value;
                      setInstructions(copy);
                    }}
                    className="flex-1 bg-transparent text-xs text-slate-800 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => handleRemoveStep(idx)}
                    className="text-slate-400 hover:text-red-500 p-1 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <input
                type="text"
                value={newStepText}
                onChange={(e) => setNewStepText(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); handleAddStep(); }}}
                placeholder="Add execution cue/step..."
                className="flex-1 bg-slate-50 border border-slate-300 rounded-xl px-3 py-1.5 text-xs text-slate-900 focus:outline-none"
              />
              <button
                type="button"
                onClick={handleAddStep}
                className="py-1.5 px-3 rounded-xl bg-slate-200 hover:bg-slate-300 text-xs font-bold text-slate-800 cursor-pointer"
              >
                + Step
              </button>
            </div>
          </div>

          {/* Pro Tips & Cues */}
          <div className="space-y-2 pt-2">
            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest">
              Pro Safety & Form Cues
            </label>
            
            <div className="space-y-1.5">
              {tips.map((tip, idx) => (
                <div key={idx} className="flex items-center gap-2 p-2.5 rounded-xl bg-orange-500/5 border border-orange-500/20">
                  <span className="text-orange-500 text-xs">•</span>
                  <input
                    type="text"
                    value={tip}
                    onChange={(e) => {
                      const copy = [...tips];
                      copy[idx] = e.target.value;
                      setTips(copy);
                    }}
                    className="flex-1 bg-transparent text-xs text-slate-800 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => handleRemoveTip(idx)}
                    className="text-slate-400 hover:text-red-500 p-1 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <input
                type="text"
                value={newTipText}
                onChange={(e) => setNewTipText(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); handleAddTip(); }}}
                placeholder="Add form cue (e.g. Keep elbows at 45 degrees)..."
                className="flex-1 bg-slate-50 border border-slate-300 rounded-xl px-3 py-1.5 text-xs text-slate-900 focus:outline-none"
              />
              <button
                type="button"
                onClick={handleAddTip}
                className="py-1.5 px-3 rounded-xl bg-slate-200 hover:bg-slate-300 text-xs font-bold text-slate-800 cursor-pointer"
              >
                + Cue
              </button>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="pt-4 border-t border-slate-200 flex items-center justify-between gap-3">
            {isEditing && onDeleteExercise && (
              <button
                type="button"
                onClick={() => {
                  if (confirm(`Delete exercise "${exerciseToEdit.name}" from vault?`)) {
                    onDeleteExercise(exerciseToEdit.id);
                    onClose();
                  }
                }}
                className="py-2.5 px-4 rounded-2xl bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
                <span>Delete Exercise</span>
              </button>
            )}

            <div className="flex items-center gap-2 ml-auto">
              <button
                type="button"
                onClick={onClose}
                className="py-2.5 px-4 rounded-2xl bg-slate-100 hover:bg-slate-200 font-semibold text-xs text-slate-700 cursor-pointer"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="py-2.5 px-6 rounded-2xl bg-orange-500 hover:bg-orange-600 font-bold text-xs text-white flex items-center gap-1.5 shadow-md shadow-orange-500/25 active:scale-95 transition-all cursor-pointer"
              >
                <Check className="w-4 h-4 stroke-[3]" />
                <span>{isEditing ? 'Save Changes' : 'Create Exercise'}</span>
              </button>
            </div>
          </div>
        </form>
      </motion.div>
    </div>
  );
};
