import React from 'react';
import { motion } from 'motion/react';
import { ShieldAlert, RotateCcw, SlidersHorizontal } from 'lucide-react';
import { soundEngine } from '../utils/soundEngine';

interface LossModalProps {
  isDarkMode: boolean;
  secretNumber: number;
  timeSeconds: number;
  onRetry: () => void;
  onChangeDifficulty: () => void;
}

export const LossModal: React.FC<LossModalProps> = ({
  isDarkMode,
  secretNumber,
  onRetry,
  onChangeDifficulty,
}) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        className={`w-full max-w-md rounded-3xl p-6 sm:p-8 border text-center relative overflow-hidden ${
          isDarkMode ? 'bg-slate-900 border-rose-500/40 glow-purple' : 'bg-white border-rose-300 shadow-2xl'
        }`}
      >
        <div className="w-16 h-16 rounded-2xl bg-rose-500/20 border border-rose-500/40 flex items-center justify-center text-rose-400 mx-auto mb-4">
          <ShieldAlert className="w-8 h-8" />
        </div>

        <h2 className="font-orbitron font-extrabold text-2xl text-rose-400 mb-2">
          OUT OF ATTEMPTS!
        </h2>

        <p className="text-slate-300 text-sm font-poppins mb-6">
          The matrix shields prevailed this time. The secret number was:
        </p>

        <div className="p-4 rounded-2xl bg-slate-950 border border-rose-500/30 text-3xl font-mono font-bold text-rose-400 mb-6 shadow-inner">
          #{secretNumber}
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={() => {
              soundEngine.playClick();
              onRetry();
            }}
            className="flex-1 py-3 px-5 rounded-2xl font-orbitron font-bold text-xs text-white bg-gradient-to-r from-rose-600 to-amber-600 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-rose-500/20"
          >
            <RotateCcw className="w-4 h-4" /> Try Again
          </button>

          <button
            onClick={() => {
              soundEngine.playClick();
              onChangeDifficulty();
            }}
            className={`py-3 px-4 rounded-2xl font-orbitron font-bold text-xs border transition-all flex items-center justify-center gap-1.5 ${
              isDarkMode
                ? 'bg-slate-800 border-slate-700 text-slate-300 hover:text-cyan-400'
                : 'bg-slate-100 border-slate-300 text-slate-700 hover:text-slate-900'
            }`}
          >
            <SlidersHorizontal className="w-4 h-4" /> Mode
          </button>
        </div>
      </motion.div>
    </div>
  );
};
