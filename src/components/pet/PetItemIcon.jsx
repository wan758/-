import React from 'react';

const CLAY_ICON = {
  CircleDot: { emoji: '🍄', bg: 'from-[#ffe8cf] to-[#ffd3b1]' },
  Palette: { emoji: '🎨', bg: 'from-[#ffe9f5] to-[#ffd8eb]' },
  PartyPopper: { emoji: '🎉', bg: 'from-[#fff1cc] to-[#ffe0a8]' },
  Ribbon: { emoji: '🎀', bg: 'from-[#ffe1ef] to-[#ffcfe5]' },
  Waves: { emoji: '🧶', bg: 'from-[#e7f7ee] to-[#d3efdf]' },
  Shirt: { emoji: '🧥', bg: 'from-[#e7f3ff] to-[#d7e8ff]' },
  Glasses: { emoji: '👓', bg: 'from-[#f2ecff] to-[#e5dbff]' },
  Star: { emoji: '⭐', bg: 'from-[#fff4cf] to-[#ffe7aa]' },
  Sun: { emoji: '🕶️', bg: 'from-[#ffeecf] to-[#ffdfaa]' },
  Sparkles: { emoji: '✨', bg: 'from-[#fff2cf] to-[#ffe5b3]' },
  CloudRain: { emoji: '🌧️', bg: 'from-[#e8f4ff] to-[#d9ebff]' },
  Heart: { emoji: '💗', bg: 'from-[#ffe4ec] to-[#ffd4df]' },
  Cloud: { emoji: '☁️', bg: 'from-[#edf6ff] to-[#e0efff]' },
  Backpack: { emoji: '🎒', bg: 'from-[#e8f7f2] to-[#d8f1e9]' },
  Circle: { emoji: '🫧', bg: 'from-[#f5eeff] to-[#ebe1ff]' },
  Bell: { emoji: '🔔', bg: 'from-[#fff1d8] to-[#ffe4b6]' },
  Flower2: { emoji: '🌼', bg: 'from-[#fff7d9] to-[#ffebba]' },
  Moon: { emoji: '🌙', bg: 'from-[#f1ecff] to-[#e6ddff]' },
};

/** 黏土贴片图标：替换线稿风 */
export default function PetItemIcon({ iconName, size = 20, className = '' }) {
  const meta = CLAY_ICON[iconName] || CLAY_ICON.Sparkles;
  const wrap = Math.round(size * 1.3);
  return (
    <span
      className={`relative inline-flex items-center justify-center rounded-[999px] bg-gradient-to-br ${meta.bg} shadow-[0_2px_6px_rgba(141,117,92,0.2)] border border-white/80 ${className}`}
      style={{ width: wrap, height: wrap }}
      aria-hidden
    >
      <span className="absolute inset-[1px] rounded-[999px] bg-white/25" />
      <span style={{ fontSize: Math.max(10, Math.round(size * 0.62)), lineHeight: 1 }} className="relative z-10">
        {meta.emoji}
      </span>
    </span>
  );
}
