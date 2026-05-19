import React, { useEffect, useState, useCallback } from 'react';
import { Flame, Music4, Heart, Loader2, Sparkles, Pause, Play } from 'lucide-react';
import { COMFORT_MESSAGES, STORAGE_KEYS } from '../../constants';
import { getThemeClasses } from '../../utils/themePalette';
import { useAmbientSound } from '../../hooks/useAmbientSound';

const DURATION_PRESETS = [5, 10, 15, 30, 45, 60];

function readTimerMinutes() {
  try {
    const v = parseInt(localStorage.getItem(STORAGE_KEYS.HEALING_TIMER_MIN), 10);
    if (Number.isFinite(v) && v > 0) return Math.min(180, Math.max(1, v));
  } catch {
    /* ignore */
  }
  return 15;
}

function readTimerUnlimited() {
  try {
    return localStorage.getItem(STORAGE_KEYS.HEALING_TIMER_UNLIMITED) === '1';
  } catch {
    return false;
  }
}

export default function HealingHubPage({
  theme,
  complaints,
  onComfortSend,
  onMatchComplaint,
  onBurn,
  soundEnabled,
  onToggleSound,
  initialTab = 'relief',
  onTabChange,
}) {
  const { bg, text, textSecondary } = getThemeClasses(theme);
  const [tab, setTab] = useState(initialTab);
  const ambient = useAmbientSound(soundEnabled);
  const isDark = theme === 'dark';

  useEffect(() => {
    if (initialTab) setTab(initialTab);
  }, [initialTab]);

  const handleTabChange = (newTab) => {
    setTab(newTab);
    onTabChange?.();
  };

  const [durationMinutes, setDurationMinutes] = useState(() => readTimerMinutes());
  const [timerUnlimited, setTimerUnlimited] = useState(readTimerUnlimited);
  const [customTimer, setCustomTimer] = useState(() => String(readTimerMinutes()));
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [activeNoise, setActiveNoise] = useState(null);
  const [isSoundPlaying, setIsSoundPlaying] = useState(false);

  const persistTimer = useCallback((min, unlimited) => {
    try {
      localStorage.setItem(STORAGE_KEYS.HEALING_TIMER_MIN, String(min));
      localStorage.setItem(STORAGE_KEYS.HEALING_TIMER_UNLIMITED, unlimited ? '1' : '0');
    } catch {
      /* ignore */
    }
  }, []);

  const applyDurationMinutes = useCallback(
    (min) => {
      const n = typeof min === 'string' ? parseInt(min.trim(), 10) : Number(min);
      const safe = Math.max(1, Math.min(180, Number.isFinite(n) ? Math.floor(n) : 1));
      setDurationMinutes(safe);
      setCustomTimer(String(safe));
      persistTimer(safe, timerUnlimited);
      if (isSoundPlaying && activeNoise && !timerUnlimited) {
        setSecondsLeft(safe * 60);
      }
    },
    [persistTimer, timerUnlimited, isSoundPlaying, activeNoise]
  );

  const setUnlimited = useCallback(
    (v) => {
      setTimerUnlimited(v);
      persistTimer(durationMinutes, v);
      if (v) setSecondsLeft(0);
    },
    [durationMinutes, persistTimer]
  );

  useEffect(() => {
    if (!isSoundPlaying || timerUnlimited || secondsLeft <= 0) return undefined;
    const id = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          ambient.stop();
          setIsSoundPlaying(false);
          setActiveNoise(null);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [isSoundPlaying, timerUnlimited, secondsLeft, ambient]);

  useEffect(() => {
    return () => {
      ambient.stop();
    };
  }, [ambient]);

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const ss = String(secondsLeft % 60).padStart(2, '0');

  const startOrResumeSound = (name) => {
    if (activeNoise === name && !isSoundPlaying) {
      ambient.play(name);
      setIsSoundPlaying(true);
      return;
    }
    setActiveNoise(name);
    ambient.play(name);
    setIsSoundPlaying(true);
    if (!timerUnlimited) {
      setSecondsLeft(durationMinutes * 60);
    } else {
      setSecondsLeft(0);
    }
  };

  const pauseSound = () => {
    ambient.stop();
    setIsSoundPlaying(false);
  };

  const toggleNoiseTile = (name) => {
    if (activeNoise === name && isSoundPlaying) {
      pauseSound();
      return;
    }
    if (activeNoise === name && !isSoundPlaying) {
      startOrResumeSound(name);
      return;
    }
    if (activeNoise && activeNoise !== name) {
      ambient.stop();
    }
    startOrResumeSound(name);
  };

  const [isMatching, setIsMatching] = useState(false);
  const [matched, setMatched] = useState(null);
  const [swapLoading, setSwapLoading] = useState(false);
  const [comfortSent, setComfortSent] = useState(false);
  const [sentHint, setSentHint] = useState('');
  const [matchedHistory, setMatchedHistory] = useState([]);

  const SAMPLE_COMPLAINTS = [
    { id: 'sample-1', content: '今天感觉有点力不从心，希望明天会好起来。', moodTag: '失落' },
    { id: 'sample-2', content: '最近小事堆在一起，有点喘不过气，谢谢你愿意听。', moodTag: '焦虑' },
    { id: 'sample-3', content: '努力了很久的事情没有得到想要的结果，有点沮丧。', moodTag: '难过' },
    { id: 'sample-4', content: '明明很困却睡不着，脑子里乱七八糟的事情太多了。', moodTag: 'emo' },
    { id: 'sample-5', content: '感觉自己什么都做不好，有点怀疑自己。', moodTag: '失落' },
    { id: 'sample-6', content: '和朋友吵架了，明明不是我的错但还是很难过。', moodTag: '委屈' },
    { id: 'sample-7', content: '工作压力好大，每天都觉得好累好累。', moodTag: '烦躁' },
    { id: 'sample-8', content: '一个人在外地，有时候真的很想家。', moodTag: 'emo' },
    { id: 'sample-9', content: '付出了很多却不被理解，这种感觉真的很糟糕。', moodTag: '委屈' },
    { id: 'sample-10', content: '看着别人都在进步，只有自己好像停在原地。', moodTag: '焦虑' },
    { id: 'sample-11', content: '想找人说话却不知道该找谁，感觉自己很孤独。', moodTag: 'emo' },
    { id: 'sample-12', content: '考试又没通过，真的不知道该怎么办了。', moodTag: '难过' },
  ];

  const runMatch = useCallback(async () => {
    setIsMatching(true);
    try {
      const m = await onMatchComplaint?.();
      let complaint;
      
      if (m) {
        complaint = m;
        setMatchedHistory(prev => [...prev, complaint.id]);
      } else {
        const available = SAMPLE_COMPLAINTS.filter(c => !matchedHistory.includes(c.id));
        if (available.length === 0) {
          complaint = SAMPLE_COMPLAINTS[Math.floor(Math.random() * SAMPLE_COMPLAINTS.length)];
          setMatchedHistory([complaint.id]);
        } else {
          complaint = available[Math.floor(Math.random() * available.length)];
          setMatchedHistory(prev => [...prev, complaint.id]);
        }
      }
      
      setMatched(complaint);
      setComfortSent(false);
      setSentHint('');
    } finally {
      setIsMatching(false);
    }
  }, [onMatchComplaint, matchedHistory]);

  const swapAnother = useCallback(async () => {
    setSwapLoading(true);
    try {
      const m = await onMatchComplaint?.();
      let complaint;
      
      if (m) {
        complaint = m;
        setMatchedHistory(prev => [...prev, complaint.id]);
      } else {
        const available = SAMPLE_COMPLAINTS.filter(c => !matchedHistory.includes(c.id));
        if (available.length === 0) {
          complaint = SAMPLE_COMPLAINTS[Math.floor(Math.random() * SAMPLE_COMPLAINTS.length)];
          setMatchedHistory([complaint.id]);
        } else {
          complaint = available[Math.floor(Math.random() * available.length)];
          setMatchedHistory(prev => [...prev, complaint.id]);
        }
      }
      
      setMatched(complaint);
      setComfortSent(false);
      setSentHint('');
    } finally {
      setSwapLoading(false);
    }
  }, [onMatchComplaint, matchedHistory]);

  const renderComfort = () => {
    if (!matched) {
      return (
        <div className="flex flex-col items-center py-10">
          <div 
            className="w-20 h-20 rounded-full flex items-center justify-center mb-6 glow-breathe"
            style={{
              background: isDark 
                ? 'linear-gradient(135deg, rgba(232, 213, 247, 0.3), rgba(184, 224, 248, 0.25))' 
                : 'linear-gradient(135deg, rgba(232, 213, 247, 0.5), rgba(255, 211, 182, 0.45))',
              boxShadow: isDark 
                ? '0 0 30px rgba(232, 213, 247, 0.3)' 
                : '0 0 25px rgba(232, 213, 247, 0.35)'
            }}
          >
            <Heart 
              size={32} 
              fill="currentColor" 
              style={{ color: isDark ? '#ffd3b6' : '#ff8f7a' }} 
            />
          </div>
          <h3 
            className="text-lg font-semibold" 
            style={{ color: isDark ? '#f0e8f7' : '#5a4d61' }}
          >
            同频安慰
          </h3>
          <p 
            className="text-sm text-center mt-2 px-10" 
            style={{ color: isDark ? '#9a8da8' : '#7a6e82' }}
          >
            在这里，你可以看到其他用户的匿名心声，并送出一份温暖。
          </p>
          <button
            type="button"
            onClick={runMatch}
            disabled={isMatching}
            className="mt-10 w-full py-4 rounded-3xl text-white font-medium shadow-lg clay-press transition-all flex items-center justify-center gap-2 fuzzy-button"
            style={{
              background: 'linear-gradient(135deg, #ffd3b6 0%, #e8d5f7 100%)',
              border: '1.5px solid rgba(255, 255, 255, 0.8)',
              boxShadow: isDark 
                ? '0 12px 30px rgba(0, 0, 0, 0.35)' 
                : '0 14px 35px rgba(167, 145, 185, 0.22)'
            }}
          >
            {isMatching ? (
              <>
                <Loader2 className="animate-spin" size={20} />
                正在寻找同频心事...
              </>
            ) : (
              <>
                <Heart size={20} fill="currentColor" className="glow-breathe" />
                寻找需要安慰的人
              </>
            )}
          </button>
        </div>
      );
    }

    if (comfortSent) {
      return (
        <div 
          className="p-6 rounded-[32px] shadow-xl page-soft-fade space-y-4 macaron-card"
          style={{
            background: isDark 
              ? 'linear-gradient(180deg, rgba(255,255,255,0.14), rgba(255,255,255,0.08))' 
              : 'linear-gradient(180deg, rgba(255,255,255,0.92), rgba(255,255,255,0.78))',
            border: isDark 
              ? '1.5px solid rgba(232, 213, 247, 0.3)' 
              : '1.5px solid rgba(232, 213, 247, 0.6)'
          }}
        >
          <p 
            className="text-sm font-medium text-center" 
            style={{ color: isDark ? '#f0e8f7' : '#5a4d61' }}
          >
            {sentHint}
          </p>
          <p 
            className="text-xs text-center" 
            style={{ color: isDark ? '#9a8da8' : '#7a6e82' }}
          >
            你的善意已通过匿名通道送达，谢谢你愿意温柔以待。
          </p>
          <button
            type="button"
            onClick={swapAnother}
            disabled={swapLoading}
            className="w-full py-3 rounded-2xl text-white text-sm font-medium flex items-center justify-center gap-2 clay-press fuzzy-button"
            style={{
              background: 'linear-gradient(135deg, #87e8de 0%, #b8e0f8 100%)',
              border: '1.5px solid rgba(255, 255, 255, 0.8)'
            }}
          >
            {swapLoading ? <Loader2 className="animate-spin" size={18} /> : null}
            换一个看看
          </button>
          <button
            type="button"
            onClick={() => {
              setMatched(null);
              setComfortSent(false);
              setSentHint('');
            }}
            className="w-full py-2 text-[11px] hover:underline"
            style={{ color: isDark ? '#7a6e82' : '#9a8da8' }}
          >
            返回
          </button>
        </div>
      );
    }

    return (
      <div 
        className="p-6 rounded-[32px] shadow-xl page-soft-fade relative macaron-card"
        style={{
          background: isDark 
            ? 'linear-gradient(180deg, rgba(255,255,255,0.14), rgba(255,255,255,0.08))' 
            : 'linear-gradient(180deg, rgba(255,255,255,0.92), rgba(255,255,255,0.78))',
          border: isDark 
            ? '1.5px solid rgba(232, 213, 247, 0.3)' 
            : '1.5px solid rgba(232, 213, 247, 0.6)'
        }}
      >
        {swapLoading && (
          <div 
            className="absolute inset-0 z-10 rounded-[32px] flex items-center justify-center"
            style={{ background: isDark ? 'rgba(0,0,0,0.6)' : 'rgba(255,255,255,0.75)' }}
          >
            <Loader2 
              className="animate-spin" 
              size={28} 
              style={{ color: '#e8d5f7' }} 
            />
          </div>
        )}
        <p 
          className="text-xs font-medium mb-3 flex items-center gap-1" 
          style={{ color: isDark ? '#e8d5f7' : '#e888a0' }}
        >
          <Sparkles size={14} /> 发现一条来自远方的碎碎念
        </p>
        <div 
          className="p-4 rounded-2xl mb-4 italic text-sm leading-relaxed"
          style={{
            background: isDark 
              ? 'rgba(232, 213, 247, 0.15)' 
              : 'rgba(232, 213, 247, 0.35)',
            color: isDark ? '#e8d5f7' : '#5a4d61'
          }}
        >
          “ {matched.content} ”
        </div>
        <div className="grid grid-cols-2 gap-2">
          {COMFORT_MESSAGES.map((msg) => (
            <button
              type="button"
              key={msg.id}
              onClick={async () => {
                await onComfortSend?.(msg.text);
                setSentHint(`对方收到了您的安慰：${msg.emoji} ${msg.text}`);
                setComfortSent(true);
              }}
              className="py-3 rounded-xl text-xs font-medium active:scale-95 transition-all clay-press"
              style={{
                background: isDark 
                  ? 'rgba(255,255,255,0.10)' 
                  : 'rgba(255,255,255,0.85)',
                border: isDark 
                  ? '1.5px solid rgba(232, 213, 247, 0.35)' 
                  : '1.5px solid rgba(232, 213, 247, 0.6)',
                color: isDark ? '#e8d5f7' : '#5a4d61'
              }}
            >
              {msg.emoji} {msg.text}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={swapAnother}
          disabled={swapLoading}
          className="w-full mt-4 py-2 text-[11px] font-medium"
          style={{ color: isDark ? '#b8e0f8' : '#7a6e82' }}
        >
          {swapLoading ? '正在换一条…' : '换一个看看'}
        </button>
      </div>
    );
  };

  return (
    <div 
      className="min-h-screen pb-28 px-5 pt-10 page-soft-fade" 
      style={{ background: 'transparent' }}
    >
      <div className="max-w-xl mx-auto">
        <h1 
          className="text-2xl font-bold" 
          style={{ color: isDark ? '#f0e8f7' : '#5a4d61' }}
        >
          疗愈馆
        </h1>
        <p 
          className="mt-1 text-sm" 
          style={{ color: isDark ? '#9a8da8' : '#7a6e82' }}
        >
          解压小站 + 同频安慰
        </p>

        {/* 选项卡 */}
        <div 
          className="mt-5 grid grid-cols-2 gap-2 p-1.5 rounded-2xl"
          style={{
            background: isDark 
              ? 'rgba(255,255,255,0.08)' 
              : 'rgba(255,255,255,0.75)',
            border: isDark 
              ? '1px solid rgba(255,255,255,0.15)' 
              : '1.5px solid rgba(255,255,255,0.9)'
          }}
        >
          <button
            type="button"
            onClick={() => handleTabChange('relief')}
            className="min-h-[44px] rounded-xl text-sm font-medium clay-press transition-all"
            style={{
              background: tab === 'relief' 
                ? 'linear-gradient(135deg, #87e8de, #b8e0f8)' 
                : 'transparent',
              color: tab === 'relief' ? '#fff' : (isDark ? '#e8d5f7' : '#5a4d61'),
              boxShadow: tab === 'relief' ? (isDark ? '0 8px 20px rgba(0,0,0,0.25)' : '0 10px 25px rgba(167,145,185,0.18)') : 'none'
            }}
          >
            解压小站
          </button>
          <button
            type="button"
            onClick={() => handleTabChange('comfort')}
            className="min-h-[44px] rounded-xl text-sm font-medium clay-press transition-all"
            style={{
              background: tab === 'comfort' 
                ? 'linear-gradient(135deg, #ffd3b6, #e8d5f7)' 
                : 'transparent',
              color: tab === 'comfort' ? '#fff' : (isDark ? '#e8d5f7' : '#5a4d61'),
              boxShadow: tab === 'comfort' ? (isDark ? '0 8px 20px rgba(0,0,0,0.25)' : '0 10px 25px rgba(167,145,185,0.18)') : 'none'
            }}
          >
            同频安慰
          </button>
        </div>

        <div className="mt-6">
          {tab === 'relief' ? (
            <div className="space-y-6">
              {/* 白噪音区域 */}
              <section 
                className="p-5 rounded-3xl macaron-card"
                style={{
                  background: isDark 
                    ? 'linear-gradient(180deg, rgba(255,255,255,0.12), rgba(255,255,255,0.07))' 
                    : 'linear-gradient(180deg, rgba(255,255,255,0.90), rgba(255,255,255,0.75))'
                }}
              >
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div>
                    <h2 
                      className="font-semibold" 
                      style={{ color: isDark ? '#f0e8f7' : '#5a4d61' }}
                    >
                      白噪音与治愈音乐
                    </h2>
                    <p 
                      className="text-[11px] mt-1" 
                      style={{ color: isDark ? '#9a8da8' : '#7a6e82' }}
                    >
                      选时长后播放；同一按钮再点可暂停
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={onToggleSound}
                    className="shrink-0 px-3 py-1.5 rounded-xl text-[10px] font-medium clay-press"
                    style={{
                      background: isDark 
                        ? 'rgba(135, 232, 222, 0.25)' 
                        : 'rgba(135, 232, 222, 0.35)',
                      border: isDark 
                        ? '1px solid rgba(135, 232, 222, 0.4)' 
                        : '1.5px solid rgba(135, 232, 222, 0.6)',
                      color: isDark ? '#87e8de' : '#5a4d61'
                    }}
                  >
                    {soundEnabled ? '声音开启' : '声音静音'}
                  </button>
                </div>

                <div className="mt-4 space-y-3">
                  <p 
                    className="text-[11px] font-medium" 
                    style={{ color: isDark ? '#e8d5f7' : '#5a4d61' }}
                  >
                    播放时长
                  </p>
                  <label className="flex items-center gap-2 text-xs cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={timerUnlimited}
                      onChange={(e) => setUnlimited(e.target.checked)}
                      className="rounded"
                      style={{ accentColor: '#87e8de' }}
                    />
                    <span style={{ color: isDark ? '#9a8da8' : '#7a6e82' }}>
                      不限时（不自动停止）
                    </span>
                  </label>
                  {!timerUnlimited && (
                    <>
                      <div className="flex flex-wrap gap-2">
                        {DURATION_PRESETS.map((m) => (
                          <button
                            key={m}
                            type="button"
                            onClick={() => applyDurationMinutes(m)}
                            className="px-3 py-1.5 rounded-full text-[11px] font-medium clay-press"
                            style={{
                              background: durationMinutes === m 
                                ? 'linear-gradient(135deg, #87e8de, #b8e0f8)' 
                                : (isDark ? 'rgba(255,255,255,0.10)' : 'rgba(255,255,255,0.85)'),
                              color: durationMinutes === m 
                                ? '#fff' 
                                : (isDark ? '#e8d5f7' : '#5a4d61'),
                              border: durationMinutes === m 
                                ? '1.5px solid rgba(255,255,255,0.8)' 
                                : (isDark ? '1.5px solid rgba(255,255,255,0.15)' : '1.5px solid rgba(255,255,255,0.9)')
                            }}
                          >
                            {m} 分钟
                          </button>
                        ))}
                      </div>
                      <div className="flex items-center gap-2">
                        <span style={{ color: isDark ? '#9a8da8' : '#7a6e82' }} className="text-[11px]">
                          自定义（1–180）
                        </span>
                        <input
                          type="number"
                          inputMode="numeric"
                          min={1}
                          max={180}
                          placeholder="分钟"
                          value={customTimer}
                          onChange={(e) => setCustomTimer(e.target.value)}
                          className="w-24 min-w-0 px-2 py-1.5 rounded-xl text-xs"
                          style={{
                            background: isDark ? 'rgba(0,0,0,0.15)' : 'rgba(255,255,255,0.9)',
                            border: isDark ? '1.5px solid rgba(255,255,255,0.2)' : '1.5px solid rgba(135,232,222,0.4)',
                            color: isDark ? '#e8d5f7' : '#5a4d61'
                          }}
                        />
                        <button
                          type="button"
                          onClick={() => {
                            const raw = String(customTimer ?? '').trim();
                            const n = raw === '' ? durationMinutes : parseInt(raw, 10);
                            applyDurationMinutes(n);
                          }}
                          className="text-[11px] px-3 py-1.5 rounded-xl text-white font-medium shrink-0 clay-press"
                          style={{
                            background: 'linear-gradient(135deg, #87e8de, #b8e0f8)',
                            border: '1.5px solid rgba(255,255,255,0.8)'
                          }}
                        >
                          应用
                        </button>
                      </div>
                    </>
                  )}
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2">
                  {['雨声', '森林', '轻音乐'].map((name) => {
                    const active = activeNoise === name;
                    const playing = active && isSoundPlaying;
                    return (
                      <button
                        key={name}
                        type="button"
                        onClick={() => toggleNoiseTile(name)}
                        className="flex-1 min-w-[88px] min-h-[64px] rounded-2xl text-xs transition-all flex flex-col items-center justify-center gap-1 clay-press"
                        style={{
                          background: playing 
                            ? 'linear-gradient(135deg, #87e8de, #b8e0f8)' 
                            : active 
                              ? (isDark ? 'rgba(135,232,222,0.25)' : 'rgba(135,232,222,0.35)') 
                              : (isDark ? 'rgba(255,255,255,0.10)' : 'rgba(255,255,255,0.85)'),
                          color: playing 
                            ? '#fff' 
                            : active 
                              ? (isDark ? '#87e8de' : '#5a4d61') 
                              : (isDark ? '#e8d5f7' : '#5a4d61'),
                          border: playing 
                            ? '1.5px solid rgba(255,255,255,0.8)' 
                            : (isDark ? '1.5px solid rgba(255,255,255,0.2)' : '1.5px solid rgba(255,255,255,0.9)'),
                          boxShadow: playing 
                            ? (isDark ? '0 8px 25px rgba(0,0,0,0.35)' : '0 10px 30px rgba(167,145,185,0.22)') 
                            : (isDark ? '0 4px 12px rgba(0,0,0,0.2)' : '0 5px 15px rgba(167,145,185,0.12)')
                        }}
                      >
                        <Music4 size={14} />
                        {name}
                        {playing ? <Pause size={12} /> : active ? <Play size={12} /> : null}
                      </button>
                    );
                  })}
                </div>

                {isSoundPlaying && (
                  <button
                    type="button"
                    onClick={pauseSound}
                    className="mt-3 w-full py-2 rounded-xl text-sm font-medium flex items-center justify-center gap-2 clay-press"
                    style={{
                      border: isDark 
                        ? '1.5px solid rgba(135, 232, 222, 0.35)' 
                        : '1.5px solid rgba(135, 232, 222, 0.6)',
                      color: isDark ? '#87e8de' : '#5a4d61'
                    }}
                  >
                    <Pause size={16} />
                    暂停播放
                  </button>
                )}

                <div className="mt-4 flex items-center justify-between text-[11px]">
                  <span style={{ color: isDark ? '#9a8da8' : '#7a6e82' }}>
                    {timerUnlimited ? '计时' : '剩余时间'}
                  </span>
                  <span style={{ color: isDark ? '#e8d5f7' : '#5a4d61' }} className="font-mono font-bold">
                    {timerUnlimited
                      ? isSoundPlaying
                        ? '播放中（不限时）'
                        : '未播放'
                      : secondsLeft > 0 && isSoundPlaying
                        ? `${mm}:${ss}`
                        : isSoundPlaying
                          ? '—'
                          : '已停止'}
                  </span>
                </div>
              </section>

              {/* 烦恼粉碎机 */}
              <div className="flex justify-between items-center px-1">
                <div className="flex items-center gap-2">
                  <Flame size={18} style={{ color: isDark ? '#ffd3b6' : '#ff8f7a' }} />
                  <span 
                    className="text-sm font-medium" 
                    style={{ color: isDark ? '#f0e8f7' : '#5a4d61' }}
                  >
                    烦恼粉碎机
                  </span>
                </div>
                <span 
                  className="text-[10px]" 
                  style={{ color: isDark ? '#9a8da8' : '#7a6e82' }}
                >
                  共 {complaints.length} 条烦恼
                </span>
              </div>

              <div 
                className="rounded-3xl p-5 min-h-[140px] flex flex-col justify-center macaron-card"
                style={{
                  background: isDark 
                    ? 'linear-gradient(180deg, rgba(255,255,255,0.12), rgba(255,255,255,0.07))' 
                    : 'linear-gradient(180deg, rgba(255,255,255,0.90), rgba(255,255,255,0.75))'
                }}
              >
                {complaints.length > 0 ? (
                  <div className="space-y-3 max-h-[180px] overflow-y-auto pr-1 custom-scrollbar">
                    {complaints.map((c) => (
                      <div
                        key={c.id}
                        className="p-3 rounded-2xl text-xs leading-relaxed"
                        style={{
                          background: isDark 
                            ? 'rgba(0,0,0,0.12)' 
                            : 'rgba(255,211,182,0.25)',
                          color: isDark ? '#e8d5f7' : '#5a4d61',
                          border: isDark 
                            ? '1.5px solid rgba(255,255,255,0.15)' 
                            : '1.5px solid rgba(255,255,255,0.9)'
                        }}
                      >
                        {c.content}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-4">
                    <p 
                      className="text-sm" 
                      style={{ color: isDark ? '#9a8da8' : '#7a6e82' }}
                    >
                      目前没有烦恼，心情棒棒哒！
                    </p>
                  </div>
                )}
              </div>

              <div className="flex flex-col items-center">
                <button
                  type="button"
                  onClick={() => {
                    if (complaints.length === 0) {
                      alert('当前没有烦恼可以清除哦～');
                      return;
                    }
                    onBurn?.();
                  }}
                  className="w-24 h-24 rounded-full shadow-lg flex items-center justify-center text-white transition-all fuzzy-button"
                  style={{
                    background: 'linear-gradient(135deg, #ffd3b6, #ff8f7a)',
                    boxShadow: complaints.length > 0 
                      ? (isDark 
                          ? '0 12px 35px rgba(0,0,0,0.4), 0 0 30px rgba(255,211,182,0.35)' 
                          : '0 14px 40px rgba(167,145,185,0.25), 0 0 25px rgba(255,211,182,0.4)') 
                      : '0 4px 12px rgba(0,0,0,0.1)',
                    opacity: complaints.length > 0 ? 1 : 0.5,
                    cursor: complaints.length > 0 ? 'pointer' : 'not-allowed'
                  }}
                >
                  <Flame 
                    size={36} 
                    className={complaints.length > 0 ? 'glow-breathe' : ''} 
                  />
                </button>
                <p 
                  className="mt-4 text-sm font-medium" 
                  style={{ color: isDark ? '#f0e8f7' : '#5a4d61' }}
                >
                  一键烧掉所有烦恼
                </p>
                <p 
                  className="text-[11px] mt-1 text-center" 
                  style={{ color: isDark ? '#7a6e82' : '#9a8da8' }}
                >
                  点击火球清空吐槽列表，并获得 15 点治愈值
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-6">{renderComfort()}</div>
          )}
        </div>
      </div>
    </div>
  );
}
