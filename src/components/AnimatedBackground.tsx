import React, { useMemo } from 'react';
import { motion } from 'motion/react';

interface AnimatedBackgroundProps {
  isDarkMode?: boolean;
}

export const AnimatedBackground: React.FC<AnimatedBackgroundProps> = ({ isDarkMode = true }) => {
  // Generate floating numbers with randomized positions, speeds, and opacities
  const floatingNumbers = useMemo(() => {
    const nums = [7, 42, 99, 1, 88, 23, 500, 314, 777, 12, 100, 404, 808, 13, 33, 69, 101, 256];
    return Array.from({ length: 24 }).map((_, i) => ({
      id: i,
      val: nums[i % nums.length],
      left: Math.random() * 95,
      top: Math.random() * 95,
      duration: 12 + Math.random() * 18,
      delay: Math.random() * 5,
      fontSize: 14 + Math.floor(Math.random() * 24),
    }));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Background radial light pods */}
      <div
        className={`absolute -top-40 -left-40 w-96 h-96 rounded-full filter blur-[120px] transition-colors duration-700 ${
          isDarkMode ? 'bg-cyan-500/15' : 'bg-cyan-400/25'
        }`}
      />
      <div
        className={`absolute top-1/3 -right-40 w-96 h-96 rounded-full filter blur-[140px] transition-colors duration-700 ${
          isDarkMode ? 'bg-purple-600/15' : 'bg-purple-400/20'
        }`}
      />
      <div
        className={`absolute -bottom-40 left-1/3 w-96 h-96 rounded-full filter blur-[130px] transition-colors duration-700 ${
          isDarkMode ? 'bg-blue-600/15' : 'bg-blue-400/20'
        }`}
      />

      {/* Grid line overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]"
        style={{
          backgroundImage: `radial-gradient(circle, #38bdf8 1px, transparent 1px)`,
          backgroundSize: '32px 32px',
        }}
      />

      {/* Floating Glowing Numbers */}
      {floatingNumbers.map((num) => (
        <motion.div
          key={num.id}
          className={`absolute font-orbitron font-bold select-none transition-colors ${
            isDarkMode ? 'text-cyan-400/20 drop-shadow-[0_0_8px_rgba(6,182,212,0.3)]' : 'text-slate-400/25'
          }`}
          style={{
            left: `${num.left}%`,
            top: `${num.top}%`,
            fontSize: `${num.fontSize}px`,
          }}
          animate={{
            y: [0, -35, 0],
            x: [0, 15, 0],
            opacity: [0.1, 0.35, 0.1],
            scale: [0.95, 1.1, 0.95],
          }}
          transition={{
            duration: num.duration,
            repeat: Infinity,
            delay: num.delay,
            ease: 'easeInOut',
          }}
        >
          {num.val}
        </motion.div>
      ))}
    </div>
  );
};
