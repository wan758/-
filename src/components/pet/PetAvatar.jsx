import React from 'react';
import PetSpeciesSvg from './PetSpeciesSvg';

/** 情绪精灵 Avatar */
export default function PetAvatar({
  petType = 'rabbit',
  mood = 'calm',
  equipped = {},
  className = '',
  compact = true,
  stage = 2,
}) {
  const moodClass =
    mood === 'happy' ? 'pet-anim-happy' :
    mood === 'sad' ? 'pet-anim-sad' :
    mood === 'anxious' ? 'pet-anim-anxious' :
    'pet-anim-calm';

  return (
    <div className={`relative select-none ${className}`} aria-hidden>
      {/* 开心时的星星特效 */}
      {mood === 'happy' && (
        <div className="absolute -inset-5 pointer-events-none z-0">
          {[0, 1, 2, 3, 4].map((i) => (
            <span
              key={i}
              className="absolute text-amber-300 text-sm pet-star"
              style={{
                left: `${15 + i * 18}%`,
                top: `${-8 + i * 4}px`,
                animationDelay: `${i * 0.25}s`,
                fontSize: `${1 + i * 0.2}rem`,
              }}
            >
              {['✨', '⭐', '🌟', '💫', '⭐'][i]}
            </span>
          ))}
        </div>
      )}

      {/* 焦虑时的抖动特效 */}
      {mood === 'anxious' && (
        <div className="absolute -inset-3 pointer-events-none z-0">
          <span className="absolute left-1/2 top-0 text-lg pet-tremble" style={{ transform: 'translateX(-50%)' }}>
            💦
          </span>
        </div>
      )}

      {/* 平静时的柔和波纹 */}
      {mood === 'calm' && stage !== 1 && (
        <div className="absolute -inset-8 pointer-events-none z-0">
          <div className="pet-calm-ripple absolute inset-0 rounded-full border-2 border-teal-200 opacity-30" />
          <div className="pet-calm-ripple-2 absolute inset-0 rounded-full border border-blue-200 opacity-20" />
        </div>
      )}

      <div
        className={`relative z-[1] w-[72px] h-[72px] mx-auto overflow-visible ${moodClass} ${
          mood === 'sad' ? 'origin-bottom' : ''
        }`}
      >
        <div className="relative w-full h-full overflow-visible">
          <PetSpeciesSvg
            petType={petType}
            mood={mood}
            equipped={equipped}
            compact={compact}
            stage={stage}
          />
        </div>
      </div>
    </div>
  );
}
