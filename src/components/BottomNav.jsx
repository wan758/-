import React, { useState, useEffect } from 'react';
import { ROUTES } from '../constants';

const ITEMS = [
  {
    id: ROUTES.HOME,
    label: '星球',
    emoji: '🌍',
    description: '首页',
    color: '#87e8de',
    glowColor: 'rgba(135, 232, 222, 0.4)',
  },
  {
    id: ROUTES.HEALING,
    label: '宇宙',
    emoji: '✨',
    description: '同频情绪',
    color: '#b8e0f8',
    glowColor: 'rgba(184, 224, 248, 0.4)',
  },
  {
    id: ROUTES.GARDEN,
    label: '花园',
    emoji: '🌸',
    description: '情绪成长',
    color: '#ffd3b6',
    glowColor: 'rgba(255, 211, 182, 0.4)',
  },
  {
    id: ROUTES.PET_SHOP,
    label: '小屋',
    emoji: '🏠',
    description: '萌宠养成',
    color: '#e8d5f7',
    glowColor: 'rgba(232, 213, 247, 0.4)',
  },
  {
    id: ROUTES.ME,
    label: '我',
    emoji: '💫',
    description: '个人中心',
    color: '#ffaaa5',
    glowColor: 'rgba(255, 170, 165, 0.4)',
  },
];

const NAVBAR_VISIBLE_ROUTES = [
  ROUTES.HOME,
  ROUTES.HEALING,
  ROUTES.GARDEN,
  ROUTES.PET_SHOP,
  ROUTES.ME,
];

const NavIcon = ({ item, isActive, isDark }) => {
  const [hoverOffset, setHoverOffset] = useState(0);

  return (
    <div
      className="relative flex items-center justify-center"
      style={{
        transform: `translateY(${hoverOffset}px)`,
        transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      }}
      onMouseEnter={() => setHoverOffset(-3)}
      onMouseLeave={() => setHoverOffset(0)}
    >
      <div
        className="absolute inset-0 rounded-full transition-all duration-300"
        style={{
          background: isActive
            ? `radial-gradient(circle, ${item.color}60 0%, transparent 70%)`
            : 'transparent',
          transform: isActive ? 'scale(1.8)' : 'scale(1)',
          opacity: isActive ? 0.8 : 0,
          filter: 'blur(8px)',
        }}
      />

      <div
        className="relative z-10 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300"
        style={{
          background: isActive
            ? isDark
              ? `linear-gradient(135deg, ${item.color}40 0%, ${item.color}20 100%)`
              : `linear-gradient(135deg, ${item.color}80 0%, ${item.color}50 100%)`
            : isDark
            ? 'rgba(255,255,255,0.05)'
            : 'rgba(255,255,255,0.7)',
          boxShadow: isActive
            ? isDark
              ? `0 0 20px ${item.color}50, 0 4px 12px rgba(0,0,0,0.3)`
              : `0 0 25px ${item.color}60, 0 6px 18px rgba(167,145,185,0.2)`
            : isDark
            ? '0 2px 8px rgba(0,0,0,0.2)'
            : '0 3px 10px rgba(167,145,185,0.12)',
          border: isActive
            ? `2px solid ${item.color}70`
            : isDark
            ? '1px solid rgba(255,255,255,0.1)'
            : '1.5px solid rgba(255,255,255,0.85)',
        }}
      >
        <span
          className="text-2xl select-none"
          style={{
            filter: isActive
              ? isDark
                ? `drop-shadow(0 0 8px ${item.color})`
                : `drop-shadow(0 0 6px ${item.color})`
              : 'none',
            transform: isActive ? 'scale(1.1)' : 'scale(1)',
            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          }}
        >
          {item.emoji}
        </span>
      </div>

      {isActive && (
        <div
          className="absolute -top-1 -right-1 w-3 h-3 rounded-full"
          style={{
            background: item.color,
            boxShadow: `0 0 10px ${item.color}`,
            animation: 'pulse-glow 2s ease-in-out infinite',
          }}
        />
      )}
    </div>
  );
};

