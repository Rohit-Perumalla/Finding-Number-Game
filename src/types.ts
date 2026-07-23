export type Difficulty = 'easy' | 'medium' | 'hard' | 'custom';

export type GameMode = 'classic' | 'challenge' | 'oracle';

export interface DifficultyConfig {
  id: Difficulty;
  name: string;
  min: number;
  max: number;
  maxAttempts: number;
  color: string;
  badgeBg: string;
  icon: string;
  description: string;
}

export type ProximityTemp = 'ice' | 'cold' | 'warm' | 'hot' | 'boiling';

export interface GuessEntry {
  number: number;
  hint: 'high' | 'low' | 'correct';
  diff: number;
  temp: ProximityTemp;
  timestamp: number;
}

export interface LeaderboardScore {
  id: string;
  playerName: string;
  difficulty: Difficulty;
  attempts: number;
  timeSeconds: number;
  score: number;
  mode: GameMode;
  date: string;
}

export interface GameStats {
  gamesPlayed: number;
  wins: number;
  bestAttempts: Record<Difficulty, number | null>;
  totalTimeSpentSeconds: number;
}
