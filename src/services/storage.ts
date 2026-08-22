import { AppSettings, BodyMetricEntry, DailyLog, DailyScheduleTemplate, MealItemTemplate, ExerciseDefinition } from '../types';
import { WEEKLY_SCHEDULE, DAILY_MEALS_SCHEDULE, DAILY_WATER_SCHEDULE, EXERCISES_LIBRARY } from '../data/defaultSchedule';

const DB_NAME = 'WorkoutMealTrackerDB';
const DB_VERSION = 1;
const STORE_LOGS = 'daily_logs';
const STORE_BODY = 'body_metrics';
const STORE_SETTINGS = 'settings';
const STORE_CUSTOM_EXERCISES = 'custom_exercises';

const DEFAULT_SETTINGS: AppSettings = {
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
    eveningWorkout: '20:00',
  }
};

function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (!window.indexedDB) {
      reject(new Error('IndexedDB not supported'));
      return;
    }
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result;
      if (!db.objectStoreNames.contains(STORE_LOGS)) {
        db.createObjectStore(STORE_LOGS, { keyPath: 'date' });
      }
      if (!db.objectStoreNames.contains(STORE_BODY)) {
        db.createObjectStore(STORE_BODY, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(STORE_SETTINGS)) {
        db.createObjectStore(STORE_SETTINGS, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(STORE_CUSTOM_EXERCISES)) {
        db.createObjectStore(STORE_CUSTOM_EXERCISES, { keyPath: 'id' });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

// Local Storage Fallback helpers
function getLocal<T>(key: string, defaultVal: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : defaultVal;
  } catch {
    return defaultVal;
  }
}

function setLocal<T>(key: string, val: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch (e) {
    console.error('LocalStorage write error', e);
  }
}

export const StorageService = {
  async getDailyLog(date: string): Promise<DailyLog> {
    try {
      const db = await openDB();
      return new Promise((resolve) => {
        const tx = db.transaction(STORE_LOGS, 'readonly');
        const store = tx.objectStore(STORE_LOGS);
        const req = store.get(date);
        req.onsuccess = () => {
          if (req.result) {
            resolve(req.result);
          } else {
            // Check localStorage or create default
            const fallback = getLocal<DailyLog | null>(`log_${date}`, null);
            if (fallback) {
              resolve(fallback);
            } else {
              resolve({
                date,
                morningCompleted: false,
                eveningCompleted: false,
                exercises: {},
                meals: {},
                waterLogs: {},
                totalWaterDrankMl: 0
              });
            }
          }
        };
        req.onerror = () => {
          const fallback = getLocal<DailyLog>(`log_${date}`, {
            date,
            morningCompleted: false,
            eveningCompleted: false,
            exercises: {},
            meals: {},
            waterLogs: {},
            totalWaterDrankMl: 0
          });
          resolve(fallback);
        };
      });
    } catch {
      return getLocal<DailyLog>(`log_${date}`, {
        date,
        morningCompleted: false,
        eveningCompleted: false,
        exercises: {},
        meals: {},
        waterLogs: {},
        totalWaterDrankMl: 0
      });
    }
  },

  async saveDailyLog(log: DailyLog): Promise<void> {
    setLocal(`log_${log.date}`, log);
    try {
      const db = await openDB();
      return new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_LOGS, 'readwrite');
        const store = tx.objectStore(STORE_LOGS);
        const req = store.put(log);
        req.onsuccess = () => resolve();
        req.onerror = () => reject(req.error);
      });
    } catch (e) {
      console.warn('Saved to localStorage fallback', e);
    }
  },

  async getAllDailyLogs(): Promise<DailyLog[]> {
    try {
      const db = await openDB();
      return new Promise((resolve) => {
        const tx = db.transaction(STORE_LOGS, 'readonly');
        const store = tx.objectStore(STORE_LOGS);
        const req = store.getAll();
        req.onsuccess = () => {
          if (req.result && req.result.length > 0) {
            resolve(req.result);
          } else {
            // Gather from localStorage keys starting with log_
            const logs: DailyLog[] = [];
            for (let i = 0; i < localStorage.length; i++) {
              const key = localStorage.key(i);
              if (key && key.startsWith('log_')) {
                try {
                  const val = JSON.parse(localStorage.getItem(key) || '');
                  if (val && val.date) logs.push(val);
                } catch {
                  // ignore
                }
              }
            }
            resolve(logs);
          }
        };
        req.onerror = () => resolve([]);
      });
    } catch {
      const logs: DailyLog[] = [];
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.startsWith('log_')) {
          try {
            const val = JSON.parse(localStorage.getItem(key) || '');
            if (val && val.date) logs.push(val);
          } catch {
            // ignore
          }
        }
      }
      return logs;
    }
  },

  async getBodyMetrics(): Promise<BodyMetricEntry[]> {
    try {
      const db = await openDB();
      return new Promise((resolve) => {
        const tx = db.transaction(STORE_BODY, 'readonly');
        const store = tx.objectStore(STORE_BODY);
        const req = store.getAll();
        req.onsuccess = () => {
          const list = (req.result || []) as BodyMetricEntry[];
          list.sort((a, b) => a.date.localeCompare(b.date));
          resolve(list);
        };
        req.onerror = () => resolve(getLocal<BodyMetricEntry[]>('body_metrics_list', []));
      });
    } catch {
      return getLocal<BodyMetricEntry[]>('body_metrics_list', []);
    }
  },

  async saveBodyMetric(entry: BodyMetricEntry): Promise<void> {
    const current = getLocal<BodyMetricEntry[]>('body_metrics_list', []);
    const updated = [...current.filter(e => e.id !== entry.id && e.date !== entry.date), entry];
    setLocal('body_metrics_list', updated);
    try {
      const db = await openDB();
      const tx = db.transaction(STORE_BODY, 'readwrite');
      tx.objectStore(STORE_BODY).put(entry);
    } catch (e) {
      console.warn('Body metric saved to localStorage', e);
    }
  },

  async deleteBodyMetric(id: string): Promise<void> {
    const current = getLocal<BodyMetricEntry[]>('body_metrics_list', []);
    setLocal('body_metrics_list', current.filter(e => e.id !== id));
    try {
      const db = await openDB();
      const tx = db.transaction(STORE_BODY, 'readwrite');
      tx.objectStore(STORE_BODY).delete(id);
    } catch {
      // ignore
    }
  },

  async getSettings(): Promise<AppSettings> {
    try {
      const db = await openDB();
      return new Promise((resolve) => {
        const tx = db.transaction(STORE_SETTINGS, 'readonly');
        const store = tx.objectStore(STORE_SETTINGS);
        const req = store.get('app_config');
        req.onsuccess = () => {
          if (req.result && req.result.config) {
            resolve({ ...DEFAULT_SETTINGS, ...req.result.config });
          } else {
            resolve(getLocal<AppSettings>('app_settings', DEFAULT_SETTINGS));
          }
        };
        req.onerror = () => resolve(getLocal<AppSettings>('app_settings', DEFAULT_SETTINGS));
      });
    } catch {
      return getLocal<AppSettings>('app_settings', DEFAULT_SETTINGS);
    }
  },

  async saveSettings(settings: AppSettings): Promise<void> {
    setLocal('app_settings', settings);
    try {
      const db = await openDB();
      const tx = db.transaction(STORE_SETTINGS, 'readwrite');
      tx.objectStore(STORE_SETTINGS).put({ id: 'app_config', config: settings });
    } catch (e) {
      console.warn('Settings saved to localStorage', e);
    }
  },

  async getCustomExerciseData(): Promise<Record<string, { customImageUrl?: string; customNotes?: string }>> {
    return getLocal<Record<string, { customImageUrl?: string; customNotes?: string }>>('custom_exercise_data', {});
  },

  async saveCustomExerciseData(exerciseId: string, data: { customImageUrl?: string; customNotes?: string }): Promise<void> {
    const cur = getLocal<Record<string, { customImageUrl?: string; customNotes?: string }>>('custom_exercise_data', {});
    cur[exerciseId] = { ...(cur[exerciseId] || {}), ...data };
    setLocal('custom_exercise_data', cur);
  },

  async getWeeklySchedule(): Promise<Record<string, DailyScheduleTemplate>> {
    return getLocal<Record<string, DailyScheduleTemplate>>('custom_weekly_schedule', WEEKLY_SCHEDULE);
  },

  async saveWeeklySchedule(schedule: Record<string, DailyScheduleTemplate>): Promise<void> {
    setLocal('custom_weekly_schedule', schedule);
  },

  async resetWeeklySchedule(): Promise<Record<string, DailyScheduleTemplate>> {
    setLocal('custom_weekly_schedule', WEEKLY_SCHEDULE);
    return WEEKLY_SCHEDULE;
  },

  async getMealsSchedule(): Promise<MealItemTemplate[]> {
    return getLocal<MealItemTemplate[]>('custom_meals_schedule', DAILY_MEALS_SCHEDULE);
  },

  async saveMealsSchedule(meals: MealItemTemplate[]): Promise<void> {
    setLocal('custom_meals_schedule', meals);
  },

  async resetMealsSchedule(): Promise<MealItemTemplate[]> {
    setLocal('custom_meals_schedule', DAILY_MEALS_SCHEDULE);
    return DAILY_MEALS_SCHEDULE;
  },

  async getWaterSchedule(): Promise<MealItemTemplate[]> {
    return getLocal<MealItemTemplate[]>('custom_water_schedule', DAILY_WATER_SCHEDULE);
  },

  async saveWaterSchedule(water: MealItemTemplate[]): Promise<void> {
    setLocal('custom_water_schedule', water);
  },

  async resetWaterSchedule(): Promise<MealItemTemplate[]> {
    setLocal('custom_water_schedule', DAILY_WATER_SCHEDULE);
    return DAILY_WATER_SCHEDULE;
  },

  async getExerciseLibrary(): Promise<Record<string, ExerciseDefinition>> {
    return getLocal<Record<string, ExerciseDefinition>>('custom_exercise_library', EXERCISES_LIBRARY);
  },

  async saveExerciseLibrary(library: Record<string, ExerciseDefinition>): Promise<void> {
    setLocal('custom_exercise_library', library);
  },

  async resetExerciseLibrary(): Promise<Record<string, ExerciseDefinition>> {
    setLocal('custom_exercise_library', EXERCISES_LIBRARY);
    return EXERCISES_LIBRARY;
  },

  async exportAllData(): Promise<string> {
    const logs = await this.getAllDailyLogs();
    const body = await this.getBodyMetrics();
    const settings = await this.getSettings();
    const customEx = await this.getCustomExerciseData();
    const weeklySchedule = await this.getWeeklySchedule();
    const mealsSchedule = await this.getMealsSchedule();
    const waterSchedule = await this.getWaterSchedule();
    const exerciseLibrary = await this.getExerciseLibrary();
    const payload = {
      version: 2,
      exportedAt: new Date().toISOString(),
      logs,
      body,
      settings,
      customExercises: customEx,
      weeklySchedule,
      mealsSchedule,
      waterSchedule,
      exerciseLibrary
    };
    return JSON.stringify(payload, null, 2);
  },

  async importData(jsonString: string): Promise<boolean> {
    try {
      const parsed = JSON.parse(jsonString);
      if (parsed.logs && Array.isArray(parsed.logs)) {
        for (const log of parsed.logs) {
          await this.saveDailyLog(log);
        }
      }
      if (parsed.body && Array.isArray(parsed.body)) {
        for (const entry of parsed.body) {
          await this.saveBodyMetric(entry);
        }
      }
      if (parsed.settings) {
        await this.saveSettings(parsed.settings);
      }
      if (parsed.customExercises) {
        setLocal('custom_exercise_data', parsed.customExercises);
      }
      if (parsed.weeklySchedule) {
        await this.saveWeeklySchedule(parsed.weeklySchedule);
      }
      if (parsed.mealsSchedule && Array.isArray(parsed.mealsSchedule)) {
        await this.saveMealsSchedule(parsed.mealsSchedule);
      }
      if (parsed.waterSchedule && Array.isArray(parsed.waterSchedule)) {
        await this.saveWaterSchedule(parsed.waterSchedule);
      }
      if (parsed.exerciseLibrary) {
        await this.saveExerciseLibrary(parsed.exerciseLibrary);
      }
      return true;
    } catch (err) {
      console.error('Import error', err);
      return false;
    }
  }
};
