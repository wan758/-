import React, { useState } from 'react';
import { X, Mail, Lock, Loader2, Sparkles, UserPlus, LogIn } from 'lucide-react';
import { isSupabaseConfigured, authService } from '../../lib/supabase';
import { getThemeClasses } from '../../utils/themePalette';

export default function LoginPage({ theme, onBack, onSuccess }) {
  const { bg, card, text, textSecondary, border, cardSolid } = getThemeClasses(theme);
  const isDark = theme === 'dark';
  const [mode, setMode] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [hint, setHint] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setHint('');
    if (!isSupabaseConfigured) {
      setError('未配置 Supabase，无法使用邮箱登录。请在 .env 中填写 VITE_SUPABASE_URL 与 VITE_SUPABASE_ANON_KEY。');
      return;
    }
    const em = email.trim();
    if (!em || !password) {
      setError('请填写邮箱和密码');
      return;
    }
    if (password.length < 6) {
      setError('密码至少 6 位');
      return;
    }

    setLoading(true);
    try {
      if (mode === 'login') {
        await authService.signInWithEmail(em, password);
        await onSuccess?.();
      } else {
        const data = await authService.signUpWithEmail(em, password);
        if (data.session) {
          await onSuccess?.();
        } else {
          setHint(
            '注册成功。若项目在 Supabase 中开启了「邮箱确认」，请前往邮箱点击链接后再登录。'
          );
        }
      }
    } catch (err) {
      setError(err.message || '操作失败，请稍后重试');
    } finally {
      setLoading(false);
    }
  };

  const handleForgot = async () => {
    setError('');
    setHint('');
    const em = email.trim();
    if (!em) {
      setError('请先填写邮箱，再点找回密码');
      return;
    }
    if (!isSupabaseConfigured) return;
    setLoading(true);
    try {
      await authService.resetPasswordForEmail(em);
      setHint('已发送重置邮件（若邮箱已注册），请查收收件箱与垃圾箱。');
    } catch (err) {
      setError(err.message || '发送失败');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`fixed inset-0 ${bg} z-50 flex flex-col`}>
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-teal-100/40 via-cyan-50/20 to-violet-100/35 dark:from-teal-950/40 dark:via-transparent dark:to-violet-950/30" />
        <div className="absolute top-24 left-1/2 -translate-x-1/2 w-72 h-72 rounded-full bg-gradient-to-br from-teal-200/30 to-blue-300/25 blur-3xl" />
        <div className="absolute bottom-32 right-8 w-48 h-48 rounded-full bg-gradient-to-br from-pink-200/30 to-rose-300/25 blur-3xl" />
      </div>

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
        <h2 className={`${text} font-medium`}>账号登录</h2>
        <div className="w-10" />
      </header>

      <div className="relative z-20 flex-1 overflow-y-auto px-6 pt-8 pb-28">
        <div className="max-w-md mx-auto">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-[22px] bg-gradient-to-br from-teal-400 to-blue-500 shadow-lg mb-4">
              <Sparkles size={30} className="text-white" />
            </div>
            <p className={`text-sm ${textSecondary} leading-relaxed`}>
              使用邮箱登录后，数据与云端账号绑定，换设备也可同步（需配置 Supabase）。
            </p>
          </div>

          {!isSupabaseConfigured && (
            <div
              className={`mb-6 p-4 rounded-2xl border border-amber-200/80 bg-amber-50/90 dark:bg-amber-950/40 dark:border-amber-800/60 text-sm text-amber-900 dark:text-amber-100`}
            >
              当前未检测到 Supabase 环境变量，页面仅供界面预览。配置后可使用真实登录。
            </div>
          )}

          <div
            className={`flex rounded-2xl p-1 mb-6 border ${border} ${isDark ? 'bg-[#1f2228]' : 'bg-gray-100/80'}`}
          >
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setError('');
                setHint('');
              }}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-medium transition-all touch-manipulation ${
                mode === 'login'
                  ? 'bg-white dark:bg-gray-800 shadow-md text-teal-600 dark:text-teal-400'
                  : 'text-gray-500'
              }`}
            >
              <LogIn size={18} />
              登录
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('register');
                setError('');
                setHint('');
              }}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-medium transition-all touch-manipulation ${
                mode === 'register'
                  ? 'bg-white dark:bg-gray-800 shadow-md text-teal-600 dark:text-teal-400'
                  : 'text-gray-500'
              }`}
            >
              <UserPlus size={18} />
              注册
            </button>
          </div>

          <form onSubmit={handleSubmit} className={`space-y-4 ${card} p-6 rounded-[28px] border ${border} shadow-xl`}>
            <div>
              <label className={`text-xs ${textSecondary} mb-2 block`}>邮箱</label>
              <div className="relative">
                <Mail
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <input
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className={`w-full pl-12 pr-4 py-3.5 rounded-2xl border ${border} ${
                    isDark ? 'bg-[#252830] text-white placeholder-gray-500' : 'bg-white text-gray-800'
                  } outline-none focus:ring-2 focus:ring-teal-400/40`}
                />
              </div>
            </div>
            <div>
              <label className={`text-xs ${textSecondary} mb-2 block`}>密码（至少 6 位）</label>
              <div className="relative">
                <Lock
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <input
                  type="password"
                  autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className={`w-full pl-12 pr-4 py-3.5 rounded-2xl border ${border} ${
                    isDark ? 'bg-[#252830] text-white placeholder-gray-500' : 'bg-white text-gray-800'
                  } outline-none focus:ring-2 focus:ring-teal-400/40`}
                />
              </div>
            </div>

            {error && (
              <p className="text-sm text-red-500 dark:text-red-400 bg-red-50 dark:bg-red-950/50 px-4 py-3 rounded-xl">
                {error}
              </p>
            )}
            {hint && (
              <p className="text-sm text-teal-700 dark:text-teal-300 bg-teal-50 dark:bg-teal-950/50 px-4 py-3 rounded-xl">
                {hint}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full min-h-[52px] rounded-2xl bg-gradient-to-r from-teal-400 to-blue-500 text-white font-medium shadow-lg shadow-teal-500/25 flex items-center justify-center gap-2 disabled:opacity-60 touch-manipulation active:scale-[0.99]"
            >
              {loading ? (
                <>
                  <Loader2 size={20} className="animate-spin" />
                  处理中…
                </>
              ) : mode === 'login' ? (
                '登录'
              ) : (
                '注册账号'
              )}
            </button>

            {mode === 'login' && (
              <button
                type="button"
                onClick={handleForgot}
                disabled={loading}
                className="w-full text-sm text-teal-600 dark:text-teal-400 py-2 touch-manipulation"
              >
                忘记密码？
              </button>
            )}
          </form>

          <p className={`text-center text-xs ${textSecondary} mt-8 leading-relaxed`}>
            不登录也可使用：应用会为你创建匿名会话，数据仅存于当前匿名身份下。
          </p>
        </div>
      </div>
    </div>
  );
}
