import React, { useState, useEffect, useCallback } from 'react';
import { 
  AppSettings, 
  BodyMetricEntry, 
  DailyLog, 
  DailyScheduleTemplate, 
  DayOfWeek, 
  ExerciseDefinition, 
  ExerciseLog, 
  MealItem, 
  WaterScheduleItem 
} from './types';
import { StorageService } from './services/storage';
import { WEEKLY_SCHEDULE, EXERCISES_LIBRARY, DEFAULT_MEALS, DEFAULT_WATER_SCHEDULE } from './data/defaultSchedule';
import { SoundService, NotificationService } from './services/audioNotifications';

import { SplashScreen } from './components/SplashScreen';
import { Header } from './components/Header';
import { Navigation, TabType } from './components/Navigation';
import { TodayDashboard } from './components/TodayDashboard';
import { WeeklyScheduleView } from './components/WeeklyScheduleView';
import { ExerciseBrowser } from './components/ExerciseBrowser';
import { BodyDataLogger } from './components/BodyDataLogger';
import { AnalyticsView } from './components/AnalyticsView';
import { ActiveWorkoutModal } from './components/ActiveWorkoutModal';
import { ExerciseDetailModal } from './components/ExerciseDetailModal';
import { RestTimerFloating } from './components/RestTimerFloating';
import { SettingsModal } from './components/SettingsModal';
import { EditScheduleModal } from './components/EditScheduleModal';
import { EditNutritionModal } from './components/EditNutritionModal';
import { EditExerciseModal } from './components/EditExerciseModal';
import { PWAInstallModal } from './components/PWAInstallModal';

function getDayOfWeek(dateString: string): DayOfWeek {
  const d = new Date(dateString + 'T12:00:00');
  const days: DayOfWeek[] = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  return days[d.getDay()];
}

