import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Trophy, Star, RotateCcw, Award, CheckCircle, Sparkles } from 'lucide-react';
import { triggerWinConfetti } from '../utils/confetti';
import { soundEngine } from '../utils/soundEngine';
import { Difficulty, GameMode } from '../types';

interface WinModalProps {
  isDarkMode: boolean;
  secretNumber: number;
  attemptsCount: number;
  timeSeconds: number;
  difficulty: Difficulty;
  gameMode: GameMode;
  onPlayAgain: () => void;
  onSaveScore: (playerName: string) => void;
}

export const WinModal: React.FC<WinModalProps> = ({
  isDarkMode,
  secretNumber,
  attemptsCount,
  timeSeconds,
  difficulty,
  gameMode,
  onPlayAgain,
  onSaveScore,
}) => {
  const [playerName, setPlayerName] = useState('');
  const [hasSaved, setHasSaved] = useState(false);

  useEffect(() => {
    triggerWinConfetti();
  }, []);

  // Format MM:SS
  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60)
      .toString()
      .padStart(2, '0');
    const s = (secs % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  // Determine Rank Badge
  const getRank = () => {
    if (attemptsCount <= 3) return { label: 'S+ RANK (MASTER)', color: 'text-amber-400 bg-amber-500/20 border-amber-400' };
    if (attemptsCount <= 5) return { label: 'S RANK (ELITE)', color: 'text-purple-400 bg-purple-500/20 border-purple-400' };
    if (attemptsCount <= 7) return { label: 'A RANK (PRO)', color: 'text-cyan-400 bg-cyan-500/20 border-cyan-400' };
    if (attemptsCount <= 10) return { label: 'B RANK (SLICK)', color: 'text-blue-400 bg-blue-500/20 border-blue-400' };
    return { label: 'C RANK (CLEAR)', color: 'text-emerald-400 bg-emerald-500/20 border-emerald-400' };
  };

  const rank = getRank();

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!playerName.trim()) return;
    soundEngine.playClick();
    onSaveScore(playerName.trim());
    setHasSaved(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-lg overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: 'spring', damping: 20, stiffness: 300 }}
        className={`w-full max-w-lg rounded-3xl p-6 sm:p-8 border text-center relative overflow-hidden ${
          isDarkMode ? 'bg-slate-900 border-amber-500/50 glow-gold' : 'bg-white border-amber-300 shadow-2xl'
        }`}
      >
        {/* Background Glowing Stars */}
        <div className="absolute top-4 left-4 text-amber-400 animate-spin text-xl opacity-60">
          <Star className="w-6 h-6 fill-amber-400" />
        </div>
        <div className="absolute bottom-4 right-4 text-amber-400 animate-spin text-xl opacity-60">
          <Star className="w-6 h-6 fill-amber-400" />
        </div>

        {/* Animated Golden Trophy */}
        <motion.div
          animate={{ rotate: [0, -5, 5, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          className="inline-flex items-center justify-center w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-tr from-amber-500 via-yellow-400 to-amber-200 p-1 mb-4 shadow-xl shadow-amber-500/40"
        >
          <div className="w-full h-full rounded-full bg-slate-950 flex items-center justify-center text-4xl">
            🏆
          </div>
        </motion.div>

        {/* Header Text */}
        <h2 className="font-orbitron font-extrabold text-2xl sm:text-3xl text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-amber-400 to-yellow-500 mb-2 drop-shadow-sm">
          🎉 Congratulations! You Found the Secret Number! 🎉
        </h2>

        <p className="text-slate-300 text-sm font-poppins mb-6">
          The secret number was <span className="font-mono font-bold text-cyan-400 text-lg">#{secretNumber}</span>!
        </p>

        {/* Rank Badge */}
        <div className="inline-block mb-6">
          <span
            className={`px-4 py-1.5 rounded-full border text-xs font-orbitron font-bold tracking-wider ${rank.color}`}
          >
            {rank.label}
          </span>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3 mb-6 font-mono text-left">
          <div className="p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800">
            <span className="block text-[11px] text-slate-400 font-poppins">Total Attempts</span>
            <span className="text-xl font-bold text-cyan-400">{attemptsCount} tries</span>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800">
            <span className="block text-[11px] text-slate-400 font-poppins">Time Elapsed</span>
            <span className="text-xl font-bold text-purple-400">{formatTime(timeSeconds)}</span>
          </div>
        </div>

        {/* Save to Leaderboard Form */}
        {!hasSaved ? (
          <form onSubmit={handleSave} className="mb-6">
            <label className="block text-xs font-orbitron text-slate-400 mb-2">
              Record Your Victory on Leaderboard
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                required
                maxLength={16}
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value)}
                placeholder="Enter Cyber Name (e.g. CyberAce)"
                className="flex-1 px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white font-mono text-sm focus:outline-none focus:ring-2 focus:ring-cyan-400"
              />
              <button
                type="submit"
                className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-orbitron font-bold text-xs flex items-center gap-1 transition-all"
              >
                <Award className="w-4 h-4" /> Save
              </button>
            </div>
          </form>
        ) : (
          <div className="mb-6 p-3 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-poppins flex items-center justify-center gap-2">
            <CheckCircle className="w-4 h-4" /> Score recorded on Leaderboard!
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={() => {
              soundEngine.playClick();
              onPlayAgain();
            }}
            className="flex-1 py-3.5 px-6 rounded-2xl font-orbitron font-bold text-sm text-slate-950 bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-lg shadow-amber-500/30 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" /> Play Again
          </button>
        </div>
      </motion.div>
    </div>
  );
};
