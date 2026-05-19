import React, { useState, useEffect } from 'react';
import { Sparkles, Flame, Heart } from 'lucide-react';
import { getThemeClasses } from '../../utils/themePalette';

export default function FeedbackPage({ 
  theme, 
  onBack, 
  aiResponse,
  onGoToRelief,
  onGoToComfort,
  onVentAgain 
}) {
  const { bg, card, text, textSecondary, border, cardSolid } = getThemeClasses(theme);
  const isDark = theme === 'dark';
  const [burst, setBurst] = useState(false);

  useEffect(() => {
    setBurst(true);
    const t = setTimeout(() => setBurst(false), 1400);
    return () => clearTimeout(t);
  }, [aiResponse]);

  return (
    <div 
      className="fixed inset-0 z-[60] flex items-center justify-center p-6 clay-rise-in"
      style={{
        background: isDark 
          ? 'linear-gradient(180deg, rgba(26, 22, 37, 0.98) 0%, rgba(28, 26, 45, 0.98) 100%)' 
          : 'linear-gradient(180deg, rgba(254, 249, 243, 0.98) 0%, rgba(248, 246, 255, 0.98) 100%)',
      }}
    >
      {/* 梦幻背景装饰 */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/5 left-1/4 w-36 h-36 rounded-full blur-3xl" style={{ background: isDark ? 'rgba(135, 232, 222, 0.18)' : 'rgba(135, 232, 222, 0.30)' }} />
        <div className="absolute bottom-1/5 right-1/4 w-32 h-32 rounded-full blur-3xl" style={{ background: isDark ? 'rgba(255, 211, 182, 0.16)' : 'rgba(255, 211, 182, 0.26)' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-56 h-56 rounded-full blur-3xl" style={{ background: isDark ? 'rgba(232, 213, 247, 0.12)' : 'rgba(232, 213, 247, 0.20)' }} />
      </div>
      
      <div 
        className="relative z-10 w-full max-w-sm p-8 rounded-[36px] text-center transition-all duration-500"
        style={{
          background: isDark 
            ? 'linear-gradient(180deg, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0.08) 100%)' 
            : 'linear-gradient(180deg, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.78) 100%)',
          border: isDark ? '1.5px solid rgba(255,255,255,0.20)' : '1.5px solid rgba(255,255,255,0.90)',
          boxShadow: isDark 
            ? '0 16px 45px rgba(0,0,0,0.4)' 
            : '0 18px 50px rgba(167, 145, 185, 0.25)',
        }}
      >
        {/* 爆炸粒子效果 */}
        {burst && (
          <div className="absolute inset-0 pointer-events-none">
            {['✨', '💖', '🌟', '💫', '🫧', '🌸', '🌙', '🦋'].map((e, i) => (
              <span
                key={e + i}
                className="absolute text-2xl particle-pop"
                style={{ 
                  left: `${10 + i * 12}%`, 
                  top: `${8 + (i % 2) * 10}%`, 
                  animationDelay: `${i * 70}ms` 
                }}
              >
                {e}
              </span>
            ))}
          </div>
        )}
        
        {/* 萌宠拥抱图标 */}
        <div className="text-7xl mb-5 animate-bounce-gentle">🫂</div>
        
        {/* 温柔光环 */}
        <div 
          className="w-16 h-16 mx-auto mb-5 rounded-full flex items-center justify-center glow-breathe"
          style={{
            background: isDark 
              ? 'linear-gradient(135deg, rgba(135, 232, 222, 0.35) 0%, rgba(232, 213, 247, 0.25) 100%)' 
              : 'linear-gradient(135deg, rgba(135, 232, 222, 0.5) 0%, rgba(232, 213, 247, 0.4) 100%)',
            boxShadow: isDark 
              ? '0 0 25px rgba(135, 232, 222, 0.3)' 
              : '0 0 20px rgba(135, 232, 222, 0.35)',
          }}
        >
          <Sparkles 
            size={28} 
            style={{ 
              color: isDark ? '#87e8de' : '#5dd9cd',
              filter: isDark ? 'drop-shadow(0 0 8px rgba(135, 232, 222, 0.5))' : 'drop-shadow(0 0 6px rgba(135, 232, 222, 0.4))',
            }} 
          />
        </div>
        
        {/* AI 回复 */}
        <p 
          className="text-lg font-medium leading-relaxed mb-2"
          style={{ color: isDark ? '#f0e8f7' : '#5a4d61' }}
        >
          "{aiResponse}"
        </p>
        
        <p 
          className="text-xs italic mb-7"
          style={{ color: isDark ? '#9a8da8' : '#7a6e82' }}
        >
          — 你的 AI 小伙伴 💗
        </p>
        
        {/* 按钮区 */}
        <div className="flex flex-col gap-3">
          {/* 烧烦恼 */}
          <button
            onClick={onGoToRelief}
            className="w-full py-3.5 rounded-3xl text-white font-medium flex items-center justify-center gap-2 clay-press transition-all fuzzy-button"
            style={{
              background: 'linear-gradient(135deg, #ffd3b6 0%, #ff8f7a 100%)',
              border: '1.5px solid rgba(255,255,255,0.8)',
              boxShadow: isDark 
                ? '0 10px 28px rgba(0,0,0,0.35), 0 0 20px rgba(255, 211, 182, 0.35)' 
                : '0 12px 30px rgba(167, 145, 185, 0.2), 0 0 18px rgba(255, 211, 182, 0.4)',
            }}
          >
            <Flame size={18} className="glow-breathe" />
            <span>一键烧烦恼</span>
          </button>
          
          {/* 找同频 */}
          <button
            onClick={onGoToComfort}
            className="w-full py-3.5 rounded-3xl clay-press transition-all flex items-center justify-center gap-2"
            style={{
              background: isDark 
                ? 'linear-gradient(135deg, rgba(232, 213, 247, 0.22) 0%, rgba(184, 224, 248, 0.18) 100%)' 
                : 'linear-gradient(135deg, rgba(232, 213, 247, 0.45) 0%, rgba(184, 224, 248, 0.4) 100%)',
              color: isDark ? '#e8d5f7' : '#5a4d61',
              border: isDark ? '1.5px solid rgba(232, 213, 247, 0.35)' : '1.5px solid rgba(232, 213, 247, 0.7)',
              boxShadow: isDark 
                ? '0 8px 22px rgba(0,0,0,0.25)' 
                : '0 10px 25px rgba(167, 145, 185, 0.16)',
            }}
          >
            <Heart size={17} fill="currentColor" className="glow-breathe" />
            <span>找同频的人抱抱</span>
          </button>
          
          {/* 再吐一句 */}
          <button
            onClick={onVentAgain}
            className="w-full py-3.5 rounded-3xl text-[#7f6650] clay-press transition-all"
            style={{
              background: isDark ? 'rgba(255,255,255,0.10)' : 'rgba(255,255,255,0.85)',
              color: isDark ? '#c5b8d3' : '#7a6e82',
              border: isDark ? '1px solid rgba(255,255,255,0.18)' : '1.5px solid rgba(255,255,255,0.9)',
              boxShadow: isDark 
                ? '0 5px 15px rgba(0,0,0,0.18)' 
                : '0 6px 16px rgba(167, 145, 185, 0.12)',
            }}
          >
            再吐一句
          </button>
        </div>
      </div>
    </div>
  );
}
