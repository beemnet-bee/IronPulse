import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { DailyLog, BodyMetricEntry, ExerciseLog } from '../types';
import { 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid, 
  PieChart, 
  Pie, 
  Cell, 
  Legend 
} from 'recharts';
import { TrendingUp, Flame, Droplets, Award, Dumbbell, Zap } from 'lucide-react';
import { TOTAL_DAILY_WATER_ML } from '../data/defaultSchedule';

interface AnalyticsViewProps {
  logs: DailyLog[];
  bodyMetrics: BodyMetricEntry[];
  weightUnit: 'kg' | 'lbs';
}

const COLORS = ['#f97316', '#3b82f6', '#10b981', '#ec4899', '#8b5cf6', '#06b6d4', '#ef4444', '#eab308'];

export const AnalyticsView: React.FC<AnalyticsViewProps> = ({
  logs,
  bodyMetrics,
  weightUnit
}) => {
  const [timeRange, setTimeRange] = useState<'7days' | '30days' | 'all'>('30days');

  // Compute Streak & Totals
  const stats = useMemo(() => {
    const sortedLogs = [...logs].sort((a, b) => a.date.localeCompare(b.date));
    let totalWorkouts = 0;
    let totalSetsLogged = 0;
    let totalWaterDrank = 0;
    let totalMealsCompleted = 0;

    sortedLogs.forEach((log) => {
      if (log.morningCompleted || Object.keys(log.exercises || {}).length > 0) totalWorkouts++;
      if (log.eveningCompleted) totalWorkouts++;
      
      Object.values(log.exercises || {}).forEach((exLog) => {
        const typedEx = exLog as ExerciseLog;
        typedEx.sets?.forEach((s) => {
          if (s.completed) totalSetsLogged++;
        });
      });

      totalWaterDrank += log.totalWaterDrankMl || 0;
      Object.values(log.meals || {}).forEach((m) => {
        if (m) totalMealsCompleted++;
      });
    });

    return {
      totalWorkouts,
      totalSetsLogged,
      totalWaterLiters: (totalWaterDrank / 1000).toFixed(1),
      totalMealsCompleted
    };
  }, [logs]);

  // Data for Volume & Workout Consistency Chart
  const volumeChartData = useMemo(() => {
    const daysToShow = timeRange === '7days' ? 7 : timeRange === '30days' ? 30 : 90;
    const now = new Date();
    const result = [];

    for (let i = daysToShow - 1; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().split('T')[0];
      const log = logs.find((l) => l.date === dateStr);

      let setsCount = 0;
      let totalVolumeWeight = 0;
      let workoutScore = 0;

      if (log) {
        if (log.morningCompleted) workoutScore += 50;
        if (log.eveningCompleted) workoutScore += 50;

        Object.values(log.exercises || {}).forEach((exLog) => {
          const typedEx = exLog as ExerciseLog;
          typedEx.sets?.forEach((s) => {
            if (s.completed) {
              setsCount++;
              totalVolumeWeight += (s.weight || 0) * (s.completedReps || 10);
            }
          });
        });
      }

      result.push({
        date: dateStr.slice(5), // MM-DD
        fullDate: dateStr,
        sets: setsCount,
        volume: totalVolumeWeight,
        completion: workoutScore
      });
    }

    return result;
  }, [logs, timeRange]);

  // Data for Body Weight & Measurements Chart
  const bodyChartData = useMemo(() => {
    return bodyMetrics.map((b) => ({
      date: b.date.slice(5),
      weight: b.weightKg,
      bodyFat: b.bodyFatPercentage,
      waist: b.waistCm,
      chest: b.chestCm,
      arms: b.armsCm,
      neck: b.neckCm
    }));
  }, [bodyMetrics]);

  // Data for Muscle Group Work Distribution
  const muscleDistributionData = useMemo(() => {
    const counts: Record<string, number> = {
      Chest: 0,
      Back: 0,
      Biceps: 0,
      Triceps: 0,
      Forearms: 0,
      Shoulders: 0,
      Legs: 0,
      Core: 0,
      Neck: 0
    };

    logs.forEach((log) => {
      Object.keys(log.exercises || {}).forEach((exId) => {
        if (exId.includes('chest') || exId.includes('bench') || exId.includes('fly') || exId.includes('push-up')) counts.Chest++;
        else if (exId.includes('row') || exId.includes('pulldown') || exId.includes('back')) counts.Back++;
        else if (exId.includes('curl') && !exId.includes('wrist') && !exId.includes('leg')) counts.Biceps++;
        else if (exId.includes('tricep') || exId.includes('pushdown')) counts.Triceps++;
        else if (exId.includes('wrist') || exId.includes('hammer') || exId.includes('forearm')) counts.Forearms++;
        else if (exId.includes('press') || exId.includes('lateral') || exId.includes('shoulder')) counts.Shoulders++;
        else if (exId.includes('lunge') || exId.includes('leg') || exId.includes('calf')) counts.Legs++;
        else if (exId.includes('crunch') || exId.includes('coaster') || exId.includes('sit-up') || exId.includes('hanging')) counts.Core++;
        else if (exId.includes('neck') || exId.includes('head')) counts.Neck++;
      });
    });

    return Object.entries(counts)
      .filter(([_, val]) => val > 0)
      .map(([name, value]) => ({ name, value }));
  }, [logs]);

  // Data for Hydration Adherence
  const waterAdherenceData = useMemo(() => {
    const last7 = volumeChartData.slice(-7);
    return last7.map((item) => {
      const log = logs.find((l) => l.date === item.fullDate);
      const drank = log?.totalWaterDrankMl || 0;
      return {
        date: item.date,
        drankLiters: parseFloat((drank / 1000).toFixed(2)),
        targetLiters: parseFloat((TOTAL_DAILY_WATER_ML / 1000).toFixed(2))
      };
    });
  }, [volumeChartData, logs]);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-5 sm:space-y-6"
    >
      {/* Top Banner & Filter */}
      <div className="bg-white border border-slate-200 backdrop-blur-xl rounded-3xl p-5 sm:p-6 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 relative overflow-hidden transition-colors">
        <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-[10px] sm:text-xs font-bold px-3 py-1 rounded-full bg-orange-500/15 text-orange-600 border border-orange-500/30 tracking-[0.15em] uppercase flex items-center gap-1.5 shadow-xs shadow-orange-500/20">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500 shadow-[0_0_6px_#f97316]" />
              Telemetry & Metrics
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            Performance & Progress Analytics
          </h1>
          <p className="text-xs text-slate-600 mt-1">
            Visualize your sets volume, body recomposition, and daily gym adherence.
          </p>
        </div>

        {/* Time range toggle */}
        <div className="flex items-center gap-1 bg-slate-100 p-1.5 rounded-2xl border border-slate-200">
          {(['7days', '30days', 'all'] as const).map((range) => (
            <motion.button
              key={range}
              whileTap={{ scale: 0.93 }}
              type="button"
              onClick={() => setTimeRange(range)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                timeRange === range
                  ? 'bg-orange-500 text-white shadow-md shadow-orange-500/25'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {range === '7days' ? 'Last 7D' : range === '30days' ? 'Last 30D' : 'All Time'}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Summary Stat Metric Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-3.5">
        <motion.div 
          whileHover={{ scale: 1.02 }}
          className="bg-white border border-slate-200 backdrop-blur-xl rounded-3xl p-5 shadow-xs flex flex-col justify-between relative overflow-hidden transition-colors"
        >
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
            <span>Sessions Completed</span>
            <div className="p-1.5 rounded-xl bg-orange-500/15 text-orange-600">
              <Flame className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl sm:text-3xl font-black text-slate-900 mt-3">{stats.totalWorkouts}</p>
          <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider mt-1">Morning + Evening</span>
        </motion.div>

        <motion.div 
          whileHover={{ scale: 1.02 }}
          className="bg-white border border-slate-200 backdrop-blur-xl rounded-3xl p-5 shadow-xs flex flex-col justify-between transition-colors"
        >
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
            <span>Sets Lifted</span>
            <div className="p-1.5 rounded-xl bg-emerald-500/15 text-emerald-600">
              <Dumbbell className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl sm:text-3xl font-black text-slate-900 mt-3">{stats.totalSetsLogged}</p>
          <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider mt-1">Logged sets</span>
        </motion.div>

        <motion.div 
          whileHover={{ scale: 1.02 }}
          className="bg-white border border-slate-200 backdrop-blur-xl rounded-3xl p-5 shadow-xs flex flex-col justify-between transition-colors"
        >
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
            <span>Total Water Drank</span>
            <div className="p-1.5 rounded-xl bg-cyan-500/15 text-cyan-600">
              <Droplets className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl sm:text-3xl font-black text-slate-900 mt-3">{stats.totalWaterLiters} <span className="text-xs font-bold text-slate-500">Liters</span></p>
          <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider mt-1">Scheduled water</span>
        </motion.div>

        <motion.div 
          whileHover={{ scale: 1.02 }}
          className="bg-white border border-slate-200 backdrop-blur-xl rounded-3xl p-5 shadow-xs flex flex-col justify-between transition-colors"
        >
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
            <span>Meals Followed</span>
            <div className="p-1.5 rounded-xl bg-purple-500/15 text-purple-600">
              <Award className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl sm:text-3xl font-black text-slate-900 mt-3">{stats.totalMealsCompleted}</p>
          <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider mt-1">Logged nutrition</span>
        </motion.div>
      </div>

      {/* Chart 1: Sets & Volume Progression */}
      <div className="bg-white border border-slate-200 backdrop-blur-xl rounded-3xl p-5 sm:p-6 shadow-xs space-y-4 transition-colors">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-sm font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-orange-500" />
              Daily Workout Sets Completed
            </h2>
            <p className="text-xs text-slate-600">Total completed working sets per day.</p>
          </div>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={volumeChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
              <XAxis dataKey="date" stroke="#64748b" fontSize={11} tickLine={false} />
              <YAxis stroke="#64748b" fontSize={11} tickLine={false} allowDecimals={false} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', color: '#0f172a', borderRadius: '16px', fontSize: '12px', boxShadow: '0 10px 25px rgba(0,0,0,0.08)' }}
                itemStyle={{ color: '#ea580c', fontWeight: 'bold' }}
              />
              <Bar dataKey="sets" fill="#f97316" radius={[6, 6, 0, 0]} name="Completed Sets" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Chart 2: Body Weight & Tape Metric Trend */}
      <div className="bg-white border border-slate-200 backdrop-blur-xl rounded-3xl p-5 sm:p-6 shadow-xs space-y-4 transition-colors">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-sm font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-cyan-500" />
              Body Weight & Circumference Progression
            </h2>
            <p className="text-xs text-slate-600">Weigh-in curves and measurement trends.</p>
          </div>
        </div>

        {bodyChartData.length < 2 ? (
          <div className="py-12 text-center text-slate-500 text-xs border border-dashed border-slate-200 rounded-2xl">
            Log at least 2 body weight entries in the Body Tracker tab to generate your trend curve!
          </div>
        ) : (
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={bodyChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="date" stroke="#64748b" fontSize={11} tickLine={false} />
                <YAxis stroke="#64748b" fontSize={11} tickLine={false} domain={['auto', 'auto']} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', color: '#0f172a', borderRadius: '16px', fontSize: '12px', boxShadow: '0 10px 25px rgba(0,0,0,0.08)' }}
                />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Line type="monotone" dataKey="weight" stroke="#f97316" strokeWidth={3} dot={{ r: 4, fill: '#f97316' }} name={`Weight (${weightUnit})`} />
                <Line type="monotone" dataKey="waist" stroke="#a855f7" strokeWidth={2} dot={{ r: 3, fill: '#a855f7' }} name="Waist (cm)" />
                <Line type="monotone" dataKey="chest" stroke="#3b82f6" strokeWidth={2} dot={{ r: 3, fill: '#3b82f6' }} name="Chest (cm)" />
                <Line type="monotone" dataKey="arms" stroke="#10b981" strokeWidth={2} dot={{ r: 3, fill: '#10b981' }} name="Arms (cm)" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      {/* Chart 3 & 4 Grid: Muscle Distribution & Hydration Tracking */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Muscle Distribution */}
        <div className="bg-white border border-slate-200 backdrop-blur-xl rounded-3xl p-5 shadow-xs space-y-3 transition-colors">
          <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
            <Zap className="w-4 h-4 text-emerald-500" />
            Muscle Volume Distribution
          </h3>
          <p className="text-xs text-slate-600">Total exercises logged across muscle groups.</p>

          {muscleDistributionData.length === 0 ? (
            <div className="py-12 text-center text-slate-400 text-xs">
              No exercise logs recorded yet. Start your morning routine!
            </div>
          ) : (
            <div className="h-56 w-full flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={muscleDistributionData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={75}
                    label={(entry) => `${entry.name}`}
                  >
                    {muscleDistributionData.map((_, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', color: '#0f172a', borderRadius: '16px', fontSize: '12px', boxShadow: '0 10px 25px rgba(0,0,0,0.08)' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        {/* 7-Day Water Adherence */}
        <div className="bg-white border border-slate-200 backdrop-blur-xl rounded-3xl p-5 shadow-xs space-y-3 transition-colors">
          <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
            <Droplets className="w-4 h-4 text-cyan-500" />
            7-Day Hydration Tracking (Liters)
          </h3>
          <p className="text-xs text-slate-600">Daily water target adherence.</p>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={waterAdherenceData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="date" stroke="#64748b" fontSize={11} tickLine={false} />
                <YAxis stroke="#64748b" fontSize={11} tickLine={false} />
                <Tooltip contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', color: '#0f172a', borderRadius: '16px', fontSize: '12px', boxShadow: '0 10px 25px rgba(0,0,0,0.08)' }} />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Bar dataKey="drankLiters" fill="#06b6d4" radius={[6, 6, 0, 0]} name="Drank (L)" />
                <Bar dataKey="targetLiters" fill="#cbd5e1" radius={[6, 6, 0, 0]} name="Target (L)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
