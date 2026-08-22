import React, { useState } from 'react';
import { AppSettings } from '../types';
import { StorageService } from '../services/storage';
import { SoundService, NotificationService } from '../services/audioNotifications';
import { 
  Settings as SettingsIcon, 
  X, 
  Bell, 
  Volume2, 
  VolumeX, 
  Scale, 
  Download, 
  Upload, 
  Smartphone, 
  Clock, 
  Check, 
  Droplets,
  Utensils,
  Dumbbell
} from 'lucide-react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: AppSettings;
  onUpdateSettings: (newSettings: AppSettings) => void;
  onDataImported: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  settings,
  onUpdateSettings,
  onDataImported
}) => {
  const [notificationMsg, setNotificationMsg] = useState<string | null>(null);
  const [exportSuccess, setExportSuccess] = useState(false);
  const [importSuccess, setImportSuccess] = useState(false);

  if (!isOpen) return null;

  const handleToggleNotifications = async () => {
    if (!settings.notificationsEnabled) {
      const granted = await NotificationService.requestPermission();
      if (granted) {
        onUpdateSettings({ ...settings, notificationsEnabled: true });
        setNotificationMsg('Notifications enabled!');
        NotificationService.sendNotification('Workout & Meal Reminders Active', {
          body: 'You will receive alerts for your morning & evening workouts, meals, and water intake.'
        });
      } else {
        setNotificationMsg('Notification permission was blocked in your browser.');
      }
    } else {
      onUpdateSettings({ ...settings, notificationsEnabled: false });
      setNotificationMsg('Notifications disabled.');
    }
    setTimeout(() => setNotificationMsg(null), 3000);
  };

  const handleTestSound = () => {
    SoundService.playSuccessFanfare();
  };

  const handleExport = async () => {
    const data = await StorageService.exportAllData();
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `gym-workout-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setExportSuccess(true);
    setTimeout(() => setExportSuccess(false), 3000);
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = async (event) => {
        const text = event.target?.result as string;
        if (text) {
          const ok = await StorageService.importData(text);
          if (ok) {
            setImportSuccess(true);
            onDataImported();
            setTimeout(() => setImportSuccess(false), 3000);
          }
        }
      };
      reader.readAsText(file);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        id="settings-modal"
        className="w-full max-w-lg max-h-[90vh] bg-white border border-slate-200 backdrop-blur-2xl rounded-3xl shadow-2xl flex flex-col overflow-hidden text-slate-900 animate-in zoom-in-95 duration-150 transition-colors"
      >
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-orange-500/15 border border-orange-500/30 text-orange-500 shadow-xs shadow-orange-500/20">
              <SettingsIcon className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-black text-slate-900 leading-tight">Settings & Preferences</h2>
              <p className="text-xs text-slate-500">Manage audio cues, units, reminders, and offline database.</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors border border-slate-200 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-5">
          {/* Notifications & Reminders */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-orange-500/15 text-orange-500">
                  <Bell className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-slate-900">Daily Workout & Meal Reminders</h3>
                  <p className="text-[11px] text-slate-500">Alerts for 6AM workout, meals & water cups.</p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleToggleNotifications}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer ${
                  settings.notificationsEnabled ? 'bg-orange-500' : 'bg-slate-300'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    settings.notificationsEnabled ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            {notificationMsg && (
              <p className="text-xs font-semibold text-orange-600 bg-orange-50 px-3 py-1.5 rounded-xl border border-orange-200">
                {notificationMsg}
              </p>
            )}

            {/* Reminder Times Summary */}
            <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-200 text-[11px] text-slate-600">
              <div className="flex items-center gap-1.5">
                <Utensils className="w-3 h-3 text-orange-500" />
                <span>Potato: 5AM - 6AM</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Dumbbell className="w-3 h-3 text-orange-500" />
                <span>Morning Gym: 6AM - 7AM</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Utensils className="w-3 h-3 text-orange-500" />
                <span>Egg Whites: 8AM - 9AM</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Utensils className="w-3 h-3 text-orange-500" />
                <span>Beans: 6PM - 7PM</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Dumbbell className="w-3 h-3 text-orange-500" />
                <span>Evening Session: 8PM - 9PM</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Droplets className="w-3 h-3 text-cyan-500" />
                <span>Water: 7, 9, 10, 3, 7, 8</span>
              </div>
            </div>
          </div>

          {/* Sound & Audio Synthesizer */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-cyan-500/15 text-cyan-500">
                {settings.soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              </div>
              <div>
                <h3 className="text-xs font-bold text-slate-900">Audio Chimes & Rest Timer Sound</h3>
                <p className="text-[11px] text-slate-500">Web audio synthesized countdowns and fanfares.</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleTestSound}
                className="px-2.5 py-1 rounded-xl bg-slate-200 hover:bg-slate-300 text-[11px] font-bold text-slate-700 border border-slate-300 cursor-pointer"
              >
                Test Chime
              </button>
              <button
                type="button"
                onClick={() => onUpdateSettings({ ...settings, soundEnabled: !settings.soundEnabled })}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer ${
                  settings.soundEnabled ? 'bg-cyan-500' : 'bg-slate-300'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    settings.soundEnabled ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Weight Units & Default Rest Timer Duration */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Unit */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-2">
              <span className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                <Scale className="w-4 h-4 text-orange-500" />
                Weight Unit
              </span>
              <div className="flex items-center gap-2">
                {(['kg', 'lbs'] as const).map((unit) => (
                  <button
                    key={unit}
                    type="button"
                    onClick={() => onUpdateSettings({ ...settings, unit })}
                    className={`flex-1 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      settings.unit === unit
                        ? 'bg-orange-500 text-white shadow-md shadow-orange-500/25'
                        : 'bg-slate-200 text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {unit.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            {/* Rest Timer Default */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-2">
              <span className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-orange-500" />
                Default Rest Time
              </span>
              <div className="flex items-center gap-1">
                {[30, 60, 90, 120].map((secs) => (
                  <button
                    key={secs}
                    type="button"
                    onClick={() => onUpdateSettings({ ...settings, restTimerDuration: secs })}
                    className={`flex-1 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      settings.restTimerDuration === secs
                        ? 'bg-orange-500 text-white shadow-md shadow-orange-500/25'
                        : 'bg-slate-200 text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {secs}s
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* PWA & Mobile Installation Instructions */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-2">
            <div className="flex items-center gap-2">
              <Smartphone className="w-4 h-4 text-emerald-500" />
              <h3 className="text-xs font-bold text-slate-900">Install as App (PWA & Offline)</h3>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              To install this app on your phone:
            </p>
            <ul className="text-xs text-slate-700 space-y-1 list-disc pl-4">
              <li><strong className="text-slate-900">iPhone (Safari):</strong> Tap <span className="text-orange-600 font-semibold">Share</span> → <span className="text-orange-600 font-semibold">Add to Home Screen</span>.</li>
              <li><strong className="text-slate-900">Android (Chrome):</strong> Tap the 3 dots menu → <span className="text-orange-600 font-semibold">Install App</span> or <span className="text-orange-600 font-semibold">Add to Home screen</span>.</li>
            </ul>
            <p className="text-[11px] text-emerald-600 font-semibold pt-1">
              ✓ Fully functional offline with zero login required.
            </p>
          </div>

          {/* Local Database Backup & Restore */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-900">Local Database Backup</span>
              <span className="text-[10px] text-slate-400 uppercase tracking-widest font-mono">IndexedDB</span>
            </div>
            <p className="text-xs text-slate-600">
              Export your full workout logs, body metrics, and custom how-to pictures as a JSON file, or restore from a previous backup.
            </p>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handleExport}
                className="flex-1 py-2 px-3 rounded-xl bg-slate-200 hover:bg-slate-300 text-xs font-bold text-slate-800 flex items-center justify-center gap-1.5 border border-slate-300 transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 text-orange-500" />
                <span>Export Backup</span>
              </button>

              <label className="flex-1 py-2 px-3 rounded-xl bg-slate-200 hover:bg-slate-300 text-xs font-bold text-slate-800 flex items-center justify-center gap-1.5 border border-slate-300 cursor-pointer transition-colors">
                <Upload className="w-3.5 h-3.5 text-cyan-500" />
                <span>Import Backup</span>
                <input
                  type="file"
                  accept=".json,application/json"
                  onChange={handleImport}
                  className="hidden"
                />
              </label>
            </div>

            {exportSuccess && (
              <p className="text-xs text-emerald-600 font-semibold flex items-center gap-1">
                <Check className="w-3.5 h-3.5" /> Backup file downloaded successfully!
              </p>
            )}
            {importSuccess && (
              <p className="text-xs text-emerald-600 font-semibold flex items-center gap-1">
                <Check className="w-3.5 h-3.5" /> Backup restored successfully!
              </p>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-200 bg-slate-50 flex items-center justify-end">
          <button
            type="button"
            onClick={onClose}
            className="py-2.5 px-6 rounded-2xl bg-orange-500 hover:bg-orange-600 font-bold text-xs text-white shadow-md shadow-orange-500/25 active:scale-95 transition-all cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