function getTodayString(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [activeTab, setActiveTab] = useState<TabType>('today');
  const [currentDate, setCurrentDate] = useState<string>(getTodayString());
  
  // Dynamic editable schedules & data
  const [weeklySchedule, setWeeklySchedule] = useState<Record<string, DailyScheduleTemplate>>(WEEKLY_SCHEDULE);
  const [mealsSchedule, setMealsSchedule] = useState<MealItem[]>(DEFAULT_MEALS);
  const [waterSchedule, setWaterSchedule] = useState<WaterScheduleItem[]>(DEFAULT_WATER_SCHEDULE);
  const [exerciseLibrary, setExerciseLibrary] = useState<Record<string, ExerciseDefinition>>(EXERCISES_LIBRARY);

  // Daily log and user data state
  const [dailyLog, setDailyLog] = useState<DailyLog>({
    date: getTodayString(),
    morningCompleted: false,
    eveningCompleted: false,
    exercises: {},
    meals: {},
    waterLogs: {},
    totalWaterDrankMl: 0
  });
  const [allLogs, setAllLogs] = useState<DailyLog[]>([]);
  const [bodyMetrics, setBodyMetrics] = useState<BodyMetricEntry[]>([]);
  const [customExerciseData, setCustomExerciseData] = useState<Record<string, { customImageUrl?: string; customNotes?: string }>>({});
  const [settings, setSettings] = useState<AppSettings>({
    darkMode: false,
    unit: 'kg',
    soundEnabled: true,
    notificationsEnabled: false,
    restTimerDuration: 60,
    reminderTimes: {
      potatoMeal: '05:15',
      morningWorkout: '06:00',
      water1: '07:00',
      eggMeal: '08:15',
      water2: '09:00',
      water3: '10:00',
      water4: '15:00',
      beansMeal: '18:15',
      water5: '19:00',
      water6: '20:00',
      eveningWorkout: '20:00'
    }
  });

  // Modals & Active Workout
  const [activeSessionType, setActiveSessionType] = useState<'morning' | 'evening' | null>(null);
  const [selectedExerciseDetail, setSelectedExerciseDetail] = useState<ExerciseDefinition | null>(null);
  const [isRestTimerOpen, setIsRestTimerOpen] = useState(false);
  const [restTimerSeconds, setRestTimerSeconds] = useState(60);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isPWAInstallOpen, setIsPWAInstallOpen] = useState(false);
  const [isPWAInstalled, setIsPWAInstalled] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return window.matchMedia('(display-mode: standalone)').matches || (window.navigator as any).standalone === true;
    }
    return false;
  });

  useEffect(() => {
    const handleAppInstalled = () => setIsPWAInstalled(true);
    window.addEventListener('appinstalled', handleAppInstalled);
    return () => window.removeEventListener('appinstalled', handleAppInstalled);
  }, []);

  // Edit Modals
  const [isEditScheduleOpen, setIsEditScheduleOpen] = useState(false);
  const [editingDay, setEditingDay] = useState<DayOfWeek>('Monday');
  const [isEditNutritionOpen, setIsEditNutritionOpen] = useState(false);
  const [editNutritionTab, setEditNutritionTab] = useState<'meals' | 'water'>('meals');
  const [isEditExerciseOpen, setIsEditExerciseOpen] = useState(false);
  const [editingExercise, setEditingExercise] = useState<ExerciseDefinition | null>(null);

  // Load initial data from offline local database
  const loadAllData = useCallback(async () => {
    try {
      const [savedSettings, logs, body, customEx, savedSchedule, savedMeals, savedWater, savedExLib] = await Promise.all([
        StorageService.getSettings(),
        StorageService.getAllDailyLogs(),
        StorageService.getBodyMetrics(),
        StorageService.getCustomExerciseData(),
        StorageService.getWeeklySchedule(),
        StorageService.getMealsSchedule(),
        StorageService.getWaterSchedule(),
        StorageService.getExerciseLibrary()
      ]);

      if (savedSettings) setSettings(savedSettings);
      if (logs) setAllLogs(logs);
      if (body) setBodyMetrics(body);
      if (customEx) setCustomExerciseData(customEx);
      if (savedSchedule) setWeeklySchedule(savedSchedule);
      if (savedMeals) setMealsSchedule(savedMeals);
      if (savedWater) setWaterSchedule(savedWater);
      if (savedExLib) setExerciseLibrary(savedExLib);

      const todayLog = await StorageService.getDailyLog(currentDate);
      if (todayLog) setDailyLog(todayLog);
    } catch (err) {
      console.warn('Initial data load warning', err);
    }
  }, [currentDate]);

  useEffect(() => {
    loadAllData();
  }, [loadAllData]);

  // Load daily log when date changes
  useEffect(() => {
    StorageService.getDailyLog(currentDate).then((log) => {
      setDailyLog(log);
    });
  }, [currentDate]);

  // Service Worker Registration for PWA Offline Caching
  useEffect(() => {
    if ('serviceWorker' in navigator && window.location.protocol.startsWith('http')) {
      navigator.serviceWorker.register('/sw.js').catch(() => {
        // Safe ignore in restricted container
      });
    }
  }, []);

  // Sync dark theme class on document element
  useEffect(() => {
    if (settings.darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [settings.darkMode]);

  // Reminder Interval Check (Every 1 minute)
  useEffect(() => {
    const interval = setInterval(() => {
      if (!settings.notificationsEnabled) return;
      const now = new Date();
      const currentHours = String(now.getHours()).padStart(2, '0');
      const currentMinutes = String(now.getMinutes()).padStart(2, '0');
      const timeStr = `${currentHours}:${currentMinutes}`;

      const { reminderTimes } = settings;
      if (timeStr === reminderTimes.potatoMeal) {
        NotificationService.sendNotification('Meal Reminder: Boiled Potato', { body: 'Time for 1 x Peeled Boiled Potato (5AM - 6AM).' });
        if (settings.soundEnabled) SoundService.playReminderChime();
      } else if (timeStr === reminderTimes.morningWorkout) {
        NotificationService.sendNotification('Morning Gym Time!', { body: '6AM - 7AM Morning Workout Session starting now!' });
        if (settings.soundEnabled) SoundService.playReminderChime();
      } else if (timeStr === reminderTimes.eggMeal) {
        NotificationService.sendNotification('Meal Reminder: Boiled Egg Whites', { body: 'Time for 5 x Egg Whites (8AM - 9AM).' });
        if (settings.soundEnabled) SoundService.playReminderChime();
      } else if (timeStr === reminderTimes.beansMeal) {
        NotificationService.sendNotification('Meal Reminder: Boiled Beans', { body: 'Time for 1 Cup Boiled Beans (6PM - 7PM).' });
        if (settings.soundEnabled) SoundService.playReminderChime();
      } else if (timeStr === reminderTimes.eveningWorkout) {
        NotificationService.sendNotification('Evening Calisthenics Routine', { body: '8PM - 9PM: Push-ups, Hanging Legs, Sit-ups!' });
        if (settings.soundEnabled) SoundService.playReminderChime();
      } else if ([reminderTimes.water1, reminderTimes.water2, reminderTimes.water3, reminderTimes.water4, reminderTimes.water5, reminderTimes.water6].includes(timeStr)) {
        NotificationService.sendNotification('Hydration Reminder', { body: 'Time to drink your scheduled water intake!' });
        if (settings.soundEnabled) SoundService.playReminderChime();
      }
    }, 60000);

    return () => clearInterval(interval);
  }, [settings]);

  // Date Navigation handlers
  const handleDateChange = (deltaDays: number) => {
    const d = new Date(currentDate + 'T12:00:00');
    d.setDate(d.getDate() + deltaDays);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    setCurrentDate(`${year}-${month}-${day}`);
  };

  const handleSetToday = () => {
    setCurrentDate(getTodayString());
  };

  // Day selection from weekly view
  const handleSelectDayFromWeek = (day: DayOfWeek) => {
    const now = new Date();
    const currentDayIndex = now.getDay();
    const daysArr: DayOfWeek[] = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const targetDayIndex = daysArr.indexOf(day);
    const diff = targetDayIndex - currentDayIndex;
    
    const targetDate = new Date(now);
    targetDate.setDate(now.getDate() + diff);
    
    const year = targetDate.getFullYear();
    const month = String(targetDate.getMonth() + 1).padStart(2, '0');
    const dStr = String(targetDate.getDate()).padStart(2, '0');
    
    setCurrentDate(`${year}-${month}-${dStr}`);
    setActiveTab('today');
  };

  // Daily Log update handler
  const handleUpdateDailyLog = async (newLog: DailyLog) => {
    setDailyLog(newLog);
    await StorageService.saveDailyLog(newLog);
    
    setAllLogs((prev) => {
      const idx = prev.findIndex((l) => l.date === newLog.date);
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx] = newLog;
        return copy;
      }
      return [...prev, newLog];
    });
  };

  // Exercise log updater
  const handleUpdateExerciseLog = (exerciseId: string, log: ExerciseLog) => {
    const updatedExercises = {
      ...dailyLog.exercises,
      [exerciseId]: log
    };
    handleUpdateDailyLog({
      ...dailyLog,
      exercises: updatedExercises
    });
  };

  // Session complete handler
  const handleCompleteSession = (type: 'morning' | 'evening') => {
    if (type === 'morning') {
      handleUpdateDailyLog({
        ...dailyLog,
        morningCompleted: true
      });
    } else {
      handleUpdateDailyLog({
        ...dailyLog,
        eveningCompleted: true
      });
    }
  };

  // Body metric entry handler
  const handleSaveBodyMetric = async (entry: BodyMetricEntry) => {
    await StorageService.saveBodyMetric(entry);
    const list = await StorageService.getBodyMetrics();
    setBodyMetrics(list);
  };

  const handleDeleteBodyMetric = async (id: string) => {
    await StorageService.deleteBodyMetric(id);
    const list = await StorageService.getBodyMetrics();
    setBodyMetrics(list);
  };

  // Custom Exercise Image & Notes handler
  const handleSaveCustomImage = async (exerciseId: string, url: string) => {
    await StorageService.saveCustomExerciseData(exerciseId, { customImageUrl: url });
    const updated = await StorageService.getCustomExerciseData();
    setCustomExerciseData(updated);

    if (exerciseLibrary[exerciseId]) {
      const updatedEx = { ...exerciseLibrary[exerciseId], customImageUrl: url };
      const updatedLib = { ...exerciseLibrary, [exerciseId]: updatedEx };
      setExerciseLibrary(updatedLib);
      await StorageService.saveExerciseLibrary(updatedLib);
    }

    if (selectedExerciseDetail && selectedExerciseDetail.id === exerciseId) {
      setSelectedExerciseDetail({
        ...selectedExerciseDetail,
        customImageUrl: url
      });
    }
  };

  // Settings update handler
  const handleUpdateSettings = async (newSettings: AppSettings) => {
    setSettings(newSettings);
    await StorageService.saveSettings(newSettings);
  };

  // Rest timer triggers
  const handleOpenRestTimer = (secs?: number) => {
    setRestTimerSeconds(secs || settings.restTimerDuration || 60);
    setIsRestTimerOpen(true);
  };

  // Schedule & Nutrition Editing Handlers
  const handleOpenEditSchedule = (day: DayOfWeek) => {
    setEditingDay(day);
    setIsEditScheduleOpen(true);
  };

  const handleSaveScheduleDay = async (updatedDaySchedule: DailyScheduleTemplate) => {
    const updated = {
      ...weeklySchedule,
      [updatedDaySchedule.day]: updatedDaySchedule
    };
    setWeeklySchedule(updated);
    await StorageService.saveWeeklySchedule(updated);
  };

  const handleResetScheduleDefaults = async () => {
    setWeeklySchedule(WEEKLY_SCHEDULE);
    await StorageService.saveWeeklySchedule(WEEKLY_SCHEDULE);
  };

  const handleSaveNutrition = async (meals: MealItem[], water: WaterScheduleItem[]) => {
    setMealsSchedule(meals);
    setWaterSchedule(water);
    await StorageService.saveMealsSchedule(meals);
    await StorageService.saveWaterSchedule(water);
  };

  const handleResetNutritionDefaults = async () => {
    setMealsSchedule(DEFAULT_MEALS);
    setWaterSchedule(DEFAULT_WATER_SCHEDULE);
    await StorageService.saveMealsSchedule(DEFAULT_MEALS);
    await StorageService.saveWaterSchedule(DEFAULT_WATER_SCHEDULE);
  };

  const handleSaveExercise = async (ex: ExerciseDefinition) => {
    const updated = {
      ...exerciseLibrary,
      [ex.id]: ex
    };
    setExerciseLibrary(updated);
    await StorageService.saveExerciseLibrary(updated);
    if (selectedExerciseDetail?.id === ex.id) {
      setSelectedExerciseDetail(ex);
    }
  };

  const handleDeleteExercise = async (exerciseId: string) => {
    const copy = { ...exerciseLibrary };
    delete copy[exerciseId];
    setExerciseLibrary(copy);
    await StorageService.saveExerciseLibrary(copy);
    if (selectedExerciseDetail?.id === exerciseId) {
      setSelectedExerciseDetail(null);
    }
  };

  const handleOpenCreateExercise = () => {
    setEditingExercise(null);
    setIsEditExerciseOpen(true);
  };

  const handleOpenEditExercise = (ex: ExerciseDefinition) => {
    setEditingExercise(ex);
    setIsEditExerciseOpen(true);
  };

  const selectedDay = getDayOfWeek(currentDate);
  const currentSchedule = weeklySchedule[selectedDay] || {
    day: selectedDay,
    morningWorkout: null,
    eveningWorkout: {
      title: 'Evening Routine',
      timeWindow: '8PM - 9PM',
      focus: 'Calisthenics & Core',
      exercises: []
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans relative overflow-x-hidden">
      {/* Splash Screen */}
      {showSplash && <SplashScreen onFinish={() => setShowSplash(false)} />}

      {/* Sticky Header */}
      <Header
        currentDate={currentDate}
        selectedDay={selectedDay}
        onDateChange={handleDateChange}
        onSetToday={handleSetToday}
        onOpenRestTimer={() => handleOpenRestTimer(settings.restTimerDuration)}
        onOpenSettings={() => setIsSettingsOpen(true)}
        onOpenPWAInstall={() => setIsPWAInstallOpen(true)}
        isPWAInstalled={isPWAInstalled}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-6xl w-full mx-auto p-3.5 sm:p-6 pb-28 space-y-6 relative z-10">
        {activeTab === 'today' && (
          <TodayDashboard
            currentDate={currentDate}
            selectedDay={selectedDay}
            schedule={currentSchedule}
            mealsSchedule={mealsSchedule}
            waterSchedule={waterSchedule}
            exerciseLibrary={exerciseLibrary}
            dailyLog={dailyLog}
            onUpdateDailyLog={handleUpdateDailyLog}
            onStartActiveSession={(type) => setActiveSessionType(type)}
            onSelectExerciseDetail={(ex) => setSelectedExerciseDetail(ex)}
            onOpenRestTimer={handleOpenRestTimer}
            onOpenEditSchedule={() => handleOpenEditSchedule(selectedDay)}
            onOpenEditNutrition={(tab) => {
              setEditNutritionTab(tab || 'meals');
              setIsEditNutritionOpen(true);
            }}
            weightUnit={settings.unit}
            soundEnabled={settings.soundEnabled}
          />
        )}

        {activeTab === 'weekly' && (
          <WeeklyScheduleView
            currentDay={selectedDay}
            weeklySchedule={weeklySchedule}
            exerciseLibrary={exerciseLibrary}
            onSelectDay={handleSelectDayFromWeek}
            onSelectExercise={(ex) => setSelectedExerciseDetail(ex)}
            onEditDaySchedule={handleOpenEditSchedule}
          />
        )}

        {activeTab === 'exercises' && (
          <ExerciseBrowser
            exerciseLibrary={exerciseLibrary}
            weeklySchedule={weeklySchedule}
            onSelectExercise={(ex) => setSelectedExerciseDetail(ex)}
            onOpenCreateExercise={handleOpenCreateExercise}
            onOpenEditExercise={handleOpenEditExercise}
            customData={customExerciseData}
          />
        )}

        {activeTab === 'body' && (
          <BodyDataLogger
            entries={bodyMetrics}
            currentDate={currentDate}
            unit={settings.unit}
            onSaveEntry={handleSaveBodyMetric}
            onDeleteEntry={handleDeleteBodyMetric}
          />
        )}

        {activeTab === 'analytics' && (
          <AnalyticsView
            logs={allLogs}
            bodyMetrics={bodyMetrics}
            weightUnit={settings.unit}
          />
        )}
      </main>

      {/* Floating Rest Stopwatch */}
      <RestTimerFloating
        initialSeconds={restTimerSeconds}
        isOpen={isRestTimerOpen}
        onClose={() => setIsRestTimerOpen(false)}
        soundEnabled={settings.soundEnabled}
      />

      {/* Active Workout Focus Modal */}
      {activeSessionType && (
        <ActiveWorkoutModal
          isOpen={true}
          onClose={() => setActiveSessionType(null)}
          sessionTemplate={
            activeSessionType === 'morning' && currentSchedule.morningWorkout
              ? currentSchedule.morningWorkout
              : currentSchedule.eveningWorkout
          }
          sessionType={activeSessionType}
          date={currentDate}
          exerciseLibrary={exerciseLibrary}
          exerciseLogs={dailyLog.exercises}
          onUpdateExerciseLog={handleUpdateExerciseLog}
          onCompleteSession={handleCompleteSession}
          onOpenRestTimer={handleOpenRestTimer}
          onSaveCustomImage={handleSaveCustomImage}
          customData={customExerciseData}
          weightUnit={settings.unit}
          soundEnabled={settings.soundEnabled}
          defaultRestSecs={settings.restTimerDuration}
        />
      )}

      {/* Exercise Detail & How-To Modal */}
      <ExerciseDetailModal
        exercise={
          selectedExerciseDetail
            ? {
                ...selectedExerciseDetail,
                customImageUrl:
                  customExerciseData[selectedExerciseDetail.id]?.customImageUrl ||
                  selectedExerciseDetail.customImageUrl ||
                  selectedExerciseDetail.imageUrl
              }
            : null
        }
        isOpen={!!selectedExerciseDetail}
        onClose={() => setSelectedExerciseDetail(null)}
        onSaveCustomImage={handleSaveCustomImage}
        onOpenTimer={() => handleOpenRestTimer(settings.restTimerDuration)}
        onOpenEditExercise={handleOpenEditExercise}
        weightUnit={settings.unit}
      />

      {/* Edit Workout Routine Modal */}
      <EditScheduleModal
        isOpen={isEditScheduleOpen}
        onClose={() => setIsEditScheduleOpen(false)}
        day={editingDay}
        schedule={weeklySchedule[editingDay] || currentSchedule}
        exerciseLibrary={exerciseLibrary}
        onSaveDaySchedule={(_, updated) => handleSaveScheduleDay(updated)}
        onResetDaySchedule={() => handleResetScheduleDefaults()}
        onOpenCreateExercise={handleOpenCreateExercise}
      />

      {/* Edit Nutrition Schedule Modal */}
      <EditNutritionModal
        isOpen={isEditNutritionOpen}
        onClose={() => setIsEditNutritionOpen(false)}
        initialTab={editNutritionTab}
        meals={mealsSchedule}
        waterSlots={waterSchedule}
        currentMeals={mealsSchedule}
        currentWater={waterSchedule}
        onSaveNutrition={handleSaveNutrition}
        onSaveMeals={(meals) => handleSaveNutrition(meals, waterSchedule)}
        onSaveWater={(water) => handleSaveNutrition(mealsSchedule, water)}
        onResetToDefaults={handleResetNutritionDefaults}
      />

      {/* Edit or Create Exercise Modal */}
      <EditExerciseModal
        isOpen={isEditExerciseOpen}
        onClose={() => setIsEditExerciseOpen(false)}
        exerciseToEdit={editingExercise}
        onSaveExercise={handleSaveExercise}
        onDeleteExercise={handleDeleteExercise}
      />

      {/* Settings & Offline Backup Modal */}
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        settings={settings}
        onUpdateSettings={handleUpdateSettings}
        onDataImported={loadAllData}
      />

      {/* PWA Install Modal */}
      <PWAInstallModal
        isOpen={isPWAInstallOpen}
        onClose={() => setIsPWAInstallOpen(false)}
      />

      {/* Fixed Bottom Navigation Bar */}
      <Navigation
        activeTab={activeTab}
        onChangeTab={(tab) => setActiveTab(tab)}
      />
    </div>
  );
}
