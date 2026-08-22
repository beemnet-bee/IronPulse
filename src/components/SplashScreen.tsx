import React, { useEffect, useState } from 'react';
import { Dumbbell, Flame } from 'lucide-react';

interface SplashScreenProps {
  onFinish: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onFinish }) => {
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setFading(true);
      setTimeout(onFinish, 600);
    }, 1200);

    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-50 text-slate-900 transition-opacity duration-600 ${
      fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
    }`}>
      {/* Background ambient glow */}
      <div className="absolute w-[500px] h-[500px] rounded-full bg-orange-500/10 blur-[120px] pointer-events-none" />
      <div className="absolute w-72 h-72 rounded-full bg-amber-500/10 blur-[100px] pointer-events-none translate-y-24" />

      <div className="relative flex flex-col items-center space-y-5 text-center p-6">
        {/* Animated Icon Badge */}
        <div className="relative">
          <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-orange-600 to-orange-400 p-0.5 shadow-xl shadow-orange-500/25 flex items-center justify-center animate-bounce">
            <div className="w-full h-full bg-white rounded-[22px] flex items-center justify-center">
              <Dumbbell className="w-9 h-9 text-orange-500" />
            </div>
          </div>
          <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-orange-500 flex items-center justify-center shadow-md shadow-orange-500/40">
            <Flame className="w-3.5 h-3.5 text-white fill-current" />
          </div>
        </div>

        <div>
          <h1 className="text-3xl font-black tracking-wider text-slate-900">
            IRON<span className="text-orange-500">PULSE</span>
          </h1>
          <p className="text-[11px] font-bold tracking-[0.25em] text-slate-500 uppercase mt-1">
            Workout & Meal Tracker
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs text-orange-600 font-bold pt-4 px-4 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 shadow-xs">
          <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-ping" />
          <span>INITIALIZING OFFLINE SYSTEM</span>
        </div>
      </div>
    </div>
  );
};
