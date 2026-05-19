import React from 'react';

export default function SplashScreen({
  theme,
  onComplete,
  dataReady = true,
  showLoginLink = true,
  onOpenLogin,
}) {
  const isDark = theme === 'dark';
  
  return (
    <div className={`fixed inset-0 bg-gradient-to-b ${
      isDark 
        ? 'from-[#1a1d20] to-[#252830]' 
        : 'from-[#f0f9f8] via-[#f5f7ff] to-[#faf5f5]'
    } flex flex-col items-center justify-center overflow-hidden`}>
      {/* 装饰元素 - 移除动画 */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-r from-teal-100/30 to-emerald-100/30 rounded-full blur-3xl" />
        <div className="absolute top-40 right-16 w-24 h-24 bg-gradient-to-r from-blue-100/30 to-indigo-100/30 rounded-full blur-2xl" />
        <div className="absolute bottom-32 left-16 w-28 h-28 bg-gradient-to-r from-pink-100/25 to-rose-100/25 rounded-full blur-3xl" />
        <div className="absolute bottom-24 right-12 w-20 h-20 bg-gradient-to-r from-amber-100/25 to-orange-100/25 rounded-full blur-2xl" />
        
        {/* 飘动的小元素 - 移除动画 */}
        <div className="absolute top-1/4 left-1/4 text-xl opacity-30">🌸</div>
        <div className="absolute top-1/3 right-1/4 text-lg opacity-25">✨</div>
        <div className="absolute bottom-1/3 left-1/3 text-base opacity-20">💫</div>
        <div className="absolute top-1/2 right-1/3 text-lg opacity-25">☁️</div>
      </div>
      
      {/* 主内容 - 移除动画 */}
      <div className="relative z-10 flex flex-col items-center">
        {/* 图标 */}
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-teal-200/40 to-blue-200/40 rounded-full blur-2xl" />
          <div className={`relative w-32 h-32 rounded-[40px] ${isDark ? 'bg-[#252830]' : 'bg-white'} shadow-2xl flex items-center justify-center`}>
            <svg className="w-14 h-14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25zM6.75 12h.008v.008H6.75V12zm0 3h.008v.008H6.75V15zm0 3h.008v.008H6.75V18z" />
            </svg>
          </div>
          <div className="absolute -top-4 -right-4 text-3xl">☁️</div>
          <div className="absolute -bottom-2 -left-6 text-2xl">🌿</div>
        </div>
        
        <h1 className="mt-10 text-2xl font-light tracking-wide text-gray-700 dark:text-white">
          情绪垃圾桶 <span className="font-medium text-teal-500">Pro</span>
        </h1>
        <p className="mt-3 text-sm text-gray-400">把烦恼丢进来，轻装再出发</p>
        
        {/* 进度条 */}
        <div className="mt-10 w-40 h-1.5 bg-gray-200/50 rounded-full overflow-hidden">
          <div className="h-full bg-teal-400 w-1/2" />
        </div>
      </div>
      
      <div className="absolute bottom-12 sm:bottom-16 left-0 right-0 z-20 flex flex-col items-center gap-4 px-6">
        <button
          type="button"
          disabled={!dataReady}
          onClick={onComplete}
          className={`px-10 py-4 rounded-full font-medium shadow-lg transition-transform ${
            dataReady
              ? 'bg-gradient-to-r from-teal-400 to-blue-400 text-white active:scale-95'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed dark:bg-gray-700 dark:text-gray-500'
          }`}
        >
          {dataReady ? '开始倾诉' : '准备中…'}
        </button>
        {showLoginLink && dataReady && (
          <button
            type="button"
            onClick={() => onOpenLogin?.()}
            className="text-sm font-medium text-teal-600 dark:text-teal-400 underline underline-offset-4 decoration-teal-400/50 active:opacity-80 touch-manipulation"
          >
            已有账号？邮箱登录 / 注册
          </button>
        )}
      </div>
    </div>
  );
}