export default function BottomNav({ currentPage, onNavigate, theme = 'light' }) {
  const [mounted, setMounted] = useState(false);
  const [indicatorPos, setIndicatorPos] = useState(0);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const activeIndex = ITEMS.findIndex((item) => item.id === currentPage);
    if (activeIndex !== -1) {
      setIndicatorPos(activeIndex);
    }
  }, [currentPage]);

  const isDark = theme === 'dark';
  const activeItem = ITEMS[indicatorPos] || ITEMS[0];
  const isInNavRoutes = NAVBAR_VISIBLE_ROUTES.includes(currentPage);
  const isValidNavItem = ITEMS.some((item) => item.id === currentPage);
  const shouldShow = isInNavRoutes || isValidNavItem;

  if (!shouldShow) {
    return null;
  }

  return (
    <nav
      className="fixed bottom-0 inset-x-0 z-40"
      style={{
        background: isDark
          ? 'linear-gradient(180deg, rgba(26, 22, 37, 0.88) 0%, rgba(26, 22, 37, 0.95) 100%)'
          : 'linear-gradient(180deg, rgba(254, 249, 243, 0.92) 0%, rgba(248, 246, 255, 0.95) 100%)',
        backdropFilter: 'blur(20px)',
        borderTop: isDark ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(255,255,255,0.7)',
        boxShadow: isDark
          ? '0 -8px 30px rgba(0,0,0,0.4), 0 0 40px rgba(168,230,207,0.05)'
          : '0 -8px 35px rgba(167,145,185,0.15), 0 0 30px rgba(255,211,182,0.05)',
      }}
    >
      <div
        className="absolute inset-x-0 top-0 h-16 pointer-events-none"
        style={{
          background: `linear-gradient(180deg, ${activeItem.color}15 0%, transparent 100%)`,
          opacity: 0.6,
        }}
      />

      <div className="relative max-w-lg mx-auto px-4 pt-3 pb-[calc(1rem+env(safe-area-inset-bottom,0px))]">
        <div className="relative grid grid-cols-5 gap-2">
          <div
            className="absolute top-0 h-full rounded-2xl transition-all duration-500 ease-out pointer-events-none"
            style={{
              background: `linear-gradient(135deg, ${activeItem.color}25 0%, ${activeItem.color}15 100%)`,
              border: `1.5px solid ${activeItem.color}40`,
              boxShadow: `0 4px 20px ${activeItem.glowColor}, inset 0 1px 0 rgba(255,255,255,0.1)`,
              gridColumn: `span 1`,
              left: `${(indicatorPos / 5) * 100}%`,
              width: '20%',
            }}
          />

          {ITEMS.map((item, index) => {
            const isActive = currentPage === item.id || indicatorPos === index;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate?.(item.id)}
                className="relative min-h-[64px] flex flex-col items-center justify-center gap-1.5 touch-manipulation transition-all duration-300 z-10"
                style={{
                  transform: mounted && isActive ? 'scale(1.05)' : 'scale(1)',
                }}
              >
                <NavIcon item={item} isActive={isActive} isDark={isDark} />

                <span
                  className="text-[10px] font-medium leading-tight text-center"
                  style={{
                    color: isActive
                      ? activeItem.color
                      : isDark
                      ? '#9a8da8'
                      : '#8a7f8c',
                    textShadow: isActive
                      ? `0 0 8px ${activeItem.color}60`
                      : 'none',
                    fontWeight: isActive ? 600 : 500,
                  }}
                >
                  {item.label}
                </span>

                {isActive && (
                  <div
                    className="absolute bottom-1 w-6 h-1 rounded-full"
                    style={{
                      background: `linear-gradient(90deg, transparent 0%, ${activeItem.color}60 50%, transparent 100%)`,
                      boxShadow: `0 0 10px ${activeItem.color}80`,
                    }}
                  />
                )}
              </button>
            );
          })}
        </div>

        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {ITEMS.map((item, index) => (
            <div
              key={item.id}
              className="absolute w-1 h-1 rounded-full transition-all duration-1000"
              style={{
                background: item.color,
                left: `${15 + index * 18}%`,
                top: '20%',
                opacity: currentPage === item.id || indicatorPos === index ? 0.6 : 0.2,
                boxShadow: `0 0 6px ${item.color}`,
                animation: `floatParticle ${8 + index * 2}s ease-in-out infinite`,
                animationDelay: `${index * 0.5}s`,
              }}
            />
          ))}
        </div>
      </div>

      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-1 rounded-b-full"
        style={{
          background: `linear-gradient(180deg, ${activeItem.color}30 0%, transparent 100%)`,
          opacity: 0.5,
        }}
      />
    </nav>
  );
}
