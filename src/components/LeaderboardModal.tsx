import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Trophy, X, Trash2, Award, Flame, BarChart2 } from 'lucide-react';
import { LeaderboardScore, GameStats, Difficulty } from '../types';
import { soundEngine } from '../utils/soundEngine';

interface LeaderboardModalProps {
  isDarkMode: boolean;
  scores: LeaderboardScore[];
  stats: GameStats;
  onClose: () => void;
  onClearScores: () => void;
}

export const LeaderboardModal: React.FC<LeaderboardModalProps> = ({
  isDarkMode,
  scores,
  stats,
  onClose,
  onClearScores,
}) => {
  const [activeTab, setActiveTab] = useState<Difficulty | 'all'>('all');

  const filteredScores =
    activeTab === 'all' ? scores : scores.filter((s) => s.difficulty === activeTab);

  // Sort scores: lowest attempts first, then lowest time
  const sortedScores = [...filteredScores].sort((a, b) => {
    if (a.attempts !== b.attempts) return a.attempts - b.attempts;
    return a.timeSeconds - b.timeSeconds;
  });

  const winRate = stats.gamesPlayed > 0 ? Math.round((stats.wins / stats.gamesPlayed) * 100) : 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className={`w-full max-w-2xl rounded-3xl p-6 border flex flex-col max-h-[85vh] relative ${
          isDarkMode ? 'bg-slate-900 border-slate-700 glow-cyan' : 'bg-white border-slate-200 shadow-2xl'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-4">
          <div className="flex items-center gap-2">
            <Trophy className="w-6 h-6 text-amber-400" />
            <h2 className="font-orbitron font-extrabold text-xl text-amber-400">
              HALL OF FAME LEADERBOARD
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

        {/* Global Overview Stats Banner */}
        <div className="grid grid-cols-3 gap-3 mb-4 text-center font-mono">
          <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800">
            <span className="block text-[11px] text-slate-400 font-poppins">Games Played</span>
            <span className="text-lg font-bold text-cyan-400">{stats.gamesPlayed}</span>
          </div>

          <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800">
            <span className="block text-[11px] text-slate-400 font-poppins">Wins</span>
            <span className="text-lg font-bold text-emerald-400">{stats.wins}</span>
          </div>

          <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800">
            <span className="block text-[11px] text-slate-400 font-poppins">Win Rate</span>
            <span className="text-lg font-bold text-purple-400">{winRate}%</span>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 overflow-x-auto pb-2 mb-4 border-b border-slate-800 no-scrollbar">
          {(['all', 'easy', 'medium', 'hard', 'custom'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => {
                soundEngine.playClick();
                setActiveTab(tab);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-orbitron font-bold uppercase transition-all whitespace-nowrap ${
                activeTab === tab
                  ? 'bg-cyan-500 text-slate-950'
                  : 'bg-slate-800/60 text-slate-400 hover:text-slate-200'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Score List */}
        <div className="flex-1 overflow-y-auto no-scrollbar pr-1 mb-4">
          {sortedScores.length === 0 ? (
            <div className="text-center py-12 text-slate-500 font-poppins text-xs italic">
              No high scores recorded yet for this category. Play a game to set a record!
            </div>
          ) : (
            <div className="space-y-2">
              {sortedScores.map((score, idx) => (
                <div
                  key={score.id}
                  className={`p-3.5 rounded-2xl border flex items-center justify-between font-mono text-xs ${
                    idx === 0
                      ? 'bg-amber-500/10 border-amber-500/40 text-amber-300'
                      : idx === 1
                      ? 'bg-slate-800/80 border-slate-600 text-slate-200'
                      : idx === 2
                      ? 'bg-amber-900/20 border-amber-700/40 text-amber-200'
                      : 'bg-slate-950/60 border-slate-800/80 text-slate-400'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="font-orbitron font-extrabold w-6 text-center text-sm">
                      #{idx + 1}
                    </span>
                    <div>
                      <span className="font-bold font-poppins text-white block text-sm">
                        {score.playerName}
                      </span>
                      <span className="text-[10px] text-slate-500 capitalize">
                        {score.difficulty} • {score.mode} Mode • {score.date}
                      </span>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="font-bold text-cyan-400 block text-sm">
                      {score.attempts} attempts
                    </span>
                    <span className="text-[10px] text-slate-400">{score.timeSeconds}s time</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer Actions */}
        {scores.length > 0 && (
          <div className="pt-3 border-t border-slate-800 flex justify-end">
            <button
              onClick={() => {
                soundEngine.playClick();
                onClearScores();
              }}
              className="text-xs text-rose-400 hover:text-rose-300 flex items-center gap-1 font-poppins cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" /> Clear All Records
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
};
