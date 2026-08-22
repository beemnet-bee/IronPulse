import React, { useState } from 'react';
import { motion } from 'motion/react';
import { BodyMetricEntry } from '../types';
import { Scale, Activity, Trash2, Calendar, Check, TrendingDown, TrendingUp } from 'lucide-react';

interface BodyDataLoggerProps {
  entries: BodyMetricEntry[];
  currentDate: string;
  unit: 'kg' | 'lbs';
  onSaveEntry: (entry: BodyMetricEntry) => void;
  onDeleteEntry: (id: string) => void;
  isOpen?: boolean;
  onClose?: () => void;
}

export const BodyDataLogger: React.FC<BodyDataLoggerProps> = ({
  entries,
  currentDate,
  unit,
  onSaveEntry,
  onDeleteEntry
}) => {
  // Find if entry exists for selected date
  const existingForDate = entries.find((e) => e.date === currentDate);

  const [weight, setWeight] = useState<string>(existingForDate?.weightKg ? String(existingForDate.weightKg) : '');
  const [bodyFat, setBodyFat] = useState<string>(existingForDate?.bodyFatPercentage ? String(existingForDate.bodyFatPercentage) : '');
  const [chest, setChest] = useState<string>(existingForDate?.chestCm ? String(existingForDate.chestCm) : '');
  const [arms, setArms] = useState<string>(existingForDate?.armsCm ? String(existingForDate.armsCm) : '');
  const [waist, setWaist] = useState<string>(existingForDate?.waistCm ? String(existingForDate.waistCm) : '');
  const [thighs, setThighs] = useState<string>(existingForDate?.thighsCm ? String(existingForDate.thighsCm) : '');
  const [neck, setNeck] = useState<string>(existingForDate?.neckCm ? String(existingForDate.neckCm) : '');
  const [notes, setNotes] = useState<string>(existingForDate?.notes || '');
  const [savedStatus, setSavedStatus] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const entry: BodyMetricEntry = {
      id: existingForDate?.id || `body_${currentDate}_${Date.now()}`,
      date: currentDate,
      weightKg: weight ? parseFloat(weight) : undefined,
      bodyFatPercentage: bodyFat ? parseFloat(bodyFat) : undefined,
      chestCm: chest ? parseFloat(chest) : undefined,
      armsCm: arms ? parseFloat(arms) : undefined,
      waistCm: waist ? parseFloat(waist) : undefined,
      thighsCm: thighs ? parseFloat(thighs) : undefined,
      neckCm: neck ? parseFloat(neck) : undefined,
      notes: notes.trim() || undefined
    };

    onSaveEntry(entry);
    setSavedStatus(true);
    setTimeout(() => setSavedStatus(false), 2500);
  };

  const latestEntry = entries.length > 0 ? entries[entries.length - 1] : null;
  const previousEntry = entries.length > 1 ? entries[entries.length - 2] : null;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-5 sm:space-y-6"
    >
      {/* Overview Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-3.5">
        <motion.div 
          whileHover={{ scale: 1.02 }}
          className="bg-white border border-slate-200 backdrop-blur-xl rounded-3xl p-5 shadow-xs flex flex-col justify-between relative overflow-hidden transition-colors"
        >
          <div className="absolute -right-4 -top-4 w-20 h-20 bg-orange-500/10 rounded-full blur-xl pointer-events-none" />
          <div className="flex items-center justify-between text-slate-500 text-xs">
            <span className="font-semibold">Latest Weight</span>
            <div className="p-1.5 rounded-xl bg-orange-500/15 text-orange-600">
              <Scale className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <span className="text-2xl sm:text-3xl font-black text-slate-900">
              {latestEntry?.weightKg ? `${latestEntry.weightKg}` : '--'}
            </span>
            <span className="text-xs text-slate-500 ml-1 font-bold">{unit}</span>
          </div>
          {latestEntry && previousEntry && latestEntry.weightKg && previousEntry.weightKg && (
            <div className="flex items-center gap-1 text-[11px] font-bold mt-1 text-emerald-600">
              {latestEntry.weightKg <= previousEntry.weightKg ? (
                <>
                  <TrendingDown className="w-3.5 h-3.5" />
                  <span>{(previousEntry.weightKg - latestEntry.weightKg).toFixed(1)} {unit} change</span>
                </>
              ) : (
                <>
                  <TrendingUp className="w-3.5 h-3.5" />
                  <span>+{(latestEntry.weightKg - previousEntry.weightKg).toFixed(1)} {unit} gain</span>
                </>
              )}
            </div>
          )}
        </motion.div>

        <motion.div 
          whileHover={{ scale: 1.02 }}
          className="bg-white border border-slate-200 backdrop-blur-xl rounded-3xl p-5 shadow-xs flex flex-col justify-between transition-colors"
        >
          <div className="flex items-center justify-between text-slate-500 text-xs">
            <span className="font-semibold">Body Fat</span>
            <div className="p-1.5 rounded-xl bg-cyan-500/15 text-cyan-600">
              <Activity className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <span className="text-2xl sm:text-3xl font-black text-slate-900">
              {latestEntry?.bodyFatPercentage ? `${latestEntry.bodyFatPercentage}%` : '--'}
            </span>
          </div>
          <span className="text-[10px] text-slate-400 font-semibold mt-1 uppercase tracking-wider">Calipers / Bio-Scale</span>
        </motion.div>

        <motion.div 
          whileHover={{ scale: 1.02 }}
          className="bg-white border border-slate-200 backdrop-blur-xl rounded-3xl p-5 shadow-xs flex flex-col justify-between transition-colors"
        >
          <div className="flex items-center justify-between text-slate-500 text-xs">
            <span className="font-semibold">Waist Size</span>
            <div className="p-1.5 rounded-xl bg-purple-500/15 text-purple-600">
              <Activity className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <span className="text-2xl sm:text-3xl font-black text-slate-900">
              {latestEntry?.waistCm ? `${latestEntry.waistCm}` : '--'}
            </span>
            <span className="text-xs text-slate-500 ml-1 font-bold">cm</span>
          </div>
          <span className="text-[10px] text-slate-400 font-semibold mt-1 uppercase tracking-wider">Circumference</span>
        </motion.div>

        <motion.div 
          whileHover={{ scale: 1.02 }}
          className="bg-white border border-slate-200 backdrop-blur-xl rounded-3xl p-5 shadow-xs flex flex-col justify-between transition-colors"
        >
          <div className="flex items-center justify-between text-slate-500 text-xs">
            <span className="font-semibold">Total Logs</span>
            <div className="p-1.5 rounded-xl bg-emerald-500/15 text-emerald-600">
              <Calendar className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <span className="text-2xl sm:text-3xl font-black text-slate-900">{entries.length}</span>
            <span className="text-xs text-slate-500 ml-1 font-bold">entries</span>
          </div>
          <span className="text-[10px] text-slate-400 font-semibold mt-1 uppercase tracking-wider">Local History</span>
        </motion.div>
      </div>

      {/* Log Form for Selected Date */}
      <div className="bg-white border border-slate-200 backdrop-blur-xl rounded-3xl p-5 sm:p-6 shadow-xs relative overflow-hidden transition-colors">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
              <Scale className="w-5 h-5 text-orange-500" />
              Log Body Metrics for {currentDate}
            </h2>
            <p className="text-xs text-slate-600 mt-0.5">Track your weight and tape measurements regularly.</p>
          </div>
          {savedStatus && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex items-center gap-1.5 px-3 py-1 bg-emerald-50 border border-emerald-300 text-emerald-700 text-xs font-bold rounded-xl shadow-xs"
            >
              <Check className="w-4 h-4" />
              <span>Saved Locally</span>
            </motion.div>
          )}
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {/* Weight */}
            <div>
              <label className="block text-[10px] font-bold text-slate-600 uppercase tracking-widest mb-1.5">
                Body Weight ({unit})
              </label>
              <input
                type="number"
                step="0.1"
                placeholder="e.g. 72.5"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-3.5 py-2.5 text-sm font-semibold text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-orange-500/60 focus:ring-1 focus:ring-orange-500/30 transition-all"
              />
            </div>

            {/* Body Fat */}
            <div>
              <label className="block text-[10px] font-bold text-slate-600 uppercase tracking-widest mb-1.5">
                Body Fat %
              </label>
              <input
                type="number"
                step="0.1"
                placeholder="e.g. 14.5"
                value={bodyFat}
                onChange={(e) => setBodyFat(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-3.5 py-2.5 text-sm font-semibold text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-orange-500/60 focus:ring-1 focus:ring-orange-500/30 transition-all"
              />
            </div>

            {/* Neck */}
            <div>
              <label className="block text-[10px] font-bold text-slate-600 uppercase tracking-widest mb-1.5">
                Neck (cm)
              </label>
              <input
                type="number"
                step="0.1"
                placeholder="e.g. 38.0"
                value={neck}
                onChange={(e) => setNeck(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-3.5 py-2.5 text-sm font-semibold text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-orange-500/60 focus:ring-1 focus:ring-orange-500/30 transition-all"
              />
            </div>

            {/* Chest */}
            <div>
              <label className="block text-[10px] font-bold text-slate-600 uppercase tracking-widest mb-1.5">
                Chest (cm)
              </label>
              <input
                type="number"
                step="0.1"
                placeholder="e.g. 102.0"
                value={chest}
                onChange={(e) => setChest(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-3.5 py-2.5 text-sm font-semibold text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-orange-500/60 focus:ring-1 focus:ring-orange-500/30 transition-all"
              />
            </div>

            {/* Arms */}
            <div>
              <label className="block text-[10px] font-bold text-slate-600 uppercase tracking-widest mb-1.5">
                Arms / Biceps (cm)
              </label>
              <input
                type="number"
                step="0.1"
                placeholder="e.g. 36.5"
                value={arms}
                onChange={(e) => setArms(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-3.5 py-2.5 text-sm font-semibold text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-orange-500/60 focus:ring-1 focus:ring-orange-500/30 transition-all"
              />
            </div>

            {/* Waist */}
            <div>
              <label className="block text-[10px] font-bold text-slate-600 uppercase tracking-widest mb-1.5">
                Waist (cm)
              </label>
              <input
                type="number"
                step="0.1"
                placeholder="e.g. 80.0"
                value={waist}
                onChange={(e) => setWaist(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-3.5 py-2.5 text-sm font-semibold text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-orange-500/60 focus:ring-1 focus:ring-orange-500/30 transition-all"
              />
            </div>

            {/* Thighs */}
            <div>
              <label className="block text-[10px] font-bold text-slate-600 uppercase tracking-widest mb-1.5">
                Thighs (cm)
              </label>
              <input
                type="number"
                step="0.1"
                placeholder="e.g. 58.0"
                value={thighs}
                onChange={(e) => setThighs(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-3.5 py-2.5 text-sm font-semibold text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-orange-500/60 focus:ring-1 focus:ring-orange-500/30 transition-all"
              />
            </div>

            {/* Notes */}
            <div>
              <label className="block text-[10px] font-bold text-slate-600 uppercase tracking-widest mb-1.5">
                Notes
              </label>
              <input
                type="text"
                placeholder="e.g. Morning fasting"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-3.5 py-2.5 text-sm font-semibold text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-orange-500/60 focus:ring-1 focus:ring-orange-500/30 transition-all"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              className="py-2.5 px-6 rounded-2xl bg-orange-500 hover:bg-orange-600 font-bold text-xs text-white flex items-center gap-1.5 shadow-md shadow-orange-500/25 transition-all cursor-pointer"
            >
              <Check className="w-4 h-4 stroke-[2.5]" />
              <span>Save Body Measurements</span>
            </motion.button>
          </div>
        </form>
      </div>

      {/* History Log Table */}
      <div className="bg-white border border-slate-200 backdrop-blur-xl rounded-3xl p-5 shadow-xs space-y-4 transition-colors">
        <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
          <Calendar className="w-4 h-4 text-orange-500" />
          Measurement Log History
        </h3>

        {entries.length === 0 ? (
          <div className="py-8 text-center text-slate-400 text-xs">
            No body measurements logged yet. Use the form above to record your first weigh-in!
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-700">
              <thead className="border-b border-slate-200 text-[10px] text-slate-500 uppercase tracking-widest">
                <tr>
                  <th className="py-2.5 px-3">Date</th>
                  <th className="py-2.5 px-3">Weight</th>
                  <th className="py-2.5 px-3">Body Fat</th>
                  <th className="py-2.5 px-3">Neck</th>
                  <th className="py-2.5 px-3">Chest</th>
                  <th className="py-2.5 px-3">Arms</th>
                  <th className="py-2.5 px-3">Waist</th>
                  <th className="py-2.5 px-3">Thighs</th>
                  <th className="py-2.5 px-3">Notes</th>
                  <th className="py-2.5 px-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {entries.slice().reverse().map((entry) => (
                  <tr key={entry.id} className="hover:bg-slate-50 transition-colors">
                    <td className="py-3 px-3 font-bold text-slate-900">{entry.date}</td>
                    <td className="py-3 px-3 font-bold text-orange-600">
                      {entry.weightKg ? `${entry.weightKg} ${unit}` : '-'}
                    </td>
                    <td className="py-3 px-3">{entry.bodyFatPercentage ? `${entry.bodyFatPercentage}%` : '-'}</td>
                    <td className="py-3 px-3">{entry.neckCm ? `${entry.neckCm} cm` : '-'}</td>
                    <td className="py-3 px-3">{entry.chestCm ? `${entry.chestCm} cm` : '-'}</td>
                    <td className="py-3 px-3">{entry.armsCm ? `${entry.armsCm} cm` : '-'}</td>
                    <td className="py-3 px-3">{entry.waistCm ? `${entry.waistCm} cm` : '-'}</td>
                    <td className="py-3 px-3">{entry.thighsCm ? `${entry.thighsCm} cm` : '-'}</td>
                    <td className="py-3 px-3 text-slate-500 max-w-xs truncate">{entry.notes || '-'}</td>
                    <td className="py-3 px-3 text-right">
                      <motion.button
                        whileHover={{ scale: 1.15 }}
                        whileTap={{ scale: 0.85 }}
                        type="button"
                        onClick={() => onDeleteEntry(entry.id)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-slate-100 transition-colors cursor-pointer"
                        title="Delete entry"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </motion.button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </motion.div>
  );
};
