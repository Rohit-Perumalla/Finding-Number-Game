import React from 'react';
import { motion } from 'motion/react';
import { HelpCircle, X, Target, Zap, ShieldAlert, Cpu } from 'lucide-react';
import { soundEngine } from '../utils/soundEngine';

interface HowToPlayModalProps {
  isDarkMode: boolean;
  onClose: () => void;
}

export const HowToPlayModal: React.FC<HowToPlayModalProps> = ({ isDarkMode, onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className={`w-full max-w-xl rounded-3xl p-6 border flex flex-col max-h-[85vh] overflow-y-auto no-scrollbar relative ${
          isDarkMode ? 'bg-slate-900 border-slate-700 glow-blue' : 'bg-white border-slate-200 shadow-2xl'
        }`}
      >
        <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-4">
          <div className="flex items-center gap-2">
            <HelpCircle className="w-6 h-6 text-cyan-400" />
            <h2 className="font-orbitron font-extrabold text-xl text-cyan-400">
              HOW TO PLAY
            </h2>
          </div>
          <button
            onClick={() => {
              soundEngine.playClick();
              onClose();
            }}
            className="p-1.5 rounded-xl border border-slate-700 text-slate-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4 text-xs font-poppins leading-relaxed text-slate-300">
          <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800">
            <h3 className="font-orbitron font-bold text-sm text-cyan-400 mb-1 flex items-center gap-2">
              <Target className="w-4 h-4" /> 1. The Core Objective
            </h3>
            <p>
              The system generates a random secret number within your chosen range (e.g., 1–50, 1–100, 1–500). Your goal is to pinpoint the exact number in as few attempts as possible.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800">
            <h3 className="font-orbitron font-bold text-sm text-amber-400 mb-2 flex items-center gap-2">
              <Zap className="w-4 h-4" /> 2. Temperature Proximity Radar
            </h3>
            <div className="grid grid-cols-2 gap-2 text-[11px] font-mono">
              <div className="p-2 rounded-xl bg-slate-900 border border-slate-800">🧊 Ice Cold: Far away (&gt;35% off)</div>
              <div className="p-2 rounded-xl bg-blue-500/10 border border-blue-500/30 text-blue-300">❄️ Cold: Getting warmer</div>
              <div className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-300">🌤️ Warm: Getting close!</div>
              <div className="p-2 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300">🔥 Hot: Extremely close!</div>
              <div className="p-2 rounded-xl bg-rose-500/20 border border-rose-500/40 text-rose-300 col-span-2 text-center">
                💥 Boiling Hot: Almost dead-on! (Within 3% range)
              </div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800">
            <h3 className="font-orbitron font-bold text-sm text-purple-400 mb-1 flex items-center gap-2">
              <ShieldAlert className="w-4 h-4" /> 3. Game Modes
            </h3>
            <ul className="list-disc list-inside space-y-1">
              <li><strong className="text-white">Classic Mode:</strong> Unlimited attempts. Test speed and efficiency.</li>
              <li><strong className="text-white">Survival Mode:</strong> Fixed max attempts with a progress bar! High pressure precision.</li>
              <li><strong className="text-white">AI Oracle Mode:</strong> Unlocks AI math clues and odd/even/prime hints.</li>
            </ul>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800">
            <h3 className="font-orbitron font-bold text-sm text-emerald-400 mb-1 flex items-center gap-2">
              <Cpu className="w-4 h-4" /> 4. Pro Tip: Binary Search Strategy
            </h3>
            <p>
              To guess with maximum efficiency, always guess the midpoint of the active search range. This cuts the remaining possibility space in half with every single guess!
            </p>
          </div>
        </div>

        <div className="pt-4 mt-4 border-t border-slate-800 text-center">
          <button
            onClick={() => {
              soundEngine.playClick();
              onClose();
            }}
            className="w-full py-3 rounded-2xl font-orbitron font-bold text-xs text-slate-950 bg-cyan-400 hover:bg-cyan-300 transition-all cursor-pointer"
          >
            GOT IT, LET'S PLAY!
          </button>
        </div>
      </motion.div>
    </div>
  );
};
