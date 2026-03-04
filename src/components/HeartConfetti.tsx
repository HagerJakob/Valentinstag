import React, { useEffect, useState } from 'react';

/**
 * HeartConfetti - Animiertes Herz-Konfetti für besondere Momente
 */
interface Particle {
  id: number;
  x: number;
  y: number;
  rotation: number;
  duration: number;
  delay: number;
  size: number;
  emoji: string;
}

export const HeartConfetti: React.FC = () => {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    // Erstelle 30 Konfetti-Partikel
    const newParticles: Particle[] = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: -20,
      rotation: Math.random() * 360,
      duration: 2 + Math.random() * 2, // 2-4 Sekunden
      delay: Math.random() * 0.5,
      size: 20 + Math.random() * 20, // 20-40px
      emoji: ['❤️', '💕', '💖', '💗', '✨', '💘'][Math.floor(Math.random() * 6)]
    }));

    setParticles(newParticles);

    // Entferne Konfetti nach 5 Sekunden
    const timeout = setTimeout(() => {
      setParticles([]);
    }, 5000);

    return () => clearTimeout(timeout);
  }, []);

  if (particles.length === 0) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute animate-confetti-fall"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            fontSize: `${particle.size}px`,
            animationDuration: `${particle.duration}s`,
            animationDelay: `${particle.delay}s`,
            transform: `rotate(${particle.rotation}deg)`,
          }}
        >
          {particle.emoji}
        </div>
      ))}
    </div>
  );
};
