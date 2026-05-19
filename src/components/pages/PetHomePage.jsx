import React, { useState, useEffect, useMemo } from 'react';
import { ChevronLeft, Sparkles, Heart, MessageSquare, Moon, Coffee, ShoppingBag, Star, Trophy } from 'lucide-react';
import { getThemeClasses } from '../../utils/themePalette';
import {
  PET_CONFIGS,
  PET_TYPE_LABELS,
  OUTFIT_SLOT_LABELS,
  getPetShopCatalogGrouped,
} from '../../lib/petLogic';
import PetAvatar from '../pet/PetAvatar';

// 成长阶段配置
const GROWTH_STAGES = [
  { id: 1, name: '情绪蛋', emoji: '🥚', description: '等待孵化的精灵蛋', requirement: 0 },
  { id: 2, name: '幼崽', emoji: '🐣', description: '刚破壳而出的小精灵', requirement: 50 },
  { id: 3, name: '治愈精灵', emoji: '✨', description: '温柔治愈的精灵伙伴', requirement: 150 },
  { id: 4, name: '守梦兽', emoji: '🌙', description: '守护你梦境的神兽', requirement: 300 },
];

// 互动功能配置
const INTERACTIONS = [
  { id: 'pet', name: '摸头', emoji: '🤚', color: '#ffd3b6', description: '轻轻摸摸精灵的头' },
  { id: 'hug', name: '抱抱', emoji: '🤗', color: '#e8d5f7', description: '给精灵一个温暖的拥抱' },
  { id: 'sleep', name: '陪睡', emoji: '😴', color: '#b8e0f8', description: '一起进入甜蜜的梦乡' },
  { id: 'talk', name: '对话', emoji: '💬', color: '#87e8de', description: '和精灵说说话吧' },
  { id: 'feed', name: '喂食', emoji: '🍬', color: '#ffaaa5', description: '喂精灵吃点好吃的' },
  { id: 'shop', name: '换装', emoji: '👗', color: '#ffd2e6', description: '给精灵换上漂亮的衣服' },
];

// 对话内容
const CONVERSATIONS = {
  happy: [
    '今天心情真好呀！✨',
    '你看起来很开心呢！',
    '我们一起玩吧！🎉',
    '有你陪着真好～',
  ],
  sad: [
    '别难过，我陪着你...',
    '想哭就哭出来吧 💫',
    '一切都会好起来的',
    '我的肩膀借你靠',
  ],
  anxious: [
    '深呼吸，慢慢来...',
    '你已经做得很好了',
    '让我们一起放松一下',
    '有我在，不用害怕',
  ],
  calm: [
    '今天真平静呢 🌙',
    '就这样一直陪着你',
    '你的存在对我很重要',
    '能认识你真好',
  ],
};

