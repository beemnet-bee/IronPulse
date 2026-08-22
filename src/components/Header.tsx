import React from 'react';
import { motion } from 'motion/react';
import { DayOfWeek } from '../types';
import { 
  Dumbbell, 
  ChevronLeft, 
  ChevronRight, 
  Calendar, 
  Timer, 
  Settings as SettingsIcon, 
  Download
} from 'lucide-react';

interface HeaderProps {
  currentDate: string;
  selectedDay: DayOfWeek;
  onDateChange: (delta: number) => void;
  onSetToday: () => void;
  onOpenRestTimer: () => void;
  onOpenSettings: () => void;
  onOpenPWAInstall: () => void;
  isPWAInstalled?: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  currentDate,
  selectedDay,
  onDateChange,
  onSetToday,
  onOpenRestTimer,
  onOpenSettings,
  onOpenPWAInstall,
  isPWAInstalled
}) => {
  const isToday = (() => {
    const nowStr = new Date().toISOString().split('T')[0];
    return currentDate === nowStr;
  })();

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-2xl border-b border-slate-200 px-3.5 sm:px-6 py-2.5 sm:py-3 transition-colors shadow-xs">
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-2.5 sm:gap-3">
        {/* Brand */}
        <motion.div 
          whileHover={{ scale: 1.02 }}
          className="flex items-center gap-2 sm:gap-2.5 cursor-pointer shrink-0"
          onClick={onSetToday}
        >
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-2xl bg-gradient-to-tr from-orange-600 to-amber-500 p-0.5 shadow-md shadow-orange-500/20 flex items-center justify-center">
            <div className="w-full h-full bg-white rounded-[14px] flex items-center justify-center">
              <Dumbbell className="w-4 h-4 text-orange-500" />
            </div>
          </div>
          <div>
            <div className="text-xs sm:text-sm font-black tracking-tight text-slate-900 leading-none flex items-center gap-1 font-sans">
              <span>IRON<span className="text-orange-500">PULSE</span></span>
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500 shadow-[0_0_8px_#f97316]" />
            </div>
            <div className="text-[9px] sm:text-[10px] font-bold text-slate-500 tracking-[0.18em] uppercase mt-0.5">
              Workouts & Meals
            </div>
          </div>
        </motion.div>

        {/* Date Navigator */}
        <div className="flex items-center gap-0.5 sm:gap-1 bg-slate-100 border border-slate-200 rounded-2xl p-1 shadow-inner backdrop-blur-md">
          <motion.button
            whileTap={{ scale: 0.85 }}
            type="button"
            onClick={() => onDateChange(-1)}
            className="p-1 sm:p-1.5 rounded-xl hover:bg-slate-200 text-slate-600 hover:text-slate-900 transition-colors"
            title="Previous Day"
          >
            <ChevronLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.95 }}
            type="button"
            onClick={onSetToday}
            className="px-2 sm:px-2.5 py-1 rounded-xl text-[11px] sm:text-xs font-bold text-slate-800 hover:bg-slate-200 transition-colors flex items-center gap-1.5"
          >
            <Calendar className="w-3.5 h-3.5 text-orange-500" />
            <span>{selectedDay.slice(0, 3)}, {currentDate.slice(5)}</span>
            {isToday && (
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500 shadow-[0_0_6px_#f97316]" title="Today" />
            )}
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.85 }}
            type="button"
            onClick={() => onDateChange(1)}
            className="p-1 sm:p-1.5 rounded-xl hover:bg-slate-200 text-slate-600 hover:text-slate-900 transition-colors"
            title="Next Day"
          >
            <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </motion.button>
        </div>

        {/* Actions (PWA Install, Rest Timer, Settings) */}
        <div className="flex items-center gap-1 sm:gap-1.5">
          {/* PWA Install Button */}
          {!isPWAInstalled && (
            <motion.button
              whileTap={{ scale: 0.9 }}
              whileHover={{ scale: 1.05 }}
              type="button"
              id="header-btn-install-app"
              onClick={onOpenPWAInstall}
              className="p-1.5 sm:p-2 rounded-2xl bg-orange-500/10 hover:bg-orange-500/20 text-orange-600 border border-orange-500/25 transition-all flex items-center gap-1 text-xs font-bold"
              title="Install App as PWA"
            >
              <Download className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span className="hidden md:inline">Install</span>
            </motion.button>
          )}

          <motion.button
            whileTap={{ scale: 0.9 }}
            whileHover={{ scale: 1.05 }}
            type="button"
            id="header-btn-rest-timer"
            onClick={onOpenRestTimer}
            className="p-1.5 sm:p-2 rounded-2xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-orange-600 shadow-xs transition-all flex items-center gap-1 text-xs font-bold"
            title="Open Rest Timer"
          >
            <Timer className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-orange-500" />
            <span className="hidden sm:inline">Rest</span>
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.9 }}
            whileHover={{ scale: 1.05 }}
            type="button"
            id="header-btn-settings"
            onClick={onOpenSettings}
            className="p-1.5 sm:p-2 rounded-2xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-700 transition-all"
            title="Settings & Backup"
          >
            <SettingsIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </motion.button>
        </div>
      </div>
    </header>
  );
};
