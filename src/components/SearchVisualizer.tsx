import React from 'react';

interface SearchVisualizerProps {
  min: number;
  max: number;
  currentLow: number;
  currentHigh: number;
  lastGuess: number | null;
  isDarkMode: boolean;
}

export const SearchVisualizer: React.FC<SearchVisualizerProps> = ({
  min,
  max,
  currentLow,
  currentHigh,
  lastGuess,
  isDarkMode,
}) => {
  const totalRange = max - min;
  if (totalRange <= 0) return null;

  // Calculate percentage positions
  const lowPercent = Math.max(0, Math.min(100, ((currentLow - min) / totalRange) * 100));
  const highPercent = Math.max(0, Math.min(100, ((currentHigh - min) / totalRange) * 100));
  const activeWidthPercent = Math.max(1, highPercent - lowPercent);

  const lastGuessPercent =
    lastGuess !== null
      ? Math.max(0, Math.min(100, ((lastGuess - min) / totalRange) * 100))
      : null;

  return (
    <div className="w-full mb-6">
      <div className="flex items-center justify-between text-xs font-mono font-semibold mb-1.5">
        <span className="text-slate-400">Search Space:</span>
        <span className="text-cyan-400 font-orbitron">
          Range: [{currentLow} … {currentHigh}] ({currentHigh - currentLow + 1} candidates left)
        </span>
      </div>

      {/* Outer Track */}
      <div
        className={`relative h-4 w-full rounded-full border overflow-hidden ${
          isDarkMode ? 'bg-slate-950 border-slate-800' : 'bg-slate-200 border-slate-300'
        }`}
      >
        {/* Active narrowed search range bar */}
        <div
          className="absolute top-0 bottom-0 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 transition-all duration-500 rounded-full shadow-sm shadow-cyan-500/50"
          style={{
            left: `${lowPercent}%`,
            width: `${activeWidthPercent}%`,
          }}
        />

        {/* Last Guess Pin Marker */}
        {lastGuessPercent !== null && (
          <div
            className="absolute top-0 bottom-0 w-1 bg-amber-400 shadow-md shadow-amber-400 z-10 transition-all duration-300"
            style={{ left: `${lastGuessPercent}%` }}
          />
        )}
      </div>

      {/* Min / Max Labels */}
      <div className="flex justify-between text-[11px] font-mono text-slate-500 mt-1">
        <span>{min}</span>
        <span>{max}</span>
      </div>
    </div>
  );
};