export default function PetHomePage({
  theme,
  onBack,
  petStatus,
  healingValue,
  equipPetItem,
  purchasePetOutfitWithHealing,
  layout = 'modal',
}) {
  const { bg, text, textSecondary, border } = getThemeClasses(theme);
  const isDark = theme === 'dark';
  const petType = petStatus?.petType || 'rabbit';
  const petConfig = PET_CONFIGS[petType];
  const isPage = layout === 'page';

  // 状态管理
  const [currentMood, setCurrentMood] = useState('calm');
  const [showShop, setShowShop] = useState(false);
  const [shopHint, setShopHint] = useState('');
  const [message, setMessage] = useState('');
  const [showMessage, setShowMessage] = useState(false);
  const [interactionEffect, setInteractionEffect] = useState('');
  const [petStage, setPetStage] = useState(2);

  // 计算萌宠等级
  const petLevel = petStatus?.petLevel || 1;
  const unlockedItems = useMemo(
    () => new Set(petStatus?.unlockedItems || []),
    [petStatus?.unlockedItems]
  );
  const equippedItems = petStatus?.equippedItems || {};
  const shopGroups = useMemo(() => getPetShopCatalogGrouped(petType), [petType]);

  // 根据治愈值计算当前成长阶段
  useEffect(() => {
    const value = healingValue || 0;
    let stage = 1;
    for (let i = GROWTH_STAGES.length - 1; i >= 0; i--) {
      if (value >= GROWTH_STAGES[i].requirement) {
        stage = GROWTH_STAGES[i].id;
        break;
      }
    }
    setPetStage(stage);
  }, [healingValue]);

  // 处理互动
  const handleInteraction = (interactionId) => {
    let newMood = currentMood;
    let newMessage = '';

    switch (interactionId) {
      case 'pet':
        newMood = 'happy';
        setInteractionEffect('head-pat');
        newMessage = '好舒服呀～ 🥰';
        break;
      case 'hug':
        newMood = 'happy';
        setInteractionEffect('hug-squeeze');
        newMessage = '谢谢你的拥抱！✨';
        break;
      case 'sleep':
        newMood = 'calm';
        setInteractionEffect('');
        newMessage = '晚安～ 🌙';
        break;
      case 'talk':
        const moods = ['happy', 'sad', 'anxious', 'calm'];
        const randomMood = moods[Math.floor(Math.random() * moods.length)];
        const messages = CONVERSATIONS[randomMood];
        newMood = randomMood;
        newMessage = messages[Math.floor(Math.random() * messages.length)];
        break;
      case 'feed':
        newMood = 'happy';
        setInteractionEffect('feed-bounce');
        newMessage = '好好吃！谢谢～ 🍬';
        break;
      case 'shop':
        setShowShop(true);
        return;
    }

    setCurrentMood(newMood);
    setMessage(newMessage);
    setShowMessage(true);

    // 清除效果
    setTimeout(() => {
      setInteractionEffect('');
    }, 1000);

    // 3秒后隐藏消息
    setTimeout(() => {
      setShowMessage(false);
    }, 3000);
  };

  // 清除互动效果
  useEffect(() => {
    if (interactionEffect) {
      const timer = setTimeout(() => setInteractionEffect(''), 1000);
      return () => clearTimeout(timer);
    }
  }, [interactionEffect]);

  const shellClass = isPage
    ? `min-h-[100dvh] max-h-[100dvh] w-full ${bg} pb-28 pt-6 px-4 flex flex-col min-h-0 overflow-hidden dream-house-bg`
    : `w-full max-w-md mx-auto h-[90vh] max-h-[90vh] ${isDark ? 'bg-[#1a1625]' : 'bg-[#fef9f3]'} rounded-[32px] shadow-2xl flex flex-col min-h-0 overflow-hidden border ${border} dream-house-bg`;

  return (
    <div className={shellClass}>
      {/* 头部导航 */}
      <div className={`shrink-0 ${isPage ? 'px-1' : 'px-6'} flex items-center gap-3 z-10`}>
        <button
          type="button"
          onClick={onBack}
          className={`p-2 rounded-2xl ${isDark ? 'bg-gray-800' : 'bg-white'} shadow-sm shrink-0 touch-manipulation clay-press`}
        >
          <ChevronLeft size={20} className={text} />
        </button>
        <div className="flex-1 min-w-0 text-center">
          <h2 className={`font-bold ${text} ${isPage ? 'text-lg' : ''}`}>
            {showShop ? '萌宠装扮馆' : '我的情绪精灵'}
          </h2>
          <p className={`text-[10px] mt-0.5 ${textSecondary}`}>
            {showShop ? '为精灵挑选漂亮的装扮吧' : `${PET_TYPE_LABELS[petType]} · 成长阶段 ${petStage}`}
          </p>
        </div>
        {showShop && (
          <button
            type="button"
            onClick={() => setShowShop(false)}
            className={`p-2 rounded-2xl ${isDark ? 'bg-gray-800' : 'bg-white'} shadow-sm shrink-0 touch-manipulation clay-press`}
          >
            <ChevronLeft size={20} className={text} style={{ transform: 'rotate(180deg)' }} />
          </button>
        )}
        {!showShop && <div className="w-10 shrink-0" aria-hidden />}
      </div>

      {!showShop ? (
        <>
          {/* 主展示区 */}
          <div className={`shrink-0 ${isPage ? 'px-2 mt-3' : 'px-4 mt-2'} z-10`}>
            {/* 精灵展示 */}
            <section className={`relative rounded-3xl border ${isDark ? 'border-white/15 bg-white/5' : 'border-white/70 bg-white/60'} p-6 mb-3 backdrop-blur-xl overflow-hidden`}>
              {/* 背景装饰 */}
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-4 left-4 text-4xl opacity-20 animate-pulse">🌙</div>
                <div className="absolute top-8 right-6 text-3xl opacity-15 animate-pulse" style={{ animationDelay: '0.5s' }}>✨</div>
                <div className="absolute bottom-6 left-8 text-2xl opacity-15 animate-pulse" style={{ animationDelay: '1s' }}>⭐</div>
                <div className="absolute bottom-4 right-4 text-3xl opacity-20 animate-pulse" style={{ animationDelay: '1.5s' }}>🌸</div>
              </div>

              {/* 对话气泡 */}
              {showMessage && (
                <div className="absolute top-4 left-1/2 transform -translate-x-1/2 z-20 bubble-float">
                  <div 
                    className={`px-4 py-2 rounded-2xl shadow-lg ${isDark ? 'bg-white/15 text-white' : 'bg-white text-[#5a4d61]'} text-sm font-medium border ${isDark ? 'border-white/20' : 'border-white/80'}`}
                    style={{
                      boxShadow: isDark 
                        ? '0 8px 25px rgba(0,0,0,0.3)' 
                        : '0 10px 30px rgba(167, 145, 185, 0.15)',
                    }}
                  >
                    {message}
                  </div>
                </div>
              )}

              {/* 情绪精灵 */}
              <div className="relative z-10 flex flex-col items-center justify-center py-8">
                <div className={`relative ${interactionEffect}`}>
                  {/* 守护光环 */}
                  {petStage === 4 && (
                    <div className="absolute inset-[-30%] rounded-full guardian-glow" style={{ background: 'radial-gradient(circle, rgba(168,230,207,0.3) 0%, transparent 60%)' }} />
                  )}
                  
                  <div className="scale-150">
                    <PetAvatar 
                      petType={petType} 
                      mood={currentMood} 
                      equipped={equippedItems}
                      stage={petStage}
                    />
                  </div>
                </div>
              </div>

              {/* 状态信息 */}
              <div className="grid grid-cols-2 gap-3 mt-4 relative z-10">
                <div className={`p-3 rounded-2xl ${isDark ? 'bg-gray-800/60' : 'bg-white/70'} border ${isDark ? 'border-white/10' : 'border-white/60'} backdrop-blur-sm`}>
                  <p className={`text-[10px] ${textSecondary} flex items-center gap-1`}>
                    <Star size={10} className="text-amber-400" />
                    等级
                  </p>
                  <p className={`text-base font-bold ${text} flex items-center gap-1`}>
                    Lv.{petLevel}
                  </p>
                </div>
                <div className={`p-3 rounded-2xl ${isDark ? 'bg-gray-800/60' : 'bg-white/70'} border ${isDark ? 'border-white/10' : 'border-white/60'} backdrop-blur-sm`}>
                  <p className={`text-[10px] ${textSecondary} flex items-center gap-1`}>
                    <Sparkles size={10} className="text-teal-400" />
                    治愈值
                  </p>
                  <p className={`text-base font-bold ${text} flex items-center gap-1`}>
                    {healingValue}
                  </p>
                </div>
              </div>

              {/* 成长阶段 */}
              <div className="mt-4 relative z-10">
                <p className={`text-[10px] ${textSecondary} mb-2 text-center`}>成长阶段</p>
                <div className="flex justify-between items-center gap-2">
                  {GROWTH_STAGES.map((stage, index) => (
                    <div key={stage.id} className="flex flex-col items-center">
                      <div 
                        className={`w-10 h-10 rounded-full flex items-center justify-center text-xl border-2 transition-all duration-300 ${
                          petStage >= stage.id 
                            ? `${isDark ? 'border-teal-400/50 bg-teal-400/20' : 'border-teal-200 bg-teal-100/40'} stage-progress`
                            : `${isDark ? 'border-gray-700 bg-gray-800/40' : 'border-gray-200 bg-gray-100/40'}`
                        }`}
                        style={{ animationDelay: `${index * 0.1}s` }}
                      >
                        {stage.emoji}
                      </div>
                      <p className={`text-[8px] mt-1 ${textSecondary} text-center`}>{stage.name}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>

          {/* 互动按钮 */}
          <div className={`flex-1 min-h-0 overflow-y-auto custom-scrollbar ${isPage ? 'px-2 pb-4' : 'px-4 pb-4'} z-10`}>
            <section className="relative z-20">
              <div className="grid grid-cols-3 gap-3">
                {INTERACTIONS.map((interaction) => (
                  <button
                    key={interaction.id}
                    type="button"
                    onClick={() => handleInteraction(interaction.id)}
                    className={`p-4 rounded-2xl border ${isDark ? 'border-white/10 bg-white/5 hover:bg-white/10' : 'border-white/60 bg-white/60 hover:bg-white/80'} backdrop-blur-sm transition-all duration-300 interaction-btn clay-press flex flex-col items-center gap-2`}
                    style={{
                      boxShadow: isDark 
                        ? '0 4px 15px rgba(0,0,0,0.2)' 
                        : '0 4px 15px rgba(167, 145, 185, 0.12)',
                    }}
                  >
                    <span className="text-2xl">{interaction.emoji}</span>
                    <span className={`text-xs font-medium ${text}`}>{interaction.name}</span>
                  </button>
                ))}
              </div>

              {/* 情绪说明 */}
              <div className={`mt-6 p-4 rounded-2xl border ${isDark ? 'border-white/10 bg-white/5' : 'border-white/60 bg-white/60'} backdrop-blur-sm text-center`}>
                <p className={`text-sm ${text} mb-2`}>当前情绪状态</p>
                <div className="flex justify-center items-center gap-2">
                  <span className="text-2xl">
                    {currentMood === 'happy' ? '😊' : 
                     currentMood === 'sad' ? '😢' : 
                     currentMood === 'anxious' ? '😰' : '😌'}
                  </span>
                  <span className={`text-sm font-medium ${text}`}>
                    {currentMood === 'happy' ? '开心' : 
                     currentMood === 'sad' ? '难过' : 
                     currentMood === 'anxious' ? '焦虑' : '平静'}
                  </span>
                </div>
                <p className={`text-xs mt-2 ${textSecondary}`}>
                  {currentMood === 'happy' ? '精灵也跟着开心起来了！✨' : 
                   currentMood === 'sad' ? '精灵感受到了你的悲伤...' : 
                   currentMood === 'anxious' ? '让我们一起放松一下吧' : '就这样平静地在一起真好'}
                </p>
              </div>
            </section>
          </div>
        </>
      ) : (
        /* 装扮商店 */
        <div className={`flex-1 min-h-0 overflow-y-auto custom-scrollbar ${isPage ? 'px-2 pb-4' : 'px-4 pb-4'} z-10`}>
          <section className="relative z-20">
            <div className="flex items-center justify-between px-1 mb-2">
              <h3 className={`text-sm font-semibold ${text}`}>装扮馆 · 分类挑选</h3>
              <span className={`text-xs ${isDark ? 'text-teal-300' : 'text-teal-600'} ${isDark ? 'bg-teal-900/30' : 'bg-teal-50'} px-2 py-1 rounded-full`}>
                余额 {healingValue}
              </span>
            </div>
            {shopHint && (
              <p className={`text-center text-xs ${isDark ? 'text-teal-300' : 'text-teal-600'} px-2 mb-2`}>{shopHint}</p>
            )}

            <div className="space-y-5">
              {shopGroups.map((group) => (
                <div key={group.slot}>
                  <h4 className={`text-xs font-semibold ${textSecondary} px-1 mb-2 tracking-wide`}>
                    {group.label}
                    {group.slot === 'scene' && ' · 可坐上去的小布景'}
                  </h4>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {group.entries.map((row) => {
                      const owned = unlockedItems.has(row.id);
                      const slotLabel = OUTFIT_SLOT_LABELS[row.slot] || row.slot;
                      const isEquipped = equippedItems[row.slot] === row.id;
                      return (
                        <div
                          key={row.id}
                          className={`p-3 rounded-[24px] border flex flex-col gap-2 backdrop-blur-sm ${
                            owned
                              ? `${isDark ? 'border-teal-400/30 bg-teal-400/10' : 'border-teal-200 bg-teal-100/30'}`
                              : `${isDark ? 'border-white/10 bg-white/5' : 'border-white/60 bg-white/50'}`
                          }`}
                        >
                          <div className="text-2xl text-center leading-none">{row.emoji}</div>
                          <p className={`text-[11px] font-medium ${text} text-center leading-snug`}>{row.name}</p>
                          <p className={`text-[9px] text-center ${textSecondary}`}>{slotLabel}</p>
                          {owned ? (
                            <button
                              type="button"
                              onClick={() => {
                                equipPetItem?.(row.slot, isEquipped ? null : row.id);
                                setShopHint(isEquipped ? '已卸下' : '已穿上～');
                                setTimeout(() => setShopHint(''), 1800);
                              }}
                              className={`relative z-10 w-full py-2 rounded-xl text-[10px] font-medium touch-manipulation active:scale-[0.98] ${
                                isEquipped
                                  ? `${isDark ? 'bg-teal-500 text-white' : 'bg-teal-500 text-white'}`
                                  : `${isDark ? 'bg-gray-700 text-teal-300' : 'bg-white text-teal-600'}`
                              }`}
                            >
                              {isEquipped ? '卸下' : '穿上'}
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={async () => {
                                if (!purchasePetOutfitWithHealing) return;
                                const res = await purchasePetOutfitWithHealing(row.id, row.price);
                                if (!res?.ok) {
                                  if (res?.reason === 'low') {
                                    setShopHint('治愈值不足，先去倾诉或疗愈馆攒一点吧～');
                                  } else if (res?.reason === 'owned') {
                                    setShopHint('已经解锁过啦');
                                  } else {
                                    setShopHint('暂时无法购买，请稍后再试');
                                  }
                                  setTimeout(() => setShopHint(''), 2800);
                                  return;
                                }
                                setShopHint(`已用 ${row.price} 治愈值解锁「${row.name}」！`);
                                setTimeout(() => setShopHint(''), 2800);
                              }}
                              disabled={healingValue < row.price}
                              className={`relative z-10 w-full py-2 rounded-xl text-[10px] font-medium touch-manipulation active:scale-[0.98] flex flex-col items-center gap-0.5 ${
                                healingValue >= row.price
                                  ? `${isDark ? 'bg-gradient-to-r from-teal-500 to-blue-500 text-white' : 'bg-gradient-to-r from-teal-400 to-blue-400 text-white'} shadow-sm`
                                  : `${isDark ? 'bg-gray-700 text-gray-400' : 'bg-gray-100 text-gray-400'} cursor-not-allowed`
                              }`}
                            >
                              <span className="flex items-center gap-1">
                                <Sparkles size={10} />
                                {row.price} 治愈值
                              </span>
                              {healingValue < row.price && (
                                <span className="font-normal opacity-90">还差 {row.price - healingValue}</span>
                              )}
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
