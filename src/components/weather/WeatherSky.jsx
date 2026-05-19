import React, { useMemo } from 'react';

const WeatherSky = ({ weather = 'sunny', isDark = false }) => {
  const weatherConfig = useMemo(() => {
    const configs = {
      sunny: {
        gradient: isDark
          ? 'linear-gradient(180deg, #1a1625 0%, #2d2640 50%, #3d2f50 100%)'
          : 'linear-gradient(180deg, #87ceeb 0%, #b8e0f8 40%, #fff9e6 100%)',
        particles: ['☀️', '✨', '🌤️', '💫'],
        overlay: isDark ? null : (
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-yellow-100/20" />
        ),
        animation: 'sunny',
      },
      starry: {
        gradient: isDark
          ? 'linear-gradient(180deg, #0a0812 0%, #1a1030 50%, #251a40 100%)'
          : 'linear-gradient(180deg, #1a1625 0%, #2d2640 50%, #3d2f50 100%)',
        particles: ['⭐', '✨', '🌟', '💫', '🌙', '✨'],
        overlay: null,
        animation: 'starry',
      },
      rainy: {
        gradient: isDark
          ? 'linear-gradient(180deg, #1a1625 0%, #252035 50%, #2a2440 100%)'
          : 'linear-gradient(180deg, #708090 0%, #9aa5b1 40%, #d1d5db 100%)',
        particles: ['💧', '🌧️', '💦', '🌧️', '💧'],
        overlay: (
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-100/10 to-transparent" />
        ),
        animation: 'rainy',
      },
      aurora: {
        gradient: isDark
          ? 'linear-gradient(180deg, #0f0a1a 0%, #1a1030 30%, #251540 60%, #1a0f30 100%)'
          : 'linear-gradient(180deg, #1a1625 0%, #2d2640 50%, #3d2f50 100%)',
        particles: ['✨', '🌌', '💫', '⭐', '🌟', '🦋'],
        overlay: (
          <div className="absolute inset-0 aurora-overlay opacity-60" />
        ),
        animation: 'aurora',
      },
    };
    return configs[weather] || configs.sunny;
  }, [weather, isDark]);

  const particles = useMemo(() => {
    return Array.from({ length: 15 }, (_, i) => ({
      id: i,
      emoji: weatherConfig.particles[i % weatherConfig.particles.length],
      left: Math.random() * 100,
      top: Math.random() * 60,
      delay: Math.random() * 8,
      duration: 10 + Math.random() * 10,
      size: 0.6 + Math.random() * 0.6,
      opacity: 0.3 + Math.random() * 0.5,
    }));
  }, [weatherConfig.particles]);

  return (
    <div
      className="absolute inset-0 overflow-hidden transition-all duration-1000"
      style={{ background: weatherConfig.gradient }}
    >
      {/* 天气粒子 */}
      <div className="absolute inset-0 pointer-events-none">
        {particles.map((p) => (
          <span
            key={p.id}
            className={`absolute floating-particle-${weatherConfig.animation}`}
            style={{
              left: `${p.left}%`,
              top: `${p.top}%`,
              fontSize: `${p.size}rem`,
              opacity: p.opacity,
              animationDelay: `${p.delay}s`,
              animationDuration: `${p.duration}s`,
            }}
          >
            {p.emoji}
          </span>
        ))}
      </div>

      {/* 天气叠加层 */}
      {weatherConfig.overlay}

      {/* 极光效果 */}
      {weather === 'aurora' && (
        <div className="aurora-waves" />
      )}

      {/* 雨天效果 */}
      {weather === 'rainy' && (
        <div className="rain-drops" />
      )}
    </div>
  );
};

export default WeatherSky;
