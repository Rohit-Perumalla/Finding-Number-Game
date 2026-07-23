import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowUp,
  ArrowDown,
  Target,
  RotateCcw,
  Clock,
  Trophy,
  Sparkles,
  Zap,
  HelpCircle,
  Flame,
  Thermometer,
} from 'lucide-react';
import { Difficulty, GameMode, GuessEntry, ProximityTemp } from '../types';
import { DIFFICULTY_CONFIGS } from '../data/difficulties';
import { soundEngine } from '../utils/soundEngine';
import { SearchVisualizer } from './SearchVisualizer';

interface GameCardProps {
  isDarkMode: boolean;
  difficulty: Difficulty;
  gameMode: GameMode;
  secretNumber: number;
  customMin: number;
  customMax: number;
  bestAttempts: number | null;
  onGameWin: (attempts: number, timeSeconds: number) => void;
  onGameLose: (timeSeconds: number) => void;
  onResetGame: () => void;
  onChangeDifficulty: () => void;
}

export const GameCard: React.FC<GameCardProps> = ({
  isDarkMode,
  difficulty,
  gameMode,
  secretNumber,
  customMin,
  customMax,
  bestAttempts,
  onGameWin,
  onGameLose,
  onResetGame,
  onChangeDifficulty,
}) => {
  const config = DIFFICULTY_CONFIGS[difficulty] || DIFFICULTY_CONFIGS['medium'];
  const minRange = difficulty === 'custom' ? customMin : config.min;
  const maxRange = difficulty === 'custom' ? customMax : config.max;
  const maxAttempts = config.maxAttempts;

  const [inputVal, setInputVal] = useState<string>('');
  const [guesses, setGuesses] = useState<GuessEntry[]>([]);
  const [feedback, setFeedback] = useState<{
    text: string;
    type: 'high' | 'low' | 'correct' | null;
    temp: ProximityTemp | null;
  }>({ text: '', type: null, temp: null });

  const [currentLowBound, setCurrentLowBound] = useState<number>(minRange);
  const [currentHighBound, setCurrentHighBound] = useState<number>(maxRange);
  const [isShaking, setIsShaking] = useState(false);
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [aiHint, setAiHint] = useState<string | null>(null);
  const [aiLoading, setAiLoading] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);

  // Focus input on mount
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // Timer stopwatch
  useEffect(() => {
    const interval = setInterval(() => {
      setTimerSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Format seconds into MM:SS
  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60)
      .toString()
      .padStart(2, '0');
    const s = (secs % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  // Calculate Proximity Temperature
  const getTemperature = (guessNum: number, secret: number, range: number): ProximityTemp => {
    const diff = Math.abs(guessNum - secret);
    const ratio = diff / range;

    if (ratio <= 0.03) return 'boiling';
    if (ratio <= 0.08) return 'hot';
    if (ratio <= 0.18) return 'warm';
    if (ratio <= 0.35) return 'cold';
    return 'ice';
  };

  const getTempDetails = (temp: ProximityTemp | null) => {
    switch (temp) {
      case 'boiling':
        return { label: 'BOILING HOT! 🔥', color: 'text-amber-400 bg-amber-500/20 border-amber-500/40' };
      case 'hot':
        return { label: 'VERY WARM! ☀️', color: 'text-yellow-400 bg-yellow-500/20 border-yellow-500/40' };
      case 'warm':
        return { label: 'WARM 🌤️', color: 'text-cyan-300 bg-cyan-500/20 border-cyan-500/40' };
      case 'cold':
        return { label: 'COLD ❄️', color: 'text-blue-400 bg-blue-500/20 border-blue-500/40' };
      case 'ice':
        return { label: 'ICE COLD 🧊', color: 'text-slate-400 bg-slate-800/40 border-slate-700/40' };
      default:
        return { label: '', color: '' };
    }
  };

  const handleGuess = (e?: React.FormEvent) => {
    if (e) e.preventDefault();

    const num = parseInt(inputVal, 10);
    if (isNaN(num)) return;

    if (num < minRange || num > maxRange) {
      soundEngine.playGuessHigh();
      setIsShaking(true);
      setTimeout(() => setIsShaking(false), 400);
      setFeedback({
        text: `Please enter a number between ${minRange} and ${maxRange}!`,
        type: null,
        temp: null,
      });
      return;
    }

    const rangeSize = maxRange - minRange;
    const temp = getTemperature(num, secretNumber, rangeSize);
    const diff = Math.abs(num - secretNumber);

    let hintType: 'high' | 'low' | 'correct';
    if (num > secretNumber) {
      hintType = 'high';
      soundEngine.playGuessHigh();
      setFeedback({ text: '🔼 Too High!', type: 'high', temp });
      setCurrentHighBound((prev) => Math.min(prev, num - 1));
      setIsShaking(true);
      setTimeout(() => setIsShaking(false), 400);
    } else if (num < secretNumber) {
      hintType = 'low';
      soundEngine.playGuessLow();
      setFeedback({ text: '🔽 Too Low!', type: 'low', temp });
      setCurrentLowBound((prev) => Math.max(prev, num + 1));
      setIsShaking(true);
      setTimeout(() => setIsShaking(false), 400);
    } else {
      hintType = 'correct';
      soundEngine.playWinFanfare();
      setFeedback({ text: '🎯 Correct!', type: 'correct', temp: 'boiling' });
    }

    const newEntries: GuessEntry[] = [
      { number: num, hint: hintType, diff, temp, timestamp: Date.now() },
      ...guesses,
    ];
    setGuesses(newEntries);
    setInputVal('');

    // Check Win
    if (hintType === 'correct') {
      setTimeout(() => {
        onGameWin(newEntries.length, timerSeconds);
      }, 500);
      return;
    }

    // Check Loss for Challenge mode
    if (gameMode === 'challenge' && newEntries.length >= maxAttempts) {
      soundEngine.playLoseBuzzer();
      setTimeout(() => {
        onGameLose(timerSeconds);
      }, 500);
    }
  };

  const handleQuickAdjust = (delta: number) => {
    soundEngine.playClick();
    const curr = parseInt(inputVal, 10);
    const base = isNaN(curr) ? Math.floor((currentLowBound + currentHighBound) / 2) : curr;
    const next = Math.max(minRange, Math.min(maxRange, base + delta));
    setInputVal(next.toString());
  };

  // Generate AI Clue
  const generateAiHint = () => {
    soundEngine.playClick();
    setAiLoading(true);

    setTimeout(() => {
      setAiLoading(false);
      const hints: string[] = [];

      if (secretNumber % 2 === 0) {
        hints.push('💡 Oracle Hint: The secret number is EVEN.');
      } else {
        hints.push('💡 Oracle Hint: The secret number is ODD.');
      }

      if (secretNumber % 5 === 0) {
        hints.push('💡 Oracle Hint: The secret number is divisible by 5.');
      }

      if (secretNumber > (minRange + maxRange) / 2) {
        hints.push(`💡 Oracle Hint: The number is in the UPPER half of ${minRange}–${maxRange}.`);
      } else {
        hints.push(`💡 Oracle Hint: The number is in the LOWER half of ${minRange}–${maxRange}.`);
      }

      const digitSum = secretNumber
        .toString()
        .split('')
        .reduce((a, b) => a + parseInt(b, 10), 0);
      hints.push(`💡 Oracle Hint: The sum of digits is ${digitSum}.`);

      const chosen = hints[Math.floor(Math.random() * hints.length)];
      setAiHint(chosen);
    }, 400);
  };

  // Compute glowing dynamic border class based on latest temperature
  const latestTemp = guesses.length > 0 ? guesses[0].temp : null;
  let glowBorderClass = 'border-slate-800 shadow-lg shadow-cyan-500/10';
  if (latestTemp === 'boiling') {
    glowBorderClass = 'border-amber-400 ring-2 ring-amber-400/50 glow-gold';
  } else if (latestTemp === 'hot') {
    glowBorderClass = 'border-rose-500 ring-1 ring-rose-500/40 glow-purple';
  } else if (latestTemp === 'warm') {
    glowBorderClass = 'border-cyan-400 glow-cyan';
  } else if (latestTemp === 'cold') {
    glowBorderClass = 'border-blue-500 glow-blue';
  }

  const remainingAttempts = maxAttempts - guesses.length;
  const attemptsRatio = Math.max(0, remainingAttempts / maxAttempts);

  return (
    <div className="max-w-2xl mx-auto px-4 py-6 sm:py-10">
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className={`rounded-3xl p-6 sm:p-8 border transition-all duration-500 ${
          isDarkMode ? 'glass-panel' : 'glass-panel-light'
        } ${glowBorderClass}`}
      >
        {/* Header Stats Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-slate-700/40 mb-6">
          <div className="flex items-center gap-2">
            <span
              className={`text-xs font-orbitron font-bold px-3 py-1 rounded-full border ${config.badgeBg}`}
            >
              {config.name} ({minRange}–{maxRange})
            </span>
            <button
              onClick={() => {
                soundEngine.playClick();
                onChangeDifficulty();
              }}
              className="text-xs text-cyan-400 hover:underline font-poppins"
            >
              Change
            </button>
          </div>

          <div className="flex items-center gap-4 text-xs font-mono">
            {/* Stopwatch */}
            <div className="flex items-center gap-1.5 text-slate-300">
              <Clock className="w-3.5 h-3.5 text-cyan-400" />
              <span>{formatTime(timerSeconds)}</span>
            </div>

            {/* Best Score */}
            <div className="flex items-center gap-1.5 text-amber-400">
              <Trophy className="w-3.5 h-3.5" />
              <span>Best: {bestAttempts ? `${bestAttempts} tries` : 'None'}</span>
            </div>
          </div>
        </div>

        {/* Survival Mode Progress Bar */}
        {gameMode === 'challenge' && (
          <div className="mb-6">
            <div className="flex justify-between text-xs font-orbitron font-semibold mb-1.5">
              <span className="text-slate-400">Remaining Attempts:</span>
              <span
                className={
                  remainingAttempts <= 2
                    ? 'text-rose-400 animate-pulse font-bold'
                    : 'text-cyan-400 font-bold'
                }
              >
                {remainingAttempts} / {maxAttempts}
              </span>
            </div>

            <div
              className={`h-2.5 w-full rounded-full border overflow-hidden ${
                isDarkMode ? 'bg-slate-950 border-slate-800' : 'bg-slate-200 border-slate-300'
              }`}
            >
              <div
                className={`h-full transition-all duration-300 rounded-full ${
                  attemptsRatio <= 0.3
                    ? 'bg-rose-500 shadow-sm shadow-rose-500'
                    : attemptsRatio <= 0.6
                    ? 'bg-amber-500 shadow-sm shadow-amber-500'
                    : 'bg-emerald-500 shadow-sm shadow-emerald-500'
                }`}
                style={{ width: `${attemptsRatio * 100}%` }}
              />
            </div>
          </div>
        )}

        {/* Search Range Visualizer Bar */}
        <SearchVisualizer
          min={minRange}
          max={maxRange}
          currentLow={currentLowBound}
          currentHigh={currentHighBound}
          lastGuess={guesses.length > 0 ? guesses[0].number : null}
          isDarkMode={isDarkMode}
        />

        {/* Feedback Section */}
        <AnimatePresence mode="wait">
          {feedback.text && (
            <motion.div
              key={feedback.text}
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10 }}
              className="text-center mb-6"
            >
              <div
                className={`inline-flex flex-col items-center px-6 py-3 rounded-2xl border text-center ${
                  feedback.type === 'high'
                    ? 'bg-rose-500/10 border-rose-500/30 text-rose-400'
                    : feedback.type === 'low'
                    ? 'bg-blue-500/10 border-blue-500/30 text-blue-400'
                    : 'bg-emerald-500/20 border-emerald-500/40 text-emerald-400'
                }`}
              >
                <span className="font-orbitron font-extrabold text-2xl sm:text-3xl tracking-wide mb-1">
                  {feedback.text}
                </span>

                {feedback.temp && (
                  <span
                    className={`text-xs font-bold font-mono px-2.5 py-0.5 rounded-full border mt-1 ${
                      getTempDetails(feedback.temp).color
                    }`}
                  >
                    Proximity: {getTempDetails(feedback.temp).label}
                  </span>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Guess Form & Input */}
        <form onSubmit={handleGuess} className="mb-6">
          <div className={`relative mb-3 ${isShaking ? 'animate-shake' : ''}`}>
            <input
              ref={inputRef}
              type="number"
              min={minRange}
              max={maxRange}
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder={`Enter a number (${currentLowBound}–${currentHighBound})`}
              className={`w-full py-4 px-6 text-center text-3xl sm:text-4xl font-mono font-bold rounded-2xl border transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-cyan-500/50 ${
                isDarkMode
                  ? 'bg-slate-950/90 border-slate-700 text-cyan-300 placeholder-slate-600'
                  : 'bg-white border-slate-300 text-slate-900 placeholder-slate-400 shadow-inner'
              }`}
            />

            {/* Target icon inside input */}
            <div className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none">
              <Target className="w-6 h-6 text-cyan-500/60" />
            </div>
          </div>

          {/* Quick Adjustment Increment Buttons */}
          <div className="flex justify-center gap-2 mb-6">
            <button
              type="button"
              onClick={() => handleQuickAdjust(-10)}
              className={`px-3 py-1.5 rounded-xl border text-xs font-mono font-bold transition-all ${
                isDarkMode
                  ? 'bg-slate-800/60 border-slate-700 text-slate-300 hover:text-cyan-400 hover:border-cyan-500/40'
                  : 'bg-slate-100 border-slate-300 text-slate-700 hover:bg-slate-200'
              }`}
            >
              -10
            </button>
            <button
              type="button"
              onClick={() => handleQuickAdjust(-1)}
              className={`px-3 py-1.5 rounded-xl border text-xs font-mono font-bold transition-all ${
                isDarkMode
                  ? 'bg-slate-800/60 border-slate-700 text-slate-300 hover:text-cyan-400 hover:border-cyan-500/40'
                  : 'bg-slate-100 border-slate-300 text-slate-700 hover:bg-slate-200'
              }`}
            >
              -1
            </button>
            <button
              type="button"
              onClick={() => handleQuickAdjust(1)}
              className={`px-3 py-1.5 rounded-xl border text-xs font-mono font-bold transition-all ${
                isDarkMode
                  ? 'bg-slate-800/60 border-slate-700 text-slate-300 hover:text-cyan-400 hover:border-cyan-500/40'
                  : 'bg-slate-100 border-slate-300 text-slate-700 hover:bg-slate-200'
              }`}
            >
              +1
            </button>
            <button
              type="button"
              onClick={() => handleQuickAdjust(10)}
              className={`px-3 py-1.5 rounded-xl border text-xs font-mono font-bold transition-all ${
                isDarkMode
                  ? 'bg-slate-800/60 border-slate-700 text-slate-300 hover:text-cyan-400 hover:border-cyan-500/40'
                  : 'bg-slate-100 border-slate-300 text-slate-700 hover:bg-slate-200'
              }`}
            >
              +10
            </button>
          </div>

          {/* Submit Guess Button */}
          <button
            type="submit"
            className="w-full py-4 rounded-2xl font-orbitron font-extrabold text-lg text-white bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 shadow-lg shadow-cyan-500/30 hover:shadow-cyan-500/60 hover:scale-[1.01] active:scale-[0.99] transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
          >
            <Zap className="w-5 h-5 fill-white" />
            <span>SUBMIT GUESS</span>
          </button>
        </form>

        {/* AI Oracle Clue / Hint Generator */}
        {(gameMode === 'oracle' || guesses.length >= 3) && (
          <div className="mb-6 p-4 rounded-2xl border border-purple-500/30 bg-purple-500/10 text-xs">
            <div className="flex items-center justify-between mb-2">
              <span className="font-orbitron font-bold text-purple-400 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4" /> AI Oracle Hint Assistant
              </span>
              <button
                type="button"
                onClick={generateAiHint}
                disabled={aiLoading}
                className="px-3 py-1 rounded-lg bg-purple-600 hover:bg-purple-500 text-white font-semibold transition-all"
              >
                {aiLoading ? 'Thinking…' : 'Get AI Hint'}
              </button>
            </div>
            {aiHint && (
              <p className="font-poppins text-slate-200 bg-purple-950/60 p-2.5 rounded-xl border border-purple-500/20">
                {aiHint}
              </p>
            )}
          </div>
        )}

        {/* Previous Guesses Log */}
        <div>
          <div className="flex items-center justify-between text-xs font-orbitron font-bold text-slate-400 mb-3">
            <span>Attempt History ({guesses.length})</span>
            {guesses.length > 0 && <span>Latest First</span>}
          </div>

          {guesses.length === 0 ? (
            <div className="text-center py-6 text-xs text-slate-500 font-poppins italic">
              No guesses submitted yet. Type a number above and hit Submit Guess!
            </div>
          ) : (
            <div className="flex flex-wrap gap-2 max-h-40 overflow-y-auto no-scrollbar p-1">
              {guesses.map((g, idx) => {
                const isHigh = g.hint === 'high';
                const isLow = g.hint === 'low';
                const isCorrect = g.hint === 'correct';

                return (
                  <motion.div
                    key={g.timestamp}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className={`px-3 py-1.5 rounded-xl border text-xs font-mono font-bold flex items-center gap-1.5 ${
                      isCorrect
                        ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-300'
                        : isHigh
                        ? 'bg-rose-500/15 border-rose-500/30 text-rose-300'
                        : 'bg-blue-500/15 border-blue-500/30 text-blue-300'
                    }`}
                  >
                    <span>#{guesses.length - idx}:</span>
                    <span className="text-sm font-extrabold">{g.number}</span>
                    {isHigh && <ArrowUp className="w-3.5 h-3.5 text-rose-400" />}
                    {isLow && <ArrowDown className="w-3.5 h-3.5 text-blue-400" />}
                    {isCorrect && <Target className="w-3.5 h-3.5 text-emerald-400" />}
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};
