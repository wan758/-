import React, { useState, useEffect } from 'react';
import { Send, Ghost, X, Loader2 } from 'lucide-react';
import { MOOD_TAGS } from '../../constants';
import { getThemeClasses, getMoodColorClasses } from '../../utils/themePalette';

export default function VentPage({ 
  theme, 
  onBack, 
  onSubmit,
  preselectedMood 
}) {
  const { bg, card, text, textSecondary, border, cardSolid } = getThemeClasses(theme);
  const isDark = theme === 'dark';
  const [content, setContent] = useState('');
  const [selectedMood, setSelectedMood] = useState(preselectedMood || null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (preselectedMood) setSelectedMood(preselectedMood);
  }, [preselectedMood]);

  const handleSubmit = async () => {
    const text = content.trim();
    if (!text || isSubmitting) return;
    setIsSubmitting(true);
    try {
      await Promise.resolve(onSubmit(text, selectedMood?.id || null));
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  // 马卡龙主题颜色
  const macaronGradients = {
    primary: isDark ? 'from-[#87e8de]/25 to-[#b8e0f8]/20' : 'from-[#e8f7ef] to-[#dff4e9]',
    secondary: isDark ? 'from-[#ffd3b6]/20 to-[#e8d5f7]/18' : 'from-[#fff0ea] to-[#ffe8df]',
  };

  return (
    <div className={`fixed inset-0 z-50 flex flex-col clay-rise-in`} style={{
      background: isDark 
        ? 'linear-gradient(180deg, rgba(26, 22, 37, 1) 0%, rgba(28, 26, 45, 1) 100%)' 
        : 'linear-gradient(180deg, rgba(254, 249, 243, 1) 0%, rgba(248, 246, 255, 1) 100%)',
    }}>
      {/* 梦幻背景装饰 */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-10 w-40 h-40 rounded-full blur-3xl" style={{ background: isDark ? 'rgba(135, 232, 222, 0.15)' : 'rgba(135, 232, 222, 0.25)' }} />
        <div className="absolute top-32 right-10 w-36 h-36 rounded-full blur-3xl" style={{ background: isDark ? 'rgba(255, 211, 182, 0.12)' : 'rgba(255, 211, 182, 0.22)' }} />
        <div className="absolute bottom-40 left-20 w-32 h-32 rounded-full blur-3xl" style={{ background: isDark ? 'rgba(232, 213, 247, 0.12)' : 'rgba(232, 213, 247, 0.20)' }} />
      </div>
      
      {/* 顶部栏 */}
      <div className={`relative z-10 flex items-center justify-between px-5 pt-14 pb-4`} style={{
        borderBottom: isDark ? '1px solid rgba(255,255,255,0.12)' : '1px solid rgba(255,255,255,0.85)',
      }}>
        <button 
          onClick={onBack} 
          className="p-2.5 rounded-2xl clay-press"
          style={{
            backgroundColor: isDark ? 'rgba(255,255,255,0.10)' : 'rgba(255,255,255,0.8)',
            border: isDark ? '1px solid rgba(255,255,255,0.20)' : '1px solid rgba(255,255,255,0.9)',
            boxShadow: isDark ? '0 4px 12px rgba(0,0,0,0.2)' : '0 5px 15px rgba(167,145,185,0.12)',
          }}
        >
          <X size={22} style={{ color: isDark ? '#c5b8d3' : '#7a6e82' }} />
        </button>
        
        <div className="flex items-center gap-2 px-4 py-2 rounded-full" style={{
          background: isDark 
            ? 'linear-gradient(135deg, rgba(135, 232, 222, 0.18) 0%, rgba(184, 224, 248, 0.15) 100%)' 
            : 'linear-gradient(135deg, rgba(135, 232, 222, 0.25) 0%, rgba(184, 224, 248, 0.22) 100%)',
          border: isDark ? '1px solid rgba(135, 232, 222, 0.3)' : '1px solid rgba(135, 232, 222, 0.4)',
          boxShadow: isDark ? '0 4px 15px rgba(0,0,0,0.2)' : '0 5px 18px rgba(167,145,185,0.15)',
        }}>
          <Ghost size={14} style={{ color: isDark ? '#87e8de' : '#5dd9cd' }} />
          <span className="text-xs font-medium" style={{ color: isDark ? '#e8d5f7' : '#5a4d61' }}>
            匿名保护中
          </span>
        </div>
        
        <div className="w-10" />
      </div>
      
      {/* 内容区 */}
      <div className="relative z-10 flex-1 px-6 pt-6">
        <div className="macaron-card p-6" style={{
          background: isDark 
            ? 'linear-gradient(180deg, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0.08) 100%)' 
            : 'linear-gradient(180deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.75) 100%)',
        }}>
          {/* 标题 */}
          <div className="mb-5 flex items-center gap-3">
            <div className="text-2xl">💜</div>
            <div>
              <h2 className="text-lg font-semibold" style={{ color: isDark ? '#f0e8f7' : '#5a4d61' }}>
                情绪树洞
              </h2>
              <p className="text-xs mt-0.5" style={{ color: isDark ? '#9a8da8' : '#7a6e82' }}>
                把烦恼说出来，这里没人认识你～
              </p>
            </div>
          </div>
          
          {/* 输入框 */}
          <textarea
            autoFocus
            className={`w-full h-44 text-lg font-medium outline-none resize-none rounded-2xl px-4 py-3 border transition-all`}
            style={{
              backgroundColor: isDark ? 'rgba(0,0,0,0.18)' : 'rgba(255,255,255,0.85)',
              borderColor: isDark ? 'rgba(255,255,255,0.18)' : 'rgba(135, 232, 222, 0.35)',
              color: isDark ? '#f0e8f7' : '#5a4d61',
              boxShadow: isDark ? 'inset 0 2px 8px rgba(0,0,0,0.25)' : 'inset 0 2px 6px rgba(0,0,0,0.03)',
              '::placeholder': {
                color: isDark ? '#7a6e82' : '#a89ead',
              },
            }}
            placeholder="写点什么吧...你的心事我会好好接住💗"
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
          
          {/* 心情标签 */}
          <div className="mt-6">
            <p className="text-xs mb-3" style={{ color: isDark ? '#9a8da8' : '#7a6e82' }}>
              选择心情标签（可选）
            </p>
            <div className="flex flex-wrap gap-2.5">
              {MOOD_TAGS.map((mood) => {
                const colors = getMoodColorClasses(mood.id);
                const isSelected = selectedMood?.id === mood.id;
                
                // 获取心情对应马卡龙色
                const bgFrom = mood.id === 'sad' ? '#b8e0f8' : 
                              mood.id === 'angry' ? '#ffd3b6' : 
                              mood.id === 'anxious' ? '#e8d5f7' : '#a8e6cf';
                
                return (
                  <button
                    key={mood.id}
                    onClick={() => setSelectedMood(isSelected ? null : mood)}
                    className="px-4 py-2.5 rounded-2xl text-sm font-medium transition-all clay-press"
                    style={{
                      background: isSelected 
                        ? (isDark 
                            ? `linear-gradient(135deg, ${bgFrom}30 0%, ${bgFrom}20 100%)` 
                            : `linear-gradient(135deg, ${bgFrom}80 0%, ${bgFrom}50 100%)`)
                        : (isDark 
                            ? 'rgba(255,255,255,0.10)' 
                            : 'rgba(255,255,255,0.80)'),
                      color: isSelected ? (isDark ? bgFrom : '#fff') : (isDark ? '#c5b8d3' : '#6a5f72'),
                      border: isSelected 
                        ? (isDark ? `1.5px solid ${bgFrom}50` : `1.5px solid ${bgFrom}90`) 
                        : (isDark ? '1px solid rgba(255,255,255,0.15)' : '1.5px solid rgba(255,255,255,0.9)'),
                      boxShadow: isSelected 
                        ? (isDark 
                            ? `0 6px 18px rgba(0,0,0,0.25), 0 0 15px ${bgFrom}25` 
                            : `0 8px 20px rgba(167,145,185,0.18), 0 0 12px ${bgFrom}40`)
                        : (isDark 
                            ? '0 3px 10px rgba(0,0,0,0.15)' 
                            : '0 4px 12px rgba(167,145,185,0.12)'),
                      transform: isSelected ? 'scale(1.06)' : 'scale(1)',
                    }}
                  >
                    {mood.emoji} {mood.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
      
      {/* 底部提交按钮 */}
      <div className={`relative z-10 p-5 pt-4`} style={{
        borderTop: isDark ? '1px solid rgba(255,255,255,0.12)' : '1px solid rgba(255,255,255,0.85)',
      }}>
        <button
          type="button"
          onClick={handleSubmit}
          disabled={!content.trim() || isSubmitting}
          className={`w-full py-4 rounded-3xl flex items-center justify-center gap-2.5 font-medium transition-all fuzzy-button`}
          style={{
            background: content.trim()
              ? 'linear-gradient(135deg, #87e8de 0%, #b8e0f8 50%, #e8d5f7 100%)'
              : (isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.05)'),
            color: content.trim() ? '#fff' : (isDark ? '#7a6e82' : '#a89ead'),
            border: content.trim() 
              ? '1.5px solid rgba(255,255,255,0.8)' 
              : (isDark ? '1px solid rgba(255,255,255,0.12)' : '1.5px solid rgba(255,255,255,0.9)'),
            boxShadow: content.trim() 
              ? (isDark 
                  ? '0 12px 30px rgba(0,0,0,0.4), 0 0 25px rgba(135,232,222,0.35)' 
                  : '0 14px 35px rgba(167,145,185,0.28), 0 0 20px rgba(135,232,222,0.4)')
              : '0 4px 12px rgba(0,0,0,0.08)',
            cursor: content.trim() && !isSubmitting ? 'pointer' : 'not-allowed',
            opacity: isSubmitting ? 0.8 : 1,
          }}
        >
          {isSubmitting ? (
            <>
              <Loader2 size={19} className="animate-spin" />
              <span>温柔接住中…</span>
            </>
          ) : (
            <>
              <Send size={19} className="glow-breathe" />
              <span>丢进情绪树洞</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
