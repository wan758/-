import React, { useState, useEffect, useCallback } from 'react';
import { X, Heart, Copy } from 'lucide-react';
import { EMOJI_PACKS, STORAGE_KEYS } from '../../constants';
import { getThemeClasses } from '../../utils/themePalette';

function loadFavorites() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.EMOJI_FAVORITES);
    if (!raw) return [];
    const arr = JSON.parse(raw);
    return Array.isArray(arr) ? arr : [];
  } catch {
    return [];
  }
}

function saveFavorites(list) {
  try {
    localStorage.setItem(STORAGE_KEYS.EMOJI_FAVORITES, JSON.stringify(list));
  } catch {
    /* ignore */
  }
}

export default function EmojiStickersPage({ theme, onBack }) {
  const { bg, card, text, textSecondary, border, cardSolid } = getThemeClasses(theme);
  const [favorites, setFavorites] = useState(loadFavorites);
  const [tab, setTab] = useState('fav');
  const [toast, setToast] = useState(null);

  useEffect(() => {
    saveFavorites(favorites);
  }, [favorites]);

  const showToast = useCallback((msg) => {
    setToast(msg);
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const t = setTimeout(() => setToast(null), 2200);
    return () => clearTimeout(t);
  }, [toast]);

  const toggleFavorite = (emoji) => {
    setFavorites((prev) => {
      if (prev.includes(emoji)) {
        showToast('已从收藏移除');
        return prev.filter((e) => e !== emoji);
      }
      showToast('已加入收藏');
      return [...prev, emoji];
    });
  };

  const copyEmoji = async (emoji) => {
    try {
      await navigator.clipboard.writeText(emoji);
      showToast('已复制到剪贴板');
    } catch {
      showToast('长按表情可手动复制');
    }
  };

  const squareClass =
    'w-14 h-14 text-3xl rounded-2xl bg-[#f4efe8] dark:bg-[#303640] border border-white/70 dark:border-white/10 shadow-sm active:scale-90 transition-transform touch-manipulation';

  return (
    <div className={`fixed inset-0 ${bg} z-50 flex flex-col page-soft-fade`}>
      <header
        className={`relative z-20 flex items-center justify-between px-5 pt-16 pb-4 ${cardSolid} backdrop-blur-xl border-b ${border}`}
      >
        <button
          type="button"
          onClick={onBack}
          className="p-2 rounded-xl active:scale-95 touch-manipulation"
          aria-label="返回"
        >
          <X size={22} className="text-gray-400" />
        </button>
        <div className="text-center">
          <h2 className={`${text} font-medium`}>表情包收藏</h2>
          <p className="text-[11px] text-gray-400 mt-0.5">统一尺寸 · 分类清晰</p>
        </div>
        <div className="w-10" />
      </header>

      <div className="relative z-20 flex-1 overflow-y-auto overscroll-contain px-5 pb-28 pt-4">
        <div className="grid grid-cols-2 gap-2 p-1 rounded-2xl border border-white/70 bg-white/70 dark:bg-[#252830]/70 dark:border-white/10 mb-4">
          <button
            type="button"
            onClick={() => setTab('fav')}
            className={`min-h-[42px] rounded-xl text-sm ${tab === 'fav' ? 'bg-gradient-to-r from-teal-400 to-blue-400 text-white' : text}`}
          >
            我的收藏
          </button>
          <button
            type="button"
            onClick={() => setTab('plaza')}
            className={`min-h-[42px] rounded-xl text-sm ${tab === 'plaza' ? 'bg-gradient-to-r from-teal-400 to-blue-400 text-white' : text}`}
          >
            表情包广场
          </button>
        </div>

        {tab === 'fav' ? (
          <section className={`min-h-[220px] p-4 rounded-[28px] border ${border} ${card}`}>
            <div className="flex items-center gap-2 mb-3">
              <Heart size={16} className="text-rose-400 fill-rose-400" />
              <span className={`text-sm font-medium ${text}`}>我的收藏（{favorites.length}）</span>
            </div>
            {favorites.length === 0 ? (
              <p className={`text-sm ${textSecondary} text-center py-14`}>
                还没有收藏表情。去「表情包广场」点心形即可加入。
              </p>
            ) : (
              <div className="grid grid-cols-4 sm:grid-cols-5 gap-3 justify-items-center">
                {favorites.map((emoji) => (
                  <button key={emoji} type="button" onClick={() => copyEmoji(emoji)} className={squareClass}>
                    {emoji}
                  </button>
                ))}
              </div>
            )}
          </section>
        ) : (
          <div className="space-y-6">
            {EMOJI_PACKS.map((pack) => {
              const titleMap = {
                heal: '治愈',
                cute: '温柔',
                mood: '吐槽',
                fun: '安慰',
              };
              return (
                <section key={pack.id}>
                  <div className="mb-3">
                    <h3 className={`text-base font-medium ${text}`}>{titleMap[pack.id] || pack.title}</h3>
                    <p className="text-xs text-gray-400 mt-0.5">{pack.subtitle}</p>
                  </div>
                  <div className="grid grid-cols-4 sm:grid-cols-5 gap-3">
                    {pack.items.map((emoji) => {
                      const isFav = favorites.includes(emoji);
                      return (
                        <div key={`${pack.id}-${emoji}`} className="relative">
                          <button type="button" onClick={() => copyEmoji(emoji)} className={squareClass}>
                            {emoji}
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleFavorite(emoji)}
                            className="absolute -top-1 -right-1 w-7 h-7 rounded-full bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 shadow flex items-center justify-center active:scale-90 touch-manipulation z-30"
                            aria-label={isFav ? '取消收藏' : '收藏'}
                          >
                            <Heart
                              size={14}
                              className={isFav ? 'text-rose-500 fill-rose-500' : 'text-gray-300'}
                            />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </section>
              );
            })}
          </div>
        )}

        <p className={`text-center text-xs ${textSecondary} pb-4 mt-4 flex items-center justify-center gap-1`}>
          <Copy size={12} />
          点表情复制，点心形收藏
        </p>
      </div>

      {toast && (
        <div
          className="fixed bottom-24 left-1/2 -translate-x-1/2 z-[60] px-5 py-2.5 rounded-full bg-gray-900/90 text-white text-sm shadow-lg animate-fade-up"
          role="status"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
