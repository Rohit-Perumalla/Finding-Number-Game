import React from 'react';
import { Volume2, VolumeX, Music, Moon, Sun, Trophy, HelpCircle, RotateCcw } from 'lucide-react';
import { soundEngine } from '../utils/soundEngine';

interface NavbarProps {
  isDarkMode: boolean;
  setIsDarkMode: (val: boolean | ((prev: boolean) => boolean)) => void;
  isMuted: boolean;
  setIsMuted: (val: boolean) => void;
  isMusicPlaying: boolean;
  setIsMusicPlaying: (val: boolean) => void;
  onOpenLeaderboard: () => void;
  onOpenHowToPlay: () => void;
  onResetCurrentGame: () => void;
  isPlaying: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  isDarkMode,
  setIsDarkMode,
  isMuted,
  setIsMuted,
  isMusicPlaying,
  setIsMusicPlaying,
  onOpenLeaderboard,
  onOpenHowToPlay,
  onResetCurrentGame,
  isPlaying,
}) => {
  const toggleSound = () => {
    soundEngine.playClick();
    const next = !isMuted;
    setIsMuted(next);
    soundEngine.setMuted(next);
  };

  const toggleMusic = () => {
    soundEngine.playClick();
    const next = !isMusicPlaying;
    setIsMusicPlaying(next);
    soundEngine.setMusicMuted(!next);
  };

  const toggleTheme = () => {
    soundEngine.playClick();
    setIsDarkMode((prev) => !prev);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full border-b transition-colors ${
        isDarkMode
          ? 'bg-slate-900/80 border-slate-800/80 backdrop-blur-md'
          : 'bg-white/80 border-slate-200/80 backdrop-blur-md shadow-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo & Game Title */}
        <div className="flex items-center gap-3">
          <div className="relative group cursor-pointer" onClick={onResetCurrentGame}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 via-blue-600 to-purple-600 p-[2px] shadow-lg shadow-cyan-500/20 group-hover:shadow-cyan-500/40 transition-shadow">
              <div
                className={`w-full h-full rounded-[10px] flex items-center justify-center text-xl font-bold ${
                  isDarkMode ? 'bg-slate-950' : 'bg-white'
                }`}
              >
                🎯
              </div>
            </div>
          </div>

          <div>
            <h1
              className="font-orbitron font-extrabold text-lg sm:text-2xl bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent tracking-wide text-glow-cyan cursor-pointer"
              onClick={onResetCurrentGame}
            >
              Number Guessing Game
            </h1>
            <span className="hidden sm:inline-block text-[10px] font-medium tracking-widest text-cyan-400/80 uppercase font-orbitron">
              Cyber Cyberpunk Edition
            </span>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {isPlaying && (
            <button
              onClick={() => {
                soundEngine.playClick();
                onResetCurrentGame();
              }}
              title="Reset Game"
              className={`p-2 rounded-xl border transition-all flex items-center gap-1 text-xs font-semibold ${
                isDarkMode
                  ? 'bg-slate-800/60 border-slate-700/60 text-slate-300 hover:text-cyan-400 hover:border-cyan-500/40'
                  : 'bg-slate-100 border-slate-200 text-slate-700 hover:text-cyan-600 hover:border-cyan-400'
              }`}
            >
              <RotateCcw className="w-4 h-4" />
              <span className="hidden md:inline">Restart</span>
            </button>
          )}

          {/* Sound SFX Toggle */}
          <button
            onClick={toggleSound}
            title={isMuted ? 'Unmute Sound Effects' : 'Mute Sound Effects'}
            className={`p-2 rounded-xl border transition-all ${
              isDarkMode
                ? isMuted
                  ? 'bg-slate-800/40 border-slate-700/40 text-slate-500'
                  : 'bg-cyan-500/10 border-cyan-500/30 text-cyan-400 shadow-sm shadow-cyan-500/20'
                : isMuted
                ? 'bg-slate-100 border-slate-200 text-slate-400'
                : 'bg-cyan-50 border-cyan-200 text-cyan-600'
            }`}
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>

          {/* Background Music Toggle */}
          <button
            onClick={toggleMusic}
            title={isMusicPlaying ? 'Mute Background Synth' : 'Play Background Synth'}
            className={`p-2 rounded-xl border transition-all relative ${
              isDarkMode
                ? isMusicPlaying
                  ? 'bg-purple-500/20 border-purple-500/40 text-purple-300 shadow-sm shadow-purple-500/30 animate-pulse'
                  : 'bg-slate-800/40 border-slate-700/40 text-slate-500'
                : isMusicPlaying
                ? 'bg-purple-50 border-purple-300 text-purple-600'
                : 'bg-slate-100 border-slate-200 text-slate-400'
            }`}
          >
            <Music className="w-4 h-4" />
          </button>

          {/* Leaderboard Button */}
          <button
            onClick={() => {
              soundEngine.playClick();
              onOpenLeaderboard();
            }}
            title="Leaderboard & Stats"
            className={`p-2 rounded-xl border transition-all flex items-center gap-1.5 text-xs font-medium ${
              isDarkMode
                ? 'bg-amber-500/10 border-amber-500/30 text-amber-400 hover:bg-amber-500/20 shadow-sm shadow-amber-500/20'
                : 'bg-amber-50 border-amber-200 text-amber-700 hover:bg-amber-100'
            }`}
          >
            <Trophy className="w-4 h-4 text-amber-400" />
            <span className="hidden sm:inline font-orbitron">Scores</span>
          </button>

          {/* How to Play Button */}
          <button
            onClick={() => {
              soundEngine.playClick();
              onOpenHowToPlay();
            }}
            title="How to Play"
            className={`p-2 rounded-xl border transition-all ${
              isDarkMode
                ? 'bg-slate-800/60 border-slate-700/60 text-slate-300 hover:text-cyan-400 hover:border-cyan-500/40'
                : 'bg-slate-100 border-slate-200 text-slate-700 hover:text-cyan-600'
            }`}
          >
            <HelpCircle className="w-4 h-4" />
          </button>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className={`p-2 rounded-xl border transition-all ${
              isDarkMode
                ? 'bg-slate-800/60 border-slate-700/60 text-amber-400 hover:bg-slate-800'
                : 'bg-slate-100 border-slate-200 text-indigo-600 hover:bg-slate-200'
            }`}
          >
            {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </header>
  );
};
