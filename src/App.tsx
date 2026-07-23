import React, { useState, useEffect } from 'react';
import { Difficulty, GameMode, LeaderboardScore, GameStats } from './types';
import { DIFFICULTY_CONFIGS } from './data/difficulties';
import { Navbar } from './components/Navbar';
import { AnimatedBackground } from './components/AnimatedBackground';
import { DifficultySelector } from './components/DifficultySelector';
import { GameCard } from './components/GameCard';
import { WinModal } from './components/WinModal';
import { LossModal } from './components/LossModal';
import { LeaderboardModal } from './components/LeaderboardModal';
import { HowToPlayModal } from './components/HowToPlayModal';

const SCORES_STORAGE_KEY = 'cyber_number_game_scores_v1';
const STATS_STORAGE_KEY = 'cyber_number_game_stats_v1';

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState<boolean>(true);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState<boolean>(false);

  const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty>('medium');
  const [gameMode, setGameMode] = useState<GameMode>('classic');
  const [customMin, setCustomMin] = useState<number>(1);
  const [customMax, setCustomMax] = useState<number>(1000);

  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [secretNumber, setSecretNumber] = useState<number>(50);

  const [showWinModal, setShowWinModal] = useState<boolean>(false);
  const [showLossModal, setShowLossModal] = useState<boolean>(false);
  const [showLeaderboard, setShowLeaderboard] = useState<boolean>(false);
  const [showHowToPlay, setShowHowToPlay] = useState<boolean>(false);

  const [lastWinStats, setLastWinStats] = useState<{
    attempts: number;
    timeSeconds: number;
  } | null>(null);

  // Hydrate Scores & Stats from LocalStorage
  const [scores, setScores] = useState<LeaderboardScore[]>(() => {
    try {
      const stored = localStorage.getItem(SCORES_STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const [stats, setStats] = useState<GameStats>(() => {
    try {
      const stored = localStorage.getItem(STATS_STORAGE_KEY);
      if (stored) return JSON.parse(stored);
    } catch {
      // ignore
    }
    return {
      gamesPlayed: 0,
      wins: 0,
      bestAttempts: { easy: null, medium: null, hard: null, custom: null },
      totalTimeSpentSeconds: 0,
    };
  });

  // Save to LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem(SCORES_STORAGE_KEY, JSON.stringify(scores));
    } catch {
      // ignore
    }
  }, [scores]);

  useEffect(() => {
    try {
      localStorage.setItem(STATS_STORAGE_KEY, JSON.stringify(stats));
    } catch {
      // ignore
    }
  }, [stats]);

  // Sync theme class to body
  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.add('dark', 'bg-[#0F172A]', 'text-slate-100');
      document.body.classList.remove('bg-slate-50', 'text-slate-900');
    } else {
      document.body.classList.remove('dark', 'bg-[#0F172A]', 'text-slate-100');
      document.body.classList.add('bg-slate-50', 'text-slate-900');
    }
  }, [isDarkMode]);

  // Generate random secret number
  const startNewRound = () => {
    const config = DIFFICULTY_CONFIGS[selectedDifficulty] || DIFFICULTY_CONFIGS['medium'];
    const min = selectedDifficulty === 'custom' ? customMin : config.min;
    const max = selectedDifficulty === 'custom' ? customMax : config.max;

    const secret = Math.floor(Math.random() * (max - min + 1)) + min;
    setSecretNumber(secret);
    setIsPlaying(true);
    setShowWinModal(false);
    setShowLossModal(false);

    // Track game played
    setStats((prev) => ({
      ...prev,
      gamesPlayed: prev.gamesPlayed + 1,
    }));
  };

  const handleGameWin = (attempts: number, timeSeconds: number) => {
    setLastWinStats({ attempts, timeSeconds });
    setShowWinModal(true);

    setStats((prev) => {
      const currentBest = prev.bestAttempts[selectedDifficulty];
      const newBest =
        currentBest === null ? attempts : Math.min(currentBest, attempts);

      return {
        ...prev,
        wins: prev.wins + 1,
        bestAttempts: {
          ...prev.bestAttempts,
          [selectedDifficulty]: newBest,
        },
        totalTimeSpentSeconds: prev.totalTimeSpentSeconds + timeSeconds,
      };
    });
  };

  const handleGameLose = (timeSeconds: number) => {
    setShowLossModal(true);
    setStats((prev) => ({
      ...prev,
      totalTimeSpentSeconds: prev.totalTimeSpentSeconds + timeSeconds,
    }));
  };

  const handleSaveScore = (playerName: string) => {
    if (!lastWinStats) return;

    const newScore: LeaderboardScore = {
      id: Date.now().toString(),
      playerName,
      difficulty: selectedDifficulty,
      attempts: lastWinStats.attempts,
      timeSeconds: lastWinStats.timeSeconds,
      score: Math.max(100, 1000 - lastWinStats.attempts * 50 - lastWinStats.timeSeconds * 5),
      mode: gameMode,
      date: new Date().toLocaleDateString(),
    };

    setScores((prev) => [newScore, ...prev]);
  };

  const handleClearScores = () => {
    setScores([]);
    setStats({
      gamesPlayed: 0,
      wins: 0,
      bestAttempts: { easy: null, medium: null, hard: null, custom: null },
      totalTimeSpentSeconds: 0,
    });
  };

  const currentBest = stats.bestAttempts[selectedDifficulty];

  return (
    <div
      className={`min-h-screen flex flex-col font-poppins selection:bg-cyan-500 selection:text-black transition-colors duration-500 relative ${
        isDarkMode ? 'bg-[#0F172A] text-slate-100' : 'bg-slate-50 text-slate-900'
      }`}
    >
      {/* Dynamic Animated Background */}
      <AnimatedBackground isDarkMode={isDarkMode} />

      {/* Navigation Header */}
      <Navbar
        isDarkMode={isDarkMode}
        setIsDarkMode={setIsDarkMode}
        isMuted={isMuted}
        setIsMuted={setIsMuted}
        isMusicPlaying={isMusicPlaying}
        setIsMusicPlaying={setIsMusicPlaying}
        onOpenLeaderboard={() => setShowLeaderboard(true)}
        onOpenHowToPlay={() => setShowHowToPlay(true)}
        onResetCurrentGame={() => setIsPlaying(false)}
        isPlaying={isPlaying}
      />

      {/* Main Content Area */}
      <main className="flex-1 relative z-10">
        {!isPlaying ? (
          <DifficultySelector
            isDarkMode={isDarkMode}
            selectedDifficulty={selectedDifficulty}
            setSelectedDifficulty={setSelectedDifficulty}
            gameMode={gameMode}
            setGameMode={setGameMode}
            customMin={customMin}
            setCustomMin={setCustomMin}
            customMax={customMax}
            setCustomMax={setCustomMax}
            onStartGame={startNewRound}
          />
        ) : (
          <GameCard
            isDarkMode={isDarkMode}
            difficulty={selectedDifficulty}
            gameMode={gameMode}
            secretNumber={secretNumber}
            customMin={customMin}
            customMax={customMax}
            bestAttempts={currentBest}
            onGameWin={handleGameWin}
            onGameLose={handleGameLose}
            onResetGame={startNewRound}
            onChangeDifficulty={() => setIsPlaying(false)}
          />
        )}
      </main>

      {/* Victory Celebration Modal */}
      {showWinModal && lastWinStats && (
        <WinModal
          isDarkMode={isDarkMode}
          secretNumber={secretNumber}
          attemptsCount={lastWinStats.attempts}
          timeSeconds={lastWinStats.timeSeconds}
          difficulty={selectedDifficulty}
          gameMode={gameMode}
          onPlayAgain={startNewRound}
          onSaveScore={handleSaveScore}
        />
      )}

      {/* Loss/Out of Attempts Modal */}
      {showLossModal && (
        <LossModal
          isDarkMode={isDarkMode}
          secretNumber={secretNumber}
          timeSeconds={0}
          onRetry={startNewRound}
          onChangeDifficulty={() => setIsPlaying(false)}
        />
      )}

      {/* Leaderboard Modal */}
      {showLeaderboard && (
        <LeaderboardModal
          isDarkMode={isDarkMode}
          scores={scores}
          stats={stats}
          onClose={() => setShowLeaderboard(false)}
          onClearScores={handleClearScores}
        />
      )}

      {/* How To Play Modal */}
      {showHowToPlay && (
        <HowToPlayModal isDarkMode={isDarkMode} onClose={() => setShowHowToPlay(false)} />
      )}

      {/* Footer */}
      <footer
        className={`py-6 text-center text-xs relative z-10 border-t ${
          isDarkMode ? 'border-slate-800/60 text-slate-500' : 'border-slate-200 text-slate-400'
        }`}
      >
        <p className="font-orbitron font-semibold">
          🎯 NUMBER GUESSING GAME • CYBER EDITION
        </p>
      </footer>
    </div>
  );
}
