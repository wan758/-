import React, { useState } from 'react';
import { Loader2, LogIn } from 'lucide-react';
import PetAvatar from '../pet/PetAvatar';
import { PET_SPECIES, PET_TYPE_LABELS, PET_TYPE_BLURB } from '../../lib/petLogic';

/** 选宠预览用示例装扮（仅展示，领养后仍以解锁逻辑为准） */
const PREVIEW_EQUIPPED = {
  outfit: 'outfit_onesie',
  scarf: 'scarf_soft',
  charm: 'charm_dot',
};

export default function PetSelectPage({
  theme,
  adoptPet,
  onDone,
  showLoginLink = false,
  onOpenLogin,
}) {
  const isDark = theme === 'dark';
  const [pick, setPick] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleConfirm = async () => {
    if (!pick || !adoptPet) return;
    setLoading(true);
    try {
      await adoptPet(pick);
      onDone?.();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className={`min-h-screen pb-28 px-5 pt-12 page-soft-fade clay-rise-in ${
        isDark ? 'text-[#e8e4dc]' : 'text-[#6f5542]'
      }`}
    >
      <div className="max-w-lg mx-auto">
        <div className="flex justify-end mb-4">
          {showLoginLink && (
            <button
              type="button"
              onClick={() => onOpenLogin?.()}
              className="flex items-center gap-1.5 px-3 py-2 rounded-2xl clay-chip clay-press text-xs font-medium text-[#7f6650] touch-manipulation"
            >
              <LogIn size={16} />
              登录
            </button>
          )}
        </div>

        <div className="text-center mb-8">
          <p className="text-[11px] tracking-[0.2em] text-teal-600/75 dark:text-teal-400/80 uppercase mb-2">
            Healing Space
          </p>
          <h1 className="text-2xl font-bold tracking-wide text-[#6f5542] dark:text-[#f0ebe3]">
            选一只小伙伴陪你
          </h1>
          <p className="mt-2 text-sm text-[#9c897a] dark:text-[#a89f93]">
            小猫、小狗、兔兔、海豹和云朵精灵都可以选～带进主页再一起攒治愈值、解锁装扮
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          {PET_SPECIES.map((id) => {
            const selected = pick === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setPick(id)}
                className={`text-left p-4 rounded-[28px] border-2 transition-all clay-press touch-manipulation clay-card ${
                  selected
                    ? 'border-teal-400/90 ring-2 ring-teal-300/40 shadow-md'
                    : 'border-white/70 hover:border-teal-200/80'
                }`}
              >
                <div className="flex justify-center mb-2">
                  <div className="w-[76px] h-[76px]">
                    <PetAvatar petType={id} mood="idle" equipped={PREVIEW_EQUIPPED} compact />
                  </div>
                </div>
                <p className="text-sm font-semibold text-center text-[#6f5542] dark:text-[#eee8df]">
                  {PET_TYPE_LABELS[id]}
                </p>
                <p className="mt-1 text-[11px] leading-snug text-center text-[#9c897a] dark:text-[#9a928a] line-clamp-2">
                  {PET_TYPE_BLURB[id]}
                </p>
              </button>
            );
          })}
        </div>

        <div className="fixed bottom-0 inset-x-0 z-40 pb-[env(safe-area-inset-bottom,12px)] px-5 pt-3 bg-[#fff9ef]/95 dark:bg-[#1f2228]/95 backdrop-blur-md border-t border-white/60 dark:border-white/10">
          <button
            type="button"
            disabled={!pick || loading}
            onClick={handleConfirm}
            className="w-full min-h-[52px] rounded-[26px] font-medium flex items-center justify-center gap-2 text-white shadow-lg bg-gradient-to-r from-teal-400 to-blue-500 disabled:opacity-45 clay-press border border-white/30"
          >
            {loading ? (
              <>
                <Loader2 className="animate-spin" size={20} />
                保存中…
              </>
            ) : (
              '带 TA 回主页'
            )}
          </button>
          <p className="text-center text-[10px] text-[#b0a090] dark:text-[#7d766c] mt-2">
            之后可在「萌宠小屋」里换装与查看说明
          </p>
        </div>
      </div>
    </div>
  );
}
