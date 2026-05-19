import React from 'react';
import { Sparkles, Users, Heart, Star } from 'lucide-react';
import PetAvatar from '../pet/PetAvatar';

const HomeWidgets = ({
  isDark = false,
  dailyEncouragement = '',
  petStatus = null,
  petMood = 'idle',
  synchronizedCount = 0,
  emotionEnergy = 0,
}) => {
  const energyPercent = Math.min(100, Math.max(0, emotionEnergy));

  const widgets = [
    {
      id: 'companion',
      icon: Sparkles,
      label: '今日陪伴语',
      content: dailyEncouragement,
      gradient: isDark
        ? 'linear-gradient(135deg, rgba(255,249,230,0.15) 0%, rgba(255,220,149,0.08) 100%)'
        : 'linear-gradient(135deg, #fff9e8 0%, #fff4d6 100%)',
      borderColor: '#ffdc95',
      textColor: isDark ? '#f0e8f7' : '#5a4d61',
      subTextColor: isDark ? '#c5b8d3' : '#7a6e82',
    },
    {
      id: 'energy',
      icon: Heart,
      label: '情绪能量',
      content: `${emotionEnergy}%`,
      gradient: isDark
        ? 'linear-gradient(135deg, rgba(255,170,165,0.2) 0%, rgba(255,211,182,0.15) 100%)'
        : 'linear-gradient(135deg, #ffe8df 0%, #fff0ea 100%)',
      borderColor: '#ffaaa5',
      textColor: isDark ? '#f0e8f7' : '#5a4d61',
      subTextColor: isDark ? '#c5b8d3' : '#7a6e82',
    },
    {
      id: 'synchronized',
      icon: Users,
      label: '同频伙伴',
      content: `${synchronizedCount}人在场`,
      gradient: isDark
        ? 'linear-gradient(135deg, rgba(168,230,207,0.2) 0%, rgba(135,232,222,0.15) 100%)'
        : 'linear-gradient(135deg, #e8f7ef 0%, #dff4e9 100%)',
      borderColor: '#87e8de',
      textColor: isDark ? '#f0e8f7' : '#5a4d61',
      subTextColor: isDark ? '#c5b8d3' : '#7a6e82',
    },
    {
      id: 'pet',
      icon: Star,
      label: '萌宠状态',
      content: null,
      gradient: isDark
        ? 'linear-gradient(135deg, rgba(232,213,247,0.2) 0%, rgba(184,224,248,0.15) 100%)'
        : 'linear-gradient(135deg, #f5eef9 0%, #e8f0f9 100%)',
      borderColor: '#e8d5f7',
      textColor: isDark ? '#f0e8f7' : '#5a4d61',
      subTextColor: isDark ? '#c5b8d3' : '#7a6e82',
      isPet: true,
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-3">
      {widgets.map((widget) => {
        const Icon = widget.icon;
        const isSmall = ['energy', 'synchronized', 'pet'].includes(widget.id);

        return (
          <div
            key={widget.id}
            className={`relative p-4 rounded-2xl overflow-hidden transition-all duration-300 ${
              isSmall ? 'min-h-[100px]' : 'min-h-[120px]'
            }`}
            style={{
              background: widget.gradient,
              border: `1.5px solid ${widget.borderColor}50`,
              boxShadow: isDark
                ? `0 6px 20px rgba(0,0,0,0.25), 0 0 15px ${widget.borderColor}20`
                : `0 8px 25px rgba(167,145,185,0.15), 0 0 12px ${widget.borderColor}30`,
            }}
          >
            {/* 装饰光晕 */}
            <div
              className="absolute -top-6 -right-6 w-20 h-20 rounded-full opacity-20"
              style={{
                background: `radial-gradient(circle, ${widget.borderColor} 0%, transparent 70%)`,
              }}
            />

            {widget.isPet ? (
              /* 萌宠状态 */
              <div className="relative z-10 flex flex-col items-center justify-center h-full">
                <div className="mb-2 scale-75 emotion-glow">
                  <PetAvatar
                    petType={petStatus?.pet_type || 'cat'}
                    mood={petMood}
                    equipped={petStatus?.equipped_items || {}}
                  />
                </div>
                <div className="flex items-center gap-1">
                  <Icon size={14} style={{ color: widget.borderColor }} />
                  <span className="text-xs font-medium" style={{ color: widget.subTextColor }}>
                    {widget.label}
                  </span>
                </div>
              </div>
            ) : (
              /* 普通小组件 */
              <div className="relative z-10">
                {/* 标签 */}
                <div className="flex items-center gap-1.5 mb-2">
                  <Icon size={14} style={{ color: widget.borderColor }} />
                  <span className="text-xs font-medium" style={{ color: widget.subTextColor }}>
                    {widget.label}
                  </span>
                </div>

                {/* 内容 */}
                {widget.id === 'energy' ? (
                  /* 能量进度 */
                  <div>
                    <p className="text-xl font-semibold mb-2" style={{ color: widget.textColor }}>
                      {widget.content}
                    </p>
                    <div
                      className="h-2 rounded-full overflow-hidden"
                      style={{
                        backgroundColor: isDark ? 'rgba(0,0,0,0.25)' : 'rgba(255,255,255,0.85)',
                      }}
                    >
                      <div
                        className="h-full rounded-full transition-all duration-700"
                        style={{
                          width: `${energyPercent}%`,
                          background: `linear-gradient(90deg, ${widget.borderColor} 0%, #ffaaa5 100%)`,
                          boxShadow: `0 0 8px ${widget.borderColor}60`,
                        }}
                      />
                    </div>
                  </div>
                ) : (
                  /* 文本内容 */
                  <p
                    className={`text-sm leading-relaxed ${
                      widget.id === 'companion' ? 'line-clamp-3' : ''
                    }`}
                    style={{ color: widget.textColor }}
                  >
                    {widget.content}
                  </p>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default HomeWidgets;
