import React, { useMemo } from 'react';

const FloatingParticles = ({ theme = 'light', particlesCount = 12 }) => {
  const particles = useMemo(() => {
    const emojis = theme === 'dark' 
      ? ['✨', '🌙', '💫', '⭐', '🌟', '🌌', '🦋', '🌿', '🌸', '☁️', '💜', '🌊']
      : ['🌸', '✨', '☁️', '🌿', '💫', '🦋', '🌙', '⭐', '🌷', '🌟', '💖', '🌊'];
    
    return Array.from({ length: particlesCount }, (_, i) => {
      const emojiIndex = i % emojis.length;
      return {
        id: i,
        emoji: emojis[emojiIndex],
        left: Math.random() * 100,
        top: Math.random() * 100,
        delay: Math.random() * 8,
        duration: 12 + Math.random() * 8,
        size: 1 + Math.random() * 0.8,
        rotate: Math.random() * 15 - 7.5,
      };
    });
  }, [theme, particlesCount]);

  return (
    <div className="floating-particles">
      {particles.map((particle) => (
        <span
          key={particle.id}
          className="particle"
          style={{
            left: `${particle.left}%`,
            top: `${particle.top}%`,
            fontSize: `${1.2 * particle.size}rem`,
            animationDelay: `${particle.delay}s`,
            animationDuration: `${particle.duration}s`,
            transform: `rotate(${particle.rotate}deg)`,
          }}
        >
          {particle.emoji}
        </span>
      ))}
    </div>
  );
};

export default FloatingParticles;
