import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Play, Sparkles, ShieldAlert, Cpu, SlidersHorizontal } from 'lucide-react';
import { Difficulty, GameMode } from '../types';
import { DIFFICULTY_CONFIGS } from '../data/difficulties';
import { soundEngine } from '../utils/soundEngine';

interface DifficultySelectorProps {
  isDarkMode: boolean;
  selectedDifficulty: Difficulty;
  setSelectedDifficulty: (diff: Difficulty) => void;
  gameMode: GameMode;
  setGameMode: (mode: GameMode) => void;
  customMin: number;
  setCustomMin: (val: number) => void;
  customMax: number;
  setCustomMax: (val: number) => void;
  onStartGame: () => void;
}

export const DifficultySelector: React.FC<DifficultySelectorProps> = ({
  isDarkMode,
  selectedDifficulty,
  setSelectedDifficulty,
  gameMode,
  setGameMode,
  customMin,
  setCustomMin,
  customMax,
  setCustomMax,
  onStartGame,
}) => {
  const [showCustomConfig, setShowCustomConfig] = useState(false);

  const handleSelectDiff = (diffKey: Difficulty) => {
    soundEngine.playClick();
    setSelectedDifficulty(diffKey);
    if (diffKey === 'custom') {
      setShowCustomConfig(true);
    }
  };

  const handleStart = () => {
    soundEngine.playClick();
    onStartGame();
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 sm:py-12 flex flex-col items-center">
      {/* Hero Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-8 sm:mb-12"
      >
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 text-xs font-semibold font-orbitron tracking-wider mb-4 shadow-sm shadow-cyan-500/20">
          <Sparkles className="w-3.5 h-3.5" />
          <span>CYBER NUMBER MIND MATRIX</span>
        </div>

        <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold font-orbitron tracking-tight mb-4">
          <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent drop-shadow-sm">
            🎯 Number Guessing Game
          </span>
        </h1>

        <p
          className={`text-base sm:text-lg max-w-2xl mx-auto font-poppins font-medium ${
            isDarkMode ? 'text-slate-300' : 'text-slate-600'
          }`}
        >
          Can you guess the secret number? Test your luck, precision, and logical deduction in a high-tech arena!
        </p>
      </motion.div>

      {/* Mode Selector Tabs */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.15 }}
        className="w-full max-w-xl mb-8"
      >
        <div className="text-xs uppercase tracking-widest font-orbitron text-center mb-3 font-bold text-cyan-400">
          Select Game Mode
        </div>

        <div
          className={`p-1.5 rounded-2xl border flex gap-1 ${
            isDarkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-slate-100 border-slate-200'
          }`}
        >
          <button
            onClick={() => {
              soundEngine.playClick();
              setGameMode('classic');
            }}
            className={`flex-1 py-2.5 px-3 rounded-xl text-xs sm:text-sm font-semibold font-orbitron transition-all flex items-center justify-center gap-2 ${
              gameMode === 'classic'
                ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-md shadow-cyan-500/25'
                : isDarkMode
                ? 'text-slate-400 hover:text-slate-200'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>Classic</span>
          </button>

          <button
            onClick={() => {
              soundEngine.playClick();
              setGameMode('challenge');
            }}
            className={`flex-1 py-2.5 px-3 rounded-xl text-xs sm:text-sm font-semibold font-orbitron transition-all flex items-center justify-center gap-2 ${
              gameMode === 'challenge'
                ? 'bg-gradient-to-r from-amber-500 to-rose-500 text-white shadow-md shadow-amber-500/25'
                : isDarkMode
                ? 'text-slate-400 hover:text-slate-200'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <ShieldAlert className="w-4 h-4" />
            <span>Survival</span>
          </button>

          <button
            onClick={() => {
              soundEngine.playClick();
              setGameMode('oracle');
            }}
            className={`flex-1 py-2.5 px-3 rounded-xl text-xs sm:text-sm font-semibold font-orbitron transition-all flex items-center justify-center gap-2 ${
              gameMode === 'oracle'
                ? 'bg-gradient-to-r from-purple-600 to-pink-500 text-white shadow-md shadow-purple-500/25'
                : isDarkMode
                ? 'text-slate-400 hover:text-slate-200'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Cpu className="w-4 h-4" />
            <span>AI Oracle</span>
          </button>
        </div>

        <div className="text-center mt-2 text-xs text-slate-400 font-poppins italic">
          {gameMode === 'classic' && 'Unlimited attempts. Focus on minimum tries & speed.'}
          {gameMode === 'challenge' && 'Limited attempts with live progress bar! High pressure precision.'}
          {gameMode === 'oracle' && 'Includes Gemini AI smart hints & math clues.'}
        </div>
      </motion.div>

      {/* Difficulty Preset Cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.25 }}
        className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
      >
        {Object.entries(DIFFICULTY_CONFIGS).map(([key, cfg]) => {
          const isSelected = selectedDifficulty === key;
          return (
            <div
              key={key}
              onMouseEnter={() => soundEngine.playHover()}
              onClick={() => handleSelectDiff(key as Difficulty)}
              className={`relative cursor-pointer rounded-2xl p-5 border transition-all duration-300 flex flex-col justify-between ${
                isDarkMode ? 'glass-panel' : 'glass-panel-light'
              } ${
                isSelected
                  ? 'border-cyan-400 ring-2 ring-cyan-400/40 shadow-xl shadow-cyan-500/20 scale-[1.02]'
                  : 'border-slate-700/50 hover:border-slate-500 hover:scale-[1.01]'
              }`}
            >
              {isSelected && (
                <div className="absolute top-3 right-3 w-3 h-3 rounded-full bg-cyan-400 animate-ping" />
              )}

              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-2xl">{cfg.icon}</span>
                  <span
                    className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${cfg.badgeBg}`}
                  >
                    {cfg.min}–{cfg.max}
                  </span>
                </div>

                <h3 className="font-orbitron font-bold text-lg mb-1">{cfg.name}</h3>
                <p
                  className={`text-xs font-poppins leading-relaxed mb-4 ${
                    isDarkMode ? 'text-slate-300' : 'text-slate-600'
                  }`}
                >
                  {cfg.description}
                </p>
              </div>

              <div
                className={`text-xs font-mono pt-3 border-t flex justify-between ${
                  isDarkMode ? 'border-slate-800 text-slate-400' : 'border-slate-200 text-slate-500'
                }`}
              >
                <span>Attempts:</span>
                <span className="font-bold text-cyan-400">
                  {gameMode === 'challenge' ? `${cfg.maxAttempts} max` : 'Unlimited'}
                </span>
              </div>
            </div>
          );
        })}
      </motion.div>

      {/* Custom Range Expansion Settings if Custom Selected */}
      {selectedDifficulty === 'custom' && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className={`w-full max-w-md p-5 rounded-2xl border mb-8 ${
            isDarkMode ? 'bg-slate-900/90 border-cyan-500/40' : 'bg-slate-50 border-cyan-300'
          }`}
        >
          <div className="flex items-center gap-2 mb-3 text-cyan-400 font-orbitron font-bold text-sm">
            <SlidersHorizontal className="w-4 h-4" />
            <span>Custom Secret Range Setup</span>
          </div>

          <div className="grid grid-cols-2 gap-4 text-xs font-poppins">
            <div>
              <label className="block text-slate-400 mb-1 font-semibold">Min Value</label>
              <input
                type="number"
                value={customMin}
                onChange={(e) => setCustomMin(Math.max(0, parseInt(e.target.value) || 0))}
                className={`w-full px-3 py-2 rounded-xl border text-sm font-mono focus:outline-none focus:ring-2 focus:ring-cyan-400 ${
                  isDarkMode
                    ? 'bg-slate-950 border-slate-800 text-white'
                    : 'bg-white border-slate-300 text-slate-900'
                }`}
              />
            </div>
            <div>
              <label className="block text-slate-400 mb-1 font-semibold">Max Value</label>
              <input
                type="number"
                value={customMax}
                onChange={(e) => setCustomMax(Math.max(customMin + 5, parseInt(e.target.value) || 10))}
                className={`w-full px-3 py-2 rounded-xl border text-sm font-mono focus:outline-none focus:ring-2 focus:ring-cyan-400 ${
                  isDarkMode
                    ? 'bg-slate-950 border-slate-800 text-white'
                    : 'bg-white border-slate-300 text-slate-900'
                }`}
              />
            </div>
          </div>
        </motion.div>
      )}

      {/* Large Glowing Play Now Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onMouseEnter={() => soundEngine.playHover()}
        onClick={handleStart}
        className="relative group px-10 py-4 rounded-2xl font-orbitron font-extrabold text-lg sm:text-xl text-white bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 shadow-2xl shadow-cyan-500/40 hover:shadow-cyan-500/70 transition-all duration-300 flex items-center gap-3 cursor-pointer overflow-hidden"
      >
        <span className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
        <Play className="w-6 h-6 fill-white text-white" />
        <span className="tracking-wider text-glow-cyan">PLAY NOW</span>
      </motion.button>
    </div>
  );
};
