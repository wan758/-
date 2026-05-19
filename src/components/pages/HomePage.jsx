import React, { useState, useEffect } from 'react';
import { Cloud, Moon, CloudRain, Sparkles } from 'lucide-react';
import WeatherSky from '../weather/WeatherSky';
import EmotionPlanetInput from '../emotion/EmotionPlanetInput';
import RitualSelector from '../emotion/RitualSelector';
import HomeWidgets from '../home/HomeWidgets';
import PetCompanion from '../pet/PetCompanion';
import { MOOD_TAGS, ROUTES } from '../../constants';

export default function HomePage({
  theme = 'light',
  healingValue = 0,
  dailyEncouragement = '',
  onNavigate = () => {},
  onOpenVent,
  petStatus = null,
  petMood = 'idle',
  petUnlockTip = '',
  onOpenPetShop,
  synchronizedCount = 0,
  userEmotion = null,
}) {
  const isDark = theme === 'dark';
  const [weather, setWeather] = useState('sunny');
  const [isInputExpanded, setIsInputExpanded] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);
  const [showRitual, setShowRitual] = useState(false);
  const [selectedRitual, setSelectedRitual] = useState(null);
  const [emotionEnergy, setEmotionEnergy] = useState(50);

  useEffect(() => {
    const weathers = ['sunny', 'starry', 'rainy', 'aurora'];
    const randomWeather = weathers[Math.floor(Math.random() * weathers.length)];
    setWeather(randomWeather);
  }, []);

  const handleExpandInput = (option = 'text') => {
    setIsInputExpanded(true);
    setSelectedOption(option);
  };

  const handleCollapseInput = () => {
    setIsInputExpanded(false);
    setSelectedOption(null);
    setShowRitual(false);
    setSelectedRitual(null);
  };

  const handleSelectRitual = (ritual) => {
    setSelectedRitual(ritual);
  };

  const handleConfirmRitual = (ritual, color) => {
    console.log('Ritual confirmed:', ritual, color);
    setShowRitual(false);
    setSelectedRitual(null);
    onOpenVent?.();
  };

  const handleEmotionSubmit = () => {
    if (userEmotion || selectedOption) {
      setShowRitual(true);
    }
  };

  const weatherLabels = {
    sunny: { label: '晴天', icon: Cloud },
    starry: { label: '星空', icon: Moon },
    rainy: { label: '雨夜', icon: CloudRain },
    aurora: { label: '极光', icon: Sparkles },
  };

  const WeatherIcon = weatherLabels[weather]?.icon || Cloud;

  return (
    <div className="min-h-screen pb-28 relative overflow-hidden">
      {/* 动态天气背景 */}
      <WeatherSky weather={weather} isDark={isDark} />

      {/* 页面内容 */}
      <div className="relative z-10">
        {/* 顶部天气标签 */}
        <div className="pt-12 px-5">
          <div className="flex items-center justify-between">
            <div
              className="flex items-center gap-2 px-4 py-2 rounded-full"
              style={{
                background: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.8)',
                backdropFilter: 'blur(10px)',
                border: isDark ? '1px solid rgba(255,255,255,0.15)' : '1.5px solid rgba(255,255,255,0.9)',
                boxShadow: isDark
                  ? '0 4px 15px rgba(0,0,0,0.2)'
                  : '0 5px 18px rgba(167,145,185,0.15)',
              }}
            >
              <WeatherIcon
                size={18}
                style={{
                  color: isDark ? '#87e8de' : '#5dd9cd',
                }}
              />
              <span className="text-sm font-medium" style={{ color: isDark ? '#f0e8f7' : '#5a4d61' }}>
                今日{weatherLabels[weather]?.label}
              </span>
            </div>

            {/* 时间显示 */}
            <div className="text-right">
              <p className="text-sm font-medium" style={{ color: isDark ? '#f0e8f7' : '#5a4d61' }}>
                {new Date().toLocaleDateString('zh-CN', { month: 'long', day: 'numeric' })}
              </p>
              <p className="text-xs" style={{ color: isDark ? '#c5b8d3' : '#8a7f8c' }}>
                情绪星球时刻
              </p>
            </div>
          </div>
        </div>

        {/* 核心内容区域 */}
        <div className="mt-8 px-5">
          <div className="max-w-xl mx-auto">
            {/* 情绪问候 */}
            <div className="text-center mb-8">
              <h1 className="text-2xl font-bold mb-2" style={{ color: isDark ? '#f0e8f7' : '#5a4d61' }}>
                今天的你还好吗？
              </h1>
              <p className="text-sm" style={{ color: isDark ? '#c5b8d3' : '#8a7f8c' }}>
                无论怎样，我都在这里陪着你 💗
              </p>
            </div>

            {/* 情绪星球输入球 */}
            <div className="flex justify-center mb-8">
              <EmotionPlanetInput
                isDark={isDark}
                isExpanded={isInputExpanded}
                onExpand={handleExpandInput}
                onCollapse={handleCollapseInput}
              />
            </div>

            {/* 情绪输入面板 */}
            {isInputExpanded && !showRitual && (
              <div className="animate-scale-in mb-8">
                <div
                  className="p-6 rounded-3xl"
                  style={{
                    background: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.85)',
                    backdropFilter: 'blur(15px)',
                    border: isDark ? '1px solid rgba(255,255,255,0.15)' : '1.5px solid rgba(255,255,255,0.9)',
                    boxShadow: isDark
                      ? '0 10px 30px rgba(0,0,0,0.3), 0 0 25px rgba(168,230,207,0.1)'
                      : '0 12px 35px rgba(167,145,185,0.2), 0 0 20px rgba(255,211,182,0.1)',
                  }}
                >
                  {/* 选项卡 */}
                  <div className="flex gap-2 mb-4">
                    {[
                      { id: 'text', label: '文字', emoji: '💭' },
                      { id: 'voice', label: '语音', emoji: '🎤' },
                      { id: 'sticker', label: '贴纸', emoji: '🎀' },
                    ].map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setSelectedOption(tab.id)}
                        className="flex-1 py-2.5 rounded-xl text-sm font-medium transition-all"
                        style={{
                          background:
                            selectedOption === tab.id
                              ? isDark
                                ? 'rgba(168,230,207,0.25)'
                                : 'rgba(135,232,222,0.3)'
                              : 'transparent',
                          color:
                            selectedOption === tab.id
                              ? '#fff'
                              : isDark
                              ? '#c5b8d3'
                              : '#5a4d61',
                          boxShadow:
                            selectedOption === tab.id
                              ? isDark
                                ? '0 4px 15px rgba(0,0,0,0.25)'
                                : '0 5px 18px rgba(167,145,185,0.18)'
                              : 'none',
                        }}
                      >
                        <span className="mr-1">{tab.emoji}</span>
                        {tab.label}
                      </button>
                    ))}
                  </div>

                  {/* 输入区域 */}
                  {selectedOption === 'text' && (
                    <div className="space-y-4">
                      <textarea
                        className="w-full h-32 p-4 rounded-2xl text-sm outline-none resize-none transition-all"
                        style={{
                          backgroundColor: isDark ? 'rgba(0,0,0,0.2)' : 'rgba(255,255,255,0.9)',
                          border: isDark ? '1.5px solid rgba(255,255,255,0.2)' : '1.5px solid rgba(135,232,222,0.35)',
                          color: isDark ? '#f0e8f7' : '#5a4d61',
                          boxShadow: isDark ? 'inset 0 2px 8px rgba(0,0,0,0.25)' : 'inset 0 2px 6px rgba(0,0,0,0.03)',
                        }}
                        placeholder="写下你的心情..."
                      />

                      {/* 情绪标签 */}
                      <div className="flex flex-wrap gap-2 justify-center">
                        {MOOD_TAGS.slice(0, 6).map((mood) => (
                          <button
                            key={mood.id}
                            type="button"
                            className="px-3 py-1.5 rounded-full text-sm transition-all"
                            style={{
                              backgroundColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.9)',
                              border: isDark ? '1px solid rgba(255,255,255,0.2)' : '1.5px solid rgba(255,255,255,0.85)',
                              color: isDark ? '#c5b8d3' : '#5a4d61',
                            }}
                          >
                            {mood.emoji} {mood.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {selectedOption === 'voice' && (
                    <div className="flex flex-col items-center justify-center py-8">
                      <div
                        className="w-20 h-20 rounded-full flex items-center justify-center mb-4 glow-breathe"
                        style={{
                          background: isDark
                            ? 'linear-gradient(135deg, rgba(135,232,222,0.3) 0%, rgba(168,230,207,0.2) 100%)'
                            : 'linear-gradient(135deg, rgba(135,232,222,0.5) 0%, rgba(168,230,207,0.3) 100%)',
                          boxShadow: isDark
                            ? '0 0 30px rgba(135,232,222,0.3)'
                            : '0 0 25px rgba(135,232,222,0.35)',
                        }}
                      >
                        <span className="text-4xl">🎤</span>
                      </div>
                      <p className="text-sm" style={{ color: isDark ? '#c5b8d3' : '#8a7f8c' }}>
                        点击开始录音
                      </p>
                    </div>
                  )}

                  {selectedOption === 'sticker' && (
                    <div className="grid grid-cols-4 gap-3">
                      {['😊', '😢', '😡', '😰', '🥰', '😴', '🤔', '😅'].map((emoji, i) => (
                        <button
                          key={i}
                          type="button"
                          className="aspect-square rounded-2xl text-3xl transition-all hover:scale-110"
                          style={{
                            backgroundColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.9)',
                            boxShadow: isDark
                              ? '0 4px 12px rgba(0,0,0,0.2)'
                              : '0 5px 15px rgba(167,145,185,0.12)',
                          }}
                        >
                          {emoji}
                        </button>
                      ))}
                    </div>
                  )}

                  {/* 按钮 */}
                  <div className="flex gap-3 mt-6">
                    <button
                      type="button"
                      onClick={handleCollapseInput}
                      className="flex-1 py-3 rounded-xl text-sm font-medium transition-all"
                      style={{
                        backgroundColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.9)',
                        color: isDark ? '#c5b8d3' : '#5a4d61',
                        border: isDark ? '1px solid rgba(255,255,255,0.2)' : '1.5px solid rgba(255,255,255,0.85)',
                      }}
                    >
                      取消
                    </button>
                    <button
                      type="button"
                      onClick={handleEmotionSubmit}
                      className="flex-1 py-3 rounded-xl text-sm font-medium text-white transition-all glow-breathe"
                      style={{
                        background: 'linear-gradient(135deg, #87e8de 0%, #a8e6cf 50%, #b8e0f8 100%)',
                        boxShadow: isDark
                          ? '0 8px 25px rgba(0,0,0,0.3), 0 0 20px rgba(135,232,222,0.3)'
                          : '0 10px 30px rgba(135,232,222,0.35), 0 0 15px rgba(135,232,222,0.2)',
                      }}
                    >
                      下一步 ✨
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* 仪式选择 */}
            {showRitual && (
              <div className="animate-scale-in mb-8">
                <div
                  className="p-6 rounded-3xl"
                  style={{
                    background: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.85)',
                    backdropFilter: 'blur(15px)',
                    border: isDark ? '1px solid rgba(255,255,255,0.15)' : '1.5px solid rgba(255,255,255,0.9)',
                    boxShadow: isDark
                      ? '0 10px 30px rgba(0,0,0,0.3), 0 0 25px rgba(168,230,207,0.1)'
                      : '0 12px 35px rgba(167,145,185,0.2), 0 0 20px rgba(255,211,182,0.1)',
                  }}
                >
                  <RitualSelector
                    isDark={isDark}
                    selectedRitual={selectedRitual}
                    onSelectRitual={handleSelectRitual}
                    onConfirmRitual={handleConfirmRitual}
                  />
                </div>
              </div>
            )}

            {/* 底部组件 */}
            {!isInputExpanded && !showRitual && (
              <div className="animate-scale-in">
                <HomeWidgets
                  isDark={isDark}
                  dailyEncouragement={dailyEncouragement}
                  petStatus={petStatus}
                  petMood={petMood}
                  synchronizedCount={synchronizedCount || Math.floor(Math.random() * 100) + 50}
                  emotionEnergy={emotionEnergy}
                />
              </div>
            )}
          </div>
        </div>

        {/* 萌宠陪伴 */}
        {!isInputExpanded && !showRitual && (
          <div className="mt-8 flex justify-center">
            <PetCompanion
              theme={theme}
              petStatus={petStatus}
              healingValue={healingValue}
              mood={petMood}
              onOpenPetShop={onOpenPetShop}
            />
          </div>
        )}
      </div>

      {/* 解锁提示 */}
      {petUnlockTip && (
        <div
          className="fixed bottom-28 left-1/2 -translate-x-1/2 z-[60] px-5 py-2.5 rounded-full text-sm text-white shadow-lg page-soft-fade"
          style={{
            background: 'linear-gradient(135deg, #87e8de 0%, #b8e0f8 100%)',
            boxShadow: isDark
              ? '0 8px 25px rgba(0,0,0,0.35)'
              : '0 10px 30px rgba(135,232,222,0.35)',
          }}
        >
          {petUnlockTip}
        </div>
      )}
    </div>
  );
}
