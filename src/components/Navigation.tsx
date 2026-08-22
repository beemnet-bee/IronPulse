import React from 'react';
import { motion } from 'motion/react';
import { 
  CheckSquare, 
  CalendarDays, 
  Dumbbell, 
  Scale, 
  BarChart3 
} from 'lucide-react';

export type TabType = 'today' | 'weekly' | 'exercises' | 'body' | 'analytics';

interface NavigationProps {
  activeTab: TabType;
  onChangeTab: (tab: TabType) => void;
}

export const Navigation: React.FC<NavigationProps> = ({ activeTab, onChangeTab }) => {
  const navItems: { id: TabType; label: string; icon: React.FC<{ className?: string }> }[] = [
    { id: 'today', label: 'Today', icon: CheckSquare },
    { id: 'weekly', label: 'Week Plan', icon: CalendarDays },
    { id: 'exercises', label: 'Vault', icon: Dumbbell },
    { id: 'body', label: 'Body', icon: Scale },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  ];

  return (
    <nav className="fixed bottom-3 sm:bottom-5 left-3 sm:left-4 right-3 sm:right-4 z-40 max-w-md sm:max-w-lg mx-auto">
      <div className="bg-white/95 backdrop-blur-2xl border border-slate-200/90 rounded-full px-2 py-1 sm:px-2.5 sm:py-1.5 shadow-xl shadow-slate-300/40 flex items-center justify-around">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <motion.button
              key={item.id}
              id={`nav-btn-${item.id}`}
              type="button"
              whileTap={{ scale: 0.9 }}
              whileHover={{ scale: 1.05 }}
              onClick={() => onChangeTab(item.id)}
              className={`relative flex flex-col items-center justify-center py-1 px-2.5 sm:px-3.5 rounded-full transition-colors cursor-pointer ${
                isActive
                  ? 'text-orange-600 font-bold'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              <div className={`p-1.5 rounded-2xl transition-all duration-200 ${
                isActive ? 'bg-orange-500/15 text-orange-600 shadow-xs shadow-orange-500/20' : 'text-slate-500'
              }`}>
                <Icon className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
              </div>
              <span className="text-[9px] sm:text-[10px] tracking-tight font-semibold mt-0.5">
                {item.label}
              </span>
              {isActive && (
                <motion.span 
                  layoutId="nav-active-pill"
                  className="w-1.5 h-1.5 rounded-full bg-orange-500 shadow-[0_0_6px_#f97316] absolute -bottom-0.5" 
                />
              )}
            </motion.button>
          );
        })}
      </div>
    </nav>
  );
};
