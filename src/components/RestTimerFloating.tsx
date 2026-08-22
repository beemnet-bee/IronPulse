import React, { useState, useEffect, useRef } from 'react';
import { Timer, Play, Pause, RotateCcw, Plus, Minus, X, Volume2, VolumeX, Minimize2 } from 'lucide-react';
import { SoundService } from '../services/audioNotifications';

interface RestTimerFloatingProps {
  initialSeconds?: number;
  isOpen: boolean;
  onClose: () => void;
  soundEnabled: boolean;
}

export const RestTimerFloating: React.FC<RestTimerFloatingProps> = ({
  initialSeconds = 60,
  isOpen,
  onClose,
  soundEnabled
}) => {
  const [totalSeconds, setTotalSeconds] = useState(initialSeconds);
  const [remainingSeconds, setRemainingSeconds] = useState(initialSeconds);
  const [isRunning, setIsRunning] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [soundOn, setSoundOn] = useState(soundEnabled);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    setSoundOn(soundEnabled);
  }, [soundEnabled]);

  useEffect(() => {
    if (isOpen && remainingSeconds === 0) {
      setRemainingSeconds(initialSeconds);
      setTotalSeconds(initialSeconds);
      setIsRunning(true);
    }
  }, [isOpen, initialSeconds]);

  useEffect(() => {
    if (isRunning) {
      timerRef.current = setInterval(() => {
        setRemainingSeconds((prev) => {
          if (prev <= 1) {
            clearInterval(timerRef.current!);
            if (soundOn) {
              SoundService.playRestComplete();
            }
            return 0;
          }
          if (prev <= 4 && prev > 1 && soundOn) {
            SoundService.playTick();
          }
          return prev - 1;
        });
      }, 1000);
    } else if (timerRef.current) {
      clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isRunning, soundOn]);

  if (!isOpen) return null;

  const startPreset = (secs: number) => {
    setTotalSeconds(secs);
    setRemainingSeconds(secs);
    setIsRunning(true);
  };

  const toggleRun = () => setIsRunning(!isRunning);

  const resetTimer = () => {
    setIsRunning(false);
    setRemainingSeconds(totalSeconds);
  };

  const adjustTime = (delta: number) => {
    const updated = Math.max(5, remainingSeconds + delta);
    setRemainingSeconds(updated);
    if (updated > totalSeconds) {
      setTotalSeconds(updated);
    }
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const progressPercent = totalSeconds > 0 ? ((totalSeconds - remainingSeconds) / totalSeconds) * 100 : 0;

  if (isMinimized) {
    return (
      <div 
        id="rest-timer-minimized"
        className="fixed bottom-24 right-4 z-50 flex items-center gap-2.5 bg-white/95 border border-orange-500/40 text-slate-900 px-4 py-2 rounded-full shadow-lg shadow-orange-500/15 backdrop-blur-xl animate-in slide-in-from-bottom-4 cursor-pointer hover:border-orange-500 transition-all"
        onClick={() => setIsMinimized(false)}
      >
        <div className={`w-2.5 h-2.5 rounded-full ${isRunning ? 'bg-orange-500 shadow-xs shadow-orange-500 animate-ping' : 'bg-slate-400'}`} />
        <Timer className="w-4 h-4 text-orange-500" />
        <span className="font-mono font-bold text-sm text-orange-600">{formatTime(remainingSeconds)}</span>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            toggleRun();
          }}
          className="p-1 rounded-full hover:bg-slate-100 text-slate-600 transition-colors cursor-pointer"
        >
          {isRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current text-orange-500" />}
        </button>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
          className="p-1 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-900 transition-colors cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        id="rest-timer-modal"
        className="w-full max-w-sm bg-white border border-slate-200 rounded-3xl p-5 shadow-2xl flex flex-col items-center relative overflow-hidden backdrop-blur-2xl transition-colors"
      >
        {/* Progress Background bar */}
        <div 
          className="absolute top-0 left-0 h-1 bg-gradient-to-r from-orange-600 to-amber-500 shadow-xs shadow-orange-500 transition-all duration-300" 
          style={{ width: `${progressPercent}%` }}
        />

        {/* Header Controls */}
        <div className="w-full flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-xl bg-orange-500/15 text-orange-500 border border-orange-500/30">
              <Timer className="w-4 h-4" />
            </div>
            <span className="font-bold text-slate-900 text-xs tracking-widest uppercase">REST STOPWATCH</span>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setSoundOn(!soundOn)}
              className="p-1.5 rounded-xl bg-slate-100 border border-slate-200 text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
              title={soundOn ? 'Sound chime active' : 'Muted'}
            >
              {soundOn ? <Volume2 className="w-4 h-4 text-orange-500" /> : <VolumeX className="w-4 h-4 text-slate-400" />}
            </button>
            <button
              type="button"
              onClick={() => setIsMinimized(true)}
              className="p-1.5 rounded-xl bg-slate-100 border border-slate-200 text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
              title="Minimize"
            >
              <Minimize2 className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-xl bg-slate-100 border border-slate-200 text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
              title="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Circular Display */}
        <div className="relative my-4 flex items-center justify-center">
          <svg className="w-44 h-44 -rotate-90">
            <circle
              cx="88"
              cy="88"
              r="78"
              stroke="currentColor"
              className="text-slate-100"
              strokeWidth="8"
              fill="transparent"
            />
            <circle
              cx="88"
              cy="88"
              r="78"
              stroke={remainingSeconds === 0 ? '#10b981' : '#f97316'}
              strokeWidth="8"
              strokeDasharray={490}
              strokeDashoffset={490 - (490 * progressPercent) / 100}
              strokeLinecap="round"
              fill="transparent"
              className="transition-all duration-500 ease-linear shadow-xs shadow-orange-500"
            />
          </svg>
          <div className="absolute flex flex-col items-center justify-center">
            <span className={`font-mono text-4xl font-black tracking-tight ${remainingSeconds === 0 ? 'text-emerald-500 animate-pulse' : 'text-slate-900'}`}>
              {formatTime(remainingSeconds)}
            </span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mt-1">
              {remainingSeconds === 0 ? 'Ready to Lift!' : isRunning ? 'Resting...' : 'Paused'}
            </span>
          </div>
        </div>

        {/* Quick Adjustment (-15s / +15s) */}
        <div className="flex items-center gap-3 mb-4">
          <button
            type="button"
            onClick={() => adjustTime(-15)}
            className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-xs font-semibold text-slate-700 active:scale-95 transition-all cursor-pointer"
          >
            <Minus className="w-3.5 h-3.5" /> 15s
          </button>
          <button
            type="button"
            onClick={toggleRun}
            className={`px-6 py-2.5 rounded-2xl font-bold text-sm flex items-center gap-2 shadow-md transition-all active:scale-95 cursor-pointer ${
              isRunning 
                ? 'bg-orange-500 hover:bg-orange-600 text-white shadow-orange-500/25' 
                : 'bg-emerald-500 hover:bg-emerald-600 text-white shadow-emerald-500/25'
            }`}
          >
            {isRunning ? (
              <>
                <Pause className="w-4 h-4" /> Pause
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-current" /> {remainingSeconds === 0 ? 'Restart' : 'Resume'}
              </>
            )}
          </button>
          <button
            type="button"
            onClick={() => adjustTime(15)}
            className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-xs font-semibold text-slate-700 active:scale-95 transition-all cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" /> 15s
          </button>
        </div>

        {/* Presets */}
        <div className="w-full flex items-center justify-between gap-1.5 pt-3 border-t border-slate-200">
          {[30, 60, 90, 120, 180].map((sec) => (
            <button
              key={sec}
              type="button"
              onClick={() => startPreset(sec)}
              className={`flex-1 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                totalSeconds === sec && remainingSeconds > 0
                  ? 'bg-orange-500/20 text-orange-600 border border-orange-500/40'
                  : 'bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-600'
              }`}
            >
              {sec < 60 ? `${sec}s` : `${sec / 60}m`}
            </button>
          ))}
          <button
            type="button"
            onClick={resetTimer}
            title="Reset"
            className="p-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-600 hover:text-slate-900 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
