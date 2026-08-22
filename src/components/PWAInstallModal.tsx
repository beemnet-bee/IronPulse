import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Download, Share, PlusSquare, Smartphone, CheckCircle, X, Sparkles, Monitor } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PWAInstallModal: React.FC<PWAInstallModalProps> = ({ isOpen, onClose }) => {
  const { isInstallable, isInstalled, isIOS, triggerInstall } = usePWAInstall();

  const handleInstallClick = async () => {
    const result = await triggerInstall();
    if (result === 'accepted') {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          className="w-full max-w-md bg-white border border-slate-200 rounded-3xl p-5 sm:p-6 shadow-2xl relative overflow-hidden"
        >
          {/* Ambient Accent Glow */}
          <div className="absolute top-0 right-0 w-48 h-48 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />

          {/* Close button */}
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-900 transition-all cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Header */}
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-orange-600 to-amber-500 p-0.5 shadow-md shadow-orange-500/20 flex items-center justify-center">
              <div className="w-full h-full bg-white rounded-[14px] flex items-center justify-center">
                <Smartphone className="w-6 h-6 text-orange-500" />
              </div>
            </div>
            <div>
              <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-orange-500/15 text-orange-600 border border-orange-500/30 uppercase tracking-widest">
                Progressive Web App
              </span>
              <h2 className="text-lg font-black text-slate-900 tracking-tight mt-0.5">
                Install IronPulse App
              </h2>
            </div>
          </div>

          <p className="text-xs text-slate-600 leading-relaxed mb-5">
            Install IronPulse directly on your home screen for full-screen workouts, instant offline access, fast loading, and workout sound cues.
          </p>

          {isInstalled ? (
            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-300 text-emerald-800 flex items-center gap-3 mb-4">
              <CheckCircle className="w-6 h-6 shrink-0 text-emerald-600" />
              <div className="text-xs font-semibold">
                IronPulse is already installed on this device! You are running the native app experience.
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Native Prompt Option (Android / Chrome / Desktop) */}
              {isInstallable && (
                <motion.button
                  whileTap={{ scale: 0.96 }}
                  whileHover={{ scale: 1.02 }}
                  type="button"
                  onClick={handleInstallClick}
                  className="w-full py-3 px-4 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-black text-sm shadow-lg shadow-orange-500/25 flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>Install App Now (1-Tap)</span>
                </motion.button>
              )}

              {/* iOS Safari Instructions */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                <div className="text-xs font-bold text-slate-800 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-orange-500" />
                  <span>{isIOS ? 'Install on iPhone / iPad (Safari)' : 'Manual Install Instructions'}</span>
                </div>

                <div className="space-y-2.5 text-xs text-slate-600">
                  <div className="flex items-start gap-2.5">
                    <div className="w-5 h-5 rounded-full bg-orange-500/15 text-orange-600 font-black text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                      1
                    </div>
                    <div>
                      Tap the <span className="font-bold text-slate-900 inline-flex items-center gap-1 mx-0.5 px-1.5 py-0.5 rounded bg-slate-200"><Share className="w-3 h-3 text-blue-500" /> Share</span> button in Safari's toolbar.
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <div className="w-5 h-5 rounded-full bg-orange-500/15 text-orange-600 font-black text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                      2
                    </div>
                    <div>
                      Scroll down and tap <span className="font-bold text-slate-900 inline-flex items-center gap-1 mx-0.5 px-1.5 py-0.5 rounded bg-slate-200"><PlusSquare className="w-3 h-3 text-orange-500" /> Add to Home Screen</span>.
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <div className="w-5 h-5 rounded-full bg-orange-500/15 text-orange-600 font-black text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                      3
                    </div>
                    <div>
                      Tap <span className="font-bold text-slate-900">Add</span> in the top right corner. The IronPulse icon will appear on your home screen!
                    </div>
                  </div>
                </div>
              </div>

              {/* Desktop Chrome / Edge info */}
              <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 flex items-center gap-2.5 text-[11px] text-slate-600">
                <Monitor className="w-4 h-4 text-slate-500 shrink-0" />
                <span>On Chrome or Edge (Desktop), click the install icon in the right side of the address bar.</span>
              </div>
            </div>
          )}

          <div className="mt-5 flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition-all cursor-pointer"
            >
              Close
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
