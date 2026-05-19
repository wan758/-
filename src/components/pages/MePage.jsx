import React, { useState } from 'react';
import { ChevronRight, LogIn, LogOut, Moon, ShieldCheck, SlidersHorizontal, StickyNote, Smile, Info, MessageSquareMore, FileText, Trash2, PenLine, Palette } from 'lucide-react';
import { getThemeClasses } from '../../utils/themePalette';
import { STORAGE_KEYS } from '../../constants';

export default function MePage({
  theme,
  healingValue,
  complaintsCount,
  isAuthAnonymous,
  userEmail,
  onOpenLogin,
  onSignOut,
  onOpenHistory,
  onOpenEmojis,
  onToggleTheme,
  fontScale,
  onChangeFontScale,
  onClearAll,
}) {
  const { bg, text, textSecondary } = getThemeClasses(theme);
  const isDark = theme === 'dark';
  const [infoSheet, setInfoSheet] = useState(null);
  const [clearStep, setClearStep] = useState(null);
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const [feedbackText, setFeedbackText] = useState('');
  const [feedbackErr, setFeedbackErr] = useState('');
  const [feedbackDone, setFeedbackDone] = useState(false);
  const anonymous = isAuthAnonymous !== false;

  return (
    <div className={`min-h-screen ${bg} pb-28 px-5 pt-8 page-soft-fade`}>
      <div className="max-w-xl mx-auto space-y-4">
        <section className="p-5 rounded-3xl border border-white/70 bg-white/80 dark:bg-[#252830]/85 dark:border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-teal-400 to-blue-400 text-white flex items-center justify-center text-xl font-semibold">
              匿
            </div>
            <div className="min-w-0">
              <p className={`font-semibold ${text}`}>{anonymous ? '匿名用户' : '已登录用户'}</p>
              <p className={`text-xs truncate ${textSecondary}`}>{anonymous ? '可登录后开启云同步' : userEmail}</p>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
            <div className="rounded-2xl bg-[#f4efe8] dark:bg-[#303640] p-3">
              <p className={textSecondary}>治愈值</p>
              <p className={`${text} font-semibold text-lg`}>{healingValue}</p>
            </div>
            <div className="rounded-2xl bg-[#f4efe8] dark:bg-[#303640] p-3">
              <p className={textSecondary}>吐槽数</p>
              <p className={`${text} font-semibold text-lg`}>{complaintsCount}</p>
            </div>
          </div>
        </section>

        <section className="p-5 rounded-3xl border border-white/70 bg-white/80 dark:bg-[#252830]/85 dark:border-white/10">
          <h3 className={`font-semibold ${text}`}>我的记录</h3>
            <div className="grid grid-cols-2 gap-3 mt-3">
              <button
                type="button"
                onClick={onOpenHistory}
                className="rounded-2xl bg-[#f4efe8] dark:bg-[#303640] p-4 text-left flex flex-col gap-2 clay-press"
              >
                <div className="w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                  <PenLine size={18} className="text-blue-500" />
                </div>
                <div>
                  <p className={`text-[10px] ${textSecondary}`}>我的吐槽</p>
                  <p className={`text-sm font-semibold ${text}`}>{complaintsCount} 条</p>
                </div>
              </button>
              <button
                type="button"
                onClick={onOpenEmojis}
                className="rounded-2xl bg-[#f4efe8] dark:bg-[#303640] p-4 text-left flex flex-col gap-2 clay-press"
              >
                <div className="w-8 h-8 rounded-lg bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
                  <Palette size={18} className="text-purple-500" />
                </div>
                <div>
                  <p className={`text-[10px] ${textSecondary}`}>表情图鉴</p>
                  <p className={`text-sm font-semibold ${text}`}>16+ 套</p>
                </div>
              </button>
            </div>
        </section>

        <section className="p-5 rounded-3xl border border-white/70 bg-white/80 dark:bg-[#252830]/85 dark:border-white/10">
          <h3 className={`font-semibold ${text}`}>功能设置</h3>
          <div className="mt-3 space-y-3 text-sm">
            <div className="rounded-2xl bg-[#f4efe8] dark:bg-[#303640] p-4">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2"><SlidersHorizontal size={16} /> 字体大小</span>
                <span className={textSecondary}>{fontScale}%</span>
              </div>
              <input
                type="range"
                min="80"
                max="150"
                step="5"
                value={fontScale}
                onChange={(e) => onChangeFontScale?.(Number(e.target.value))}
                className="w-full mt-2 accent-teal-500"
              />
            </div>

            <button
              type="button"
              onClick={onToggleTheme}
              className="w-full min-h-[48px] rounded-2xl bg-[#f4efe8] dark:bg-[#303640] px-4 flex items-center justify-between text-sm"
            >
              <span className="flex items-center gap-2"><Moon size={16} /> 深色模式</span>
              <div className={`w-10 h-6 rounded-full transition-colors relative ${theme === 'dark' ? 'bg-teal-500' : 'bg-gray-300'}`}>
                <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${theme === 'dark' ? 'left-5' : 'left-1'}`} />
              </div>
            </button>

            {anonymous ? (
              <button type="button" onClick={onOpenLogin} className="w-full min-h-[48px] rounded-2xl bg-[#f4efe8] dark:bg-[#303640] px-4 flex items-center justify-between">
                <span className="flex items-center gap-2"><LogIn size={16} /> 账号登录设置</span>
                <ChevronRight size={16} />
              </button>
            ) : (
              <button type="button" onClick={onSignOut} className="w-full min-h-[48px] rounded-2xl bg-[#f4efe8] dark:bg-[#303640] px-4 flex items-center justify-between">
                <span className="flex items-center gap-2"><LogOut size={16} /> 退出登录</span>
                <ChevronRight size={16} />
              </button>
            )}
          </div>
        </section>

        <section className="p-5 rounded-3xl border border-white/70 bg-white/80 dark:bg-[#252830]/85 dark:border-white/10">
          <h3 className={`font-semibold ${text}`}>关于软件</h3>
          <div className="mt-3 space-y-2 text-sm">
            <button
              type="button"
              onClick={() =>
                setInfoSheet({
                  title: '产品介绍',
                  body: '情绪垃圾桶 Pro\n\n这是一款致力于为您提供安全、私密的吐槽空间的应用。在这里，您可以放下所有的伪装，把烦恼丢进「垃圾桶」，通过白噪音、同频安慰等方式获得心灵的慰藉。',
                })
              }
              className="w-full min-h-[44px] rounded-2xl bg-[#f4efe8] dark:bg-[#303640] px-4 flex items-center justify-between"
            >
              <span className="flex items-center gap-2"><Info size={16} /> 产品介绍</span>
              <ChevronRight size={16} className={textSecondary} />
            </button>
            <button
              type="button"
              onClick={() => {
                setFeedbackErr('');
                setFeedbackDone(false);
                setFeedbackText('');
                setFeedbackOpen(true);
              }}
              className="w-full min-h-[44px] rounded-2xl bg-[#f4efe8] dark:bg-[#303640] px-4 flex items-center justify-between"
            >
              <span className="flex items-center gap-2"><MessageSquareMore size={16} /> 意见反馈</span>
              <ChevronRight size={16} className={textSecondary} />
            </button>
            <button
              type="button"
              onClick={() =>
                setInfoSheet({
                  title: '隐私协议',
                  body: '我们非常重视您的隐私。应用仅保存必要的本地数据（如吐槽内容、治愈值、宠物状态等），除非您主动注册登录，否则我们不会在云端存储您的任何个人信息。',
                })
              }
              className="w-full min-h-[44px] rounded-2xl bg-[#f4efe8] dark:bg-[#303640] px-4 flex items-center justify-between"
            >
              <span className="flex items-center gap-2"><FileText size={16} /> 隐私协议</span>
              <ChevronRight size={16} className={textSecondary} />
            </button>
          </div>
        </section>

        <button
          type="button"
          onClick={() => setClearStep(1)}
          className="w-full min-h-[50px] rounded-2xl bg-gradient-to-r from-red-500 to-orange-500 text-white font-medium active:scale-95 transition-transform"
        >
          <Trash2 size={16} className="inline mr-2" />
          清除全部数据
        </button>
        <p className={`text-center text-xs ${textSecondary}`}>情绪垃圾桶 Pro v1.0.0</p>
      </div>

      {clearStep != null && (
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-black/50"
          role="dialog"
          aria-modal="true"
        >
          <div
            className={`max-w-sm w-full rounded-3xl p-6 shadow-xl border ${
              isDark ? 'bg-[#252830] border-white/10' : 'bg-white border-white/80'
            }`}
          >
            {clearStep === 1 ? (
              <>
                <h4 className={`font-semibold text-lg ${text}`}>确认要清空数据？</h4>
                <p className={`mt-3 text-sm leading-relaxed ${textSecondary}`}>
                  将删除本机的吐槽记录、治愈值、萌宠与装扮等本地数据（若已登录，云端数据也会按逻辑清除）。此操作很重要，请谨慎。
                </p>
                <div className="mt-6 flex gap-3">
                  <button
                    type="button"
                    onClick={() => setClearStep(null)}
                    className="flex-1 py-3 rounded-2xl border border-gray-200 dark:border-white/10 text-sm font-medium"
                  >
                    取消
                  </button>
                  <button
                    type="button"
                    onClick={() => setClearStep(2)}
                    className="flex-1 py-3 rounded-2xl bg-amber-500 text-white text-sm font-medium"
                  >
                    我仍要清除
                  </button>
                </div>
              </>
            ) : (
              <>
                <h4 className={`font-semibold text-lg ${text}`}>最后一次确认</h4>
                <p className={`mt-3 text-sm leading-relaxed ${textSecondary}`}>
                  清空后无法恢复。确定要一键清除全部数据吗？
                </p>
                <div className="mt-6 flex gap-3">
                  <button
                    type="button"
                    onClick={() => setClearStep(null)}
                    className="flex-1 py-3 rounded-2xl border border-gray-200 dark:border-white/10 text-sm font-medium"
                  >
                    再想想
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onClearAll?.();
                      setClearStep(null);
                      window.location.reload();
                    }}
                    className="flex-1 py-3 rounded-2xl bg-red-600 text-white text-sm font-medium"
                  >
                    确认清空
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {feedbackOpen && (
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-black/50"
          role="dialog"
          aria-modal="true"
          onClick={() => !feedbackDone && setFeedbackOpen(false)}
        >
          <div
            className={`max-w-sm w-full rounded-3xl p-6 shadow-xl border ${
              isDark ? 'bg-[#252830] border-white/10' : 'bg-white border-white/80'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            {!feedbackDone ? (
              <>
                <h4 className={`font-semibold text-lg ${text}`}>意见反馈</h4>
                <p className={`mt-2 text-xs ${textSecondary}`}>
                  写下你的想法或遇到的问题，提交后我们会记在本地存档里（演示版无后端）。
                </p>
                <textarea
                  value={feedbackText}
                  onChange={(e) => {
                    setFeedbackText(e.target.value);
                    setFeedbackErr('');
                  }}
                  placeholder="至少写几个字再提交哦～"
                  rows={5}
                  className={`mt-4 w-full rounded-2xl px-4 py-3 text-sm border resize-none ${
                    isDark
                      ? 'bg-[#1f232b] border-white/10 text-white placeholder-gray-500'
                      : 'bg-[#faf7f2] border-[#e8dfd4] text-[#6f5542]'
                  }`}
                />
                {feedbackErr ? (
                  <p className="mt-2 text-xs text-red-500">{feedbackErr}</p>
                ) : null}
                <div className="mt-4 flex gap-3">
                  <button
                    type="button"
                    onClick={() => setFeedbackOpen(false)}
                    className="flex-1 py-3 rounded-2xl border border-gray-200 dark:border-white/10 text-sm font-medium"
                  >
                    取消
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const t = feedbackText.trim();
                      if (t.length < 4) {
                        setFeedbackErr('请先填写至少 4 个字的反馈内容再提交。');
                        return;
                      }
                      try {
                        const raw = localStorage.getItem(STORAGE_KEYS.FEEDBACK_LOG);
                        let arr = [];
                        try {
                          const p = JSON.parse(raw || '[]');
                          arr = Array.isArray(p) ? p : [];
                        } catch {
                          arr = [];
                        }
                        arr.push({
                          at: new Date().toISOString(),
                          text: t.slice(0, 2000),
                        });
                        localStorage.setItem(
                          STORAGE_KEYS.FEEDBACK_LOG,
                          JSON.stringify(arr.slice(-40))
                        );
                      } catch (e) {
                        console.warn('feedback save', e);
                      }
                      setFeedbackDone(true);
                    }}
                    className="flex-1 py-3 rounded-2xl bg-gradient-to-r from-teal-400 to-blue-400 text-white text-sm font-medium"
                  >
                    提交反馈
                  </button>
                </div>
              </>
            ) : (
              <>
                <h4 className={`font-semibold text-lg ${text}`}>已收到你的反馈</h4>
                <p className={`mt-3 text-sm leading-relaxed ${textSecondary}`}>
                  感谢你愿意花时间写下来，我们会认真对待每一条心声。
                </p>
                <button
                  type="button"
                  onClick={() => setFeedbackOpen(false)}
                  className="mt-6 w-full py-3 rounded-2xl bg-gradient-to-r from-teal-400 to-blue-400 text-white text-sm font-medium"
                >
                  关闭
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {infoSheet && (
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-black/50"
          role="dialog"
          aria-modal="true"
          onClick={() => setInfoSheet(null)}
        >
          <div
            className={`max-w-sm w-full rounded-3xl p-6 shadow-xl border ${
              isDark ? 'bg-[#252830] border-white/10' : 'bg-white border-white/80'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <h4 className={`font-semibold text-lg ${text}`}>{infoSheet.title}</h4>
            <p className={`mt-4 text-sm leading-relaxed whitespace-pre-wrap ${textSecondary}`}>
              {infoSheet.body}
            </p>
            <button
              type="button"
              onClick={() => setInfoSheet(null)}
              className="mt-6 w-full py-3 rounded-2xl bg-gradient-to-r from-teal-400 to-blue-400 text-white text-sm font-medium"
            >
              知道了
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
