import React, { useState, useEffect, useMemo } from 'react';
import PetAvatar from './PetAvatar';
import { computePetLevel, randomBubble, PET_TYPE_LABELS } from '../../lib/petLogic';
import { getThemeClasses } from '../../utils/themePalette';

// 情绪精灵对话内容
const EMOTION_BUBBLES = {
  happy: [
    '今天心情真好！✨',
    '有你陪着真好～',
    '我们一起玩吧！🎉',
    '你看起来很开心呢！',
    '开心的一天！🌟',
  ],
  sad: [
    '别难过，我陪着你...',
    '想哭就哭出来吧 💫',
    '一切都会好起来的',
    '我的肩膀借你靠',
    '我懂你的感受',
  ],
  anxious: [
    '深呼吸，慢慢来...',
    '你已经做得很好了',
    '让我们一起放松一下',
    '有我在，不用害怕',
    '没关系的，都会过去的',
  ],
  calm: [
    '今天真平静呢 🌙',
    '就这样一直陪着你',
    '你的存在对我很重要',
    '能认识你真好',
    '享受这份宁静',
  ],
};

export default function PetCompanion({
  theme,
  petStatus,
  healingValue,
  mood = 'calm',
  onOpenPetShop,
}) {
  const { text, textSecondary } = getThemeClasses(theme);
  const [bubble, setBubble] = useState('');
  const [isHovered, setIsHovered] = useState(false);
  const [currentMood, setCurrentMood] = useState(mood);

  const level = useMemo(() => computePetLevel(healingValue), [healingValue]);
  const isDark = theme === 'dark';

  useEffect(() => {
    setCurrentMood(mood);
  }, [mood]);

  useEffect(() => {
    // 初始化泡泡
    const bubbles = EMOTION_BUBBLES[currentMood];
    if (bubbles && bubbles.length > 0) {
      setBubble(bubbles[Math.floor(Math.random() * bubbles.length)]);
    }
  }, [currentMood]);

  const handleClick = () => {
    // 点击时随机切换情绪和泡泡
    const moods = ['happy', 'sad', 'anxious', 'calm'];
    const newMood = moods[Math.floor(Math.random() * moods.length)];
    setCurrentMood(newMood);
    
    const bubbles = EMOTION_BUBBLES[newMood];
    if (bubbles && bubbles.length > 0) {
      setBubble(bubbles[Math.floor(Math.random() * bubbles.length)]);
    }
    
    onOpenPetShop?.();
  };

  if (!petStatus?.setupComplete || !petStatus.petType) return null;

  const petType = petStatus.petType;
  const equipped = petStatus.equippedItems || {};
  const streak = petStatus.checkInStreak ?? 0;

  // 根据萌宠类型选光环颜色
  const glowColor = petType === 'cat' ? '#ffd3b6' : petType === 'rabbit' ? '#e8d5f7' : petType === 'dog' ? '#ffd2e6' : '#b8e0f8';

  return (
    <div
      className="fixed z-[35] pointer-events-none"
      style={{
        bottom: 'calc(5.5rem + env(safe-area-inset-bottom, 0px))',
        right: 'max(0.8rem, env(safe-area-inset-right, 0px))',
      }}
    >
      <div className="pointer-events-auto flex flex-col items-end gap-2 max-w-[210px]">
        {/* 对话气泡 - 梦幻奶油风格 */}
        {bubble && (
          <div 
            className="text-[11px] leading-relaxed px-4 py-2.5 rounded-2xl shadow-lg page-soft-fade bubble-float"
            style={{ 
              background: isDark 
                ? 'linear-gradient(135deg, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0.08) 100%)' 
                : 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.85) 100%)',
              border: isDark 
                ? `1.5px solid ${glowColor}40` 
                : `1.5px solid ${glowColor}70`,
              color: isDark ? '#f0e8f7' : '#5a4d61',
              boxShadow: isDark 
                ? `0 8px 25px rgba(0,0,0,0.35), 0 0 20px ${glowColor}20` 
                : `0 10px 30px rgba(167, 145, 185, 0.15), 0 0 20px ${glowColor}40`,
              maxWidth: '185px',
              position: 'relative',
              transform: isHovered ? 'translateY(-2px) scale(1.02)' : 'none',
              transition: 'transform 0.3s ease',
            }}
          >
            {bubble}
          </div>
        )}
        
        {/* 萌宠按钮 - 情绪精灵光环 */}
        <button
          type="button"
          onClick={handleClick}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="relative rounded-full w-[76px] h-[76px] clay-press touch-manipulation flex items-center justify-center"
          style={{ 
            background: isDark 
              ? `radial-gradient(circle at 30% 30%, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.08) 45%, rgba(0,0,0,0.08) 100%)` 
              : `radial-gradient(circle at 30% 30%, rgba(255,255,255,1) 0%, rgba(255,255,255,0.8) 45%, ${glowColor}40 100%)`,
            border: isDark 
              ? `2px solid ${glowColor}40` 
              : `2px solid ${glowColor}70`,
            boxShadow: isHovered
              ? (isDark 
                ? `0 12px 35px rgba(0,0,0,0.45), 0 0 30px ${glowColor}50` 
                : `0 15px 40px rgba(167, 145, 185, 0.25), 0 0 30px ${glowColor}70`)
              : (isDark 
                ? `0 10px 25px rgba(0,0,0,0.35), 0 0 20px ${glowColor}30` 
                : `0 12px 30px rgba(167, 145, 185, 0.18), 0 0 20px ${glowColor}50`),
            transform: isHovered ? 'scale(1.08)' : 'scale(1)',
            transition: 'all 0.35s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
          }}
          aria-label="打开萌宠店铺"
        >
          {/* 呼吸发光光环 */}
          <div 
            className="absolute inset-0 rounded-full glow-breathe"
            style={{
              background: `radial-gradient(circle at 50% 50%, ${glowColor}50 0%, transparent 60%)`,
              opacity: isHovered ? 0.9 : 0.6,
            }}
          />
          
          {/* 情绪精灵本体 */}
          <div 
            className="scale-[1.05] emotion-glow"
            style={{ 
              filter: isDark 
                ? `drop-shadow(0 0 12px ${glowColor}70)` 
                : `drop-shadow(0 0 10px ${glowColor}80)`,
            }}
          >
            <PetAvatar petType={petType} mood={currentMood} equipped={equipped} />
          </div>
        </button>
      </div>
    </div>
  );
}
