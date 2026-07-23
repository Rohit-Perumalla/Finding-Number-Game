import confetti from 'canvas-confetti';

export function triggerWinConfetti() {
  // Center blast
  confetti({
    particleCount: 100,
    spread: 80,
    origin: { y: 0.6 },
    colors: ['#06B6D4', '#3B82F6', '#8B5CF6', '#FACC15', '#22C55E'],
  });

  // Left fireworks burst
  setTimeout(() => {
    confetti({
      particleCount: 60,
      angle: 60,
      spread: 55,
      origin: { x: 0, y: 0.7 },
      colors: ['#06B6D4', '#3B82F6', '#22C55E'],
    });
  }, 250);

  // Right fireworks burst
  setTimeout(() => {
    confetti({
      particleCount: 60,
      angle: 120,
      spread: 55,
      origin: { x: 1, y: 0.7 },
      colors: ['#8B5CF6', '#FACC15', '#EC4899'],
    });
  }, 400);
}
