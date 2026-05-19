import React, { useState } from 'react';
import { Heart, Mic, Sticker, Palette } from 'lucide-react';

const EmotionPlanetInput = ({
  isDark = false,
  onExpand = () => {},
  onCollapse = () => {},
  isExpanded = false,
}) => {
  const [hoveredOption, setHoveredOption] = useState(null);

  const inputOptions = [
    { id: 'text', icon: Heart, label: '文字倾诉', emoji: '💭', color: '#ffaaa5' },
    { id: 'voice', icon: Mic, label: '语音倾诉', emoji: '🎤', color: '#87e8de' },
    { id: 'sticker', icon: Sticker, label: '心情贴纸', emoji: '🎀', color: '#ffd3b6' },
    { id: 'color', icon: Palette, label: '情绪颜色', emoji: '🎨', color: '#e8d5f7' },
  ];

  const handleOptionClick = (optionId) => {
    onExpand(optionId);
  };

  return (
    <div className="relative flex flex-col items-center">
      {/* 主星球球体 */}
      <button
        type="button"
        onClick={() => !isExpanded && onExpand('text')}
        className={`relative w-44 h-44 rounded-full transition-all duration-500 cursor-pointer ${
          isExpanded ? 'scale-100' : 'hover:scale-105'
        }`}
        style={{
          background: isDark
            ? 'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.15) 0%, rgba(168,230,207,0.2) 40%, rgba(135,232,222,0.15) 100%)'
            : 'radial-gradient(circle at 30% 30%, rgba(255,255,255,1) 0%, rgba(255,211,182,0.8) 40%, rgba(255,170,165,0.6) 100%)',
          boxShadow: isDark
            ? '0 0 40px rgba(168,230,207,0.3), 0 0 80px rgba(135,232,222,0.2), inset 0 0 30px rgba(255,255,255,0.1)'
            : '0 0 50px rgba(255,211,182,0.4), 0 0 100px rgba(255,170,165,0.2), inset 0 0 40px rgba(255,255,255,0.8)',
        }}
      >
        {/* 呼吸光环 */}
        <div
          className="absolute inset-0 rounded-full glow-breathe"
          style={{
            background: isDark
              ? 'radial-gradient(circle at 50% 50%, rgba(168,230,207,0.2) 0%, transparent 60%)'
              : 'radial-gradient(circle at 50% 50%, rgba(255,211,182,0.3) 0%, transparent 60%)',
          }}
        />

        {/* 内部光芒 */}
        <div
          className="absolute inset-4 rounded-full"
          style={{
            background: isDark
              ? 'radial-gradient(circle at 40% 40%, rgba(135,232,222,0.3) 0%, transparent 60%)'
              : 'radial-gradient(circle at 40% 40%, rgba(255,255,255,0.9) 0%, transparent 50%)',
          }}
        />

        {/* 中心图标 */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          {!isExpanded ? (
            <>
              <div className="glow-breathe mb-2">
                <Heart
                  size={40}
                  style={{
                    color: isDark ? '#87e8de' : '#ff8f7a',
                    filter: isDark
                      ? 'drop-shadow(0 0 15px rgba(135,232,222,0.6))'
                      : 'drop-shadow(0 0 10px rgba(255,143,122,0.5))',
                  }}
                  fill="currentColor"
                />
              </div>
              <span className="text-sm font-medium mt-2" style={{ color: isDark ? '#f0e8f7' : '#5a4d61' }}>
                点击倾诉
              </span>
            </>
          ) : (
            <div className="text-center">
              <span className="text-4xl">💗</span>
            </div>
          )}
        </div>
      </button>

      {/* 展开选项 */}
      {isExpanded && (
        <div className="mt-6 grid grid-cols-4 gap-3 w-full max-w-sm animate-scale-in">
          {inputOptions.map((option) => {
            const Icon = option.icon;
            const isHovered = hoveredOption === option.id;

            return (
              <button
                key={option.id}
                type="button"
                onClick={() => handleOptionClick(option.id)}
                onMouseEnter={() => setHoveredOption(option.id)}
                onMouseLeave={() => setHoveredOption(null)}
                className="flex flex-col items-center gap-2 p-3 rounded-2xl transition-all duration-300"
                style={{
                  background: isHovered
                    ? isDark
                      ? `${option.color}30`
                      : `${option.color}50`
                    : isDark
                    ? 'rgba(255,255,255,0.08)'
                    : 'rgba(255,255,255,0.7)',
                  border: isHovered
                    ? `2px solid ${option.color}`
                    : isDark
                    ? '1px solid rgba(255,255,255,0.15)'
                    : '1.5px solid rgba(255,255,255,0.9)',
                  boxShadow: isHovered
                    ? isDark
                      ? `0 8px 25px rgba(0,0,0,0.3), 0 0 20px ${option.color}30`
                      : `0 10px 30px rgba(167,145,185,0.2), 0 0 15px ${option.color}40`
                    : isDark
                    ? '0 4px 12px rgba(0,0,0,0.2)'
                    : '0 5px 15px rgba(167,145,185,0.12)',
                  transform: isHovered ? 'scale(1.08) translateY(-4px)' : 'scale(1)',
                }}
              >
                <span className="text-2xl">{option.emoji}</span>
                <span
                  className="text-xs font-medium"
                  style={{ color: isDark ? '#c5b8d3' : '#5a4d61' }}
                >
                  {option.label}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* 装饰光环 */}
      {!isExpanded && (
        <>
          <div
            className="absolute w-52 h-52 rounded-full -z-10"
            style={{
              background: isDark
                ? 'radial-gradient(circle, rgba(135,232,222,0.15) 0%, transparent 70%)'
                : 'radial-gradient(circle, rgba(255,211,182,0.2) 0%, transparent 70%)',
              animation: 'pulse-glow 4s ease-in-out infinite',
            }}
          />
          <div
            className="absolute w-60 h-60 rounded-full -z-20"
            style={{
              background: isDark
                ? 'radial-gradient(circle, rgba(168,230,207,0.1) 0%, transparent 70%)'
                : 'radial-gradient(circle, rgba(255,170,165,0.1) 0%, transparent 70%)',
              animation: 'pulse-glow 4s ease-in-out infinite 1s',
            }}
          />
        </>
      )}
    </div>
  );
};

export default EmotionPlanetInput;
