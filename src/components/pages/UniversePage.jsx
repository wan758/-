import React, { useState, useEffect, useMemo } from 'react';
import { Send, Heart, Sparkles, Moon, Star, Droplet, Zap, Cloud } from 'lucide-react';

// 情绪类型配置
const EMOTION_TYPES = {
  anxious: {
    name: '焦虑',
    icon: Droplet,
    color: '#87e8de',
    emoji: '💫',
    form: 'star',
    description: '漂浮的小星星',
  },
  lonely: {
    name: '孤独',
    icon: Moon,
    color: '#e8d5f7',
    emoji: '🌙',
    form: 'planet',
    description: '孤独的月亮星球',
  },
  sad: {
    name: '悲伤',
    icon: Cloud,
    color: '#b8e0f8',
    emoji: '💧',
    form: 'bottle',
    description: '雨滴漂流瓶',
  },
  happy: {
    name: '开心',
    icon: Star,
    color: '#ffd3b6',
    emoji: '✨',
    form: 'star',
    description: '闪耀的小星星',
  },
  healing: {
    name: '治愈',
    icon: Heart,
    color: '#ffaaa5',
    emoji: '💖',
    form: 'planet',
    description: '温暖的小星球',
  },
};

// 示例漂流情绪数据
const generateDriftMessages = () => {
  const messages = [
    { id: 1, emotion: 'anxious', text: '今晚又失眠了，希望明天能好起来', time: '2分钟前', form: 'star', x: 15, y: 20 },
    { id: 2, emotion: 'lonely', text: '有时候觉得自己像一颗孤独的星球', time: '5分钟前', form: 'planet', x: 75, y: 30 },
    { id: 3, emotion: 'sad', text: '雨天的夜晚，想找个人说说话', time: '8分钟前', form: 'bottle', x: 45, y: 65 },
    { id: 4, emotion: 'happy', text: '今天遇到了很温柔的人，心情很好', time: '12分钟前', form: 'star', x: 85, y: 70 },
    { id: 5, emotion: 'healing', text: '虽然很难，但我在努力变好', time: '15分钟前', form: 'planet', x: 25, y: 80 },
    { id: 6, emotion: 'anxious', text: '考试要到了，好紧张啊', time: '20分钟前', form: 'star', x: 60, y: 15 },
    { id: 7, emotion: 'lonely', text: '一个人吃饭，一个人回家', time: '25分钟前', form: 'planet', x: 35, y: 45 },
    { id: 8, emotion: 'sad', text: '想念远方的朋友', time: '30分钟前', form: 'bottle', x: 90, y: 50 },
    { id: 9, emotion: 'happy', text: '收到了好久没联系的朋友的消息', time: '35分钟前', form: 'star', x: 10, y: 55 },
    { id: 10, emotion: 'healing', text: '今天学会了和自己和解', time: '40分钟前', form: 'planet', x: 70, y: 85 },
    { id: 11, emotion: 'anxious', text: '工作压力好大，感觉喘不过气', time: '45分钟前', form: 'bottle', x: 50, y: 25 },
    { id: 12, emotion: 'lonely', text: '热闹是他们的，我什么都没有', time: '50分钟前', form: 'planet', x: 20, y: 35 },
  ];
  return messages;
};

// 星球组件
const Planet = ({ data, onClick, isSelected }) => {
  const emotion = EMOTION_TYPES[data.emotion];
  
  return (
    <div
      className="absolute cursor-pointer transition-all duration-500"
      style={{
        left: `${data.x}%`,
        top: `${data.y}%`,
        transform: `translate(-50%, -50%) scale(${isSelected ? 1.3 : 1})`,
        zIndex: isSelected ? 30 : 10,
        animation: `planetFloat ${3 + Math.random() * 2}s ease-in-out infinite`,
        animationDelay: `${Math.random() * 2}s`,
      }}
      onClick={() => onClick(data)}
    >
      {/* 星球光晕 */}
      <div
        className="absolute inset-0 rounded-full animate-pulse"
        style={{
          background: `radial-gradient(circle, ${emotion.color}40 0%, transparent 70%)`,
          filter: 'blur(8px)',
          transform: 'scale(2)',
        }}
      />
      
      {/* 星球本体 */}
      <div
        className="relative w-16 h-16 rounded-full backdrop-blur-sm border-2 flex items-center justify-center"
        style={{
          background: `linear-gradient(135deg, ${emotion.color}80 0%, ${emotion.color}40 100%)`,
          borderColor: `${emotion.color}60`,
          boxShadow: `0 0 20px ${emotion.color}50, inset 0 0 15px ${emotion.color}30`,
        }}
      >
        <span className="text-3xl">{emotion.emoji}</span>
        
        {/* 轨道环 */}
        <div
          className="absolute inset-0 rounded-full border border-white/20 animate-spin"
          style={{
            animation: 'orbit 10s linear infinite',
            transform: 'rotateX(70deg)',
          }}
        />
      </div>
    </div>
  );
};

// 星星组件
const StarDrift = ({ data, onClick, isSelected }) => {
  const emotion = EMOTION_TYPES[data.emotion];
  
  return (
    <div
      className="absolute cursor-pointer transition-all duration-300"
      style={{
        left: `${data.x}%`,
        top: `${data.y}%`,
        transform: `translate(-50%, -50%) scale(${isSelected ? 1.5 : 1})`,
        zIndex: isSelected ? 30 : 10,
        animation: `starTwinkle ${1 + Math.random() * 2}s ease-in-out infinite`,
        animationDelay: `${Math.random() * 1.5}s`,
      }}
      onClick={() => onClick(data)}
    >
      {/* 星星光芒 */}
      <div
        className="absolute"
        style={{
          filter: 'blur(3px)',
          opacity: 0.8,
        }}
      >
        <Sparkles size={24} style={{ color: emotion.color }} />
      </div>
      
      {/* 星星核心 */}
      <div
        className="relative flex items-center justify-center"
        style={{
          filter: `drop-shadow(0 0 8px ${emotion.color})`,
        }}
      >
        <Star size={20} fill={emotion.color} style={{ color: emotion.color }} />
      </div>
    </div>
  );
};

// 漂流瓶组件
const DriftBottle = ({ data, onClick, isSelected }) => {
  const emotion = EMOTION_TYPES[data.emotion];
  
  return (
    <div
      className="absolute cursor-pointer transition-all duration-300"
      style={{
        left: `${data.x}%`,
        top: `${data.y}%`,
        transform: `translate(-50%, -50%) scale(${isSelected ? 1.3 : 1}) rotate(${isSelected ? '0deg' : `${-15 + Math.random() * 30}deg`})`,
        zIndex: isSelected ? 30 : 10,
        animation: `bottleFloat ${4 + Math.random() * 3}s ease-in-out infinite`,
        animationDelay: `${Math.random() * 2}s`,
      }}
      onClick={() => onClick(data)}
    >
      {/* 漂流瓶 */}
      <div
        className="relative w-12 h-16"
        style={{
          filter: `drop-shadow(0 0 10px ${emotion.color}60)`,
        }}
      >
        <div
          className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-8 h-12 rounded-b-full rounded-t-lg backdrop-blur-sm border-2"
          style={{
            background: `linear-gradient(180deg, ${emotion.color}60 0%, ${emotion.color}30 100%)`,
            borderColor: `${emotion.color}80`,
          }}
        >
          {/* 瓶塞 */}
          <div
            className="absolute -top-3 left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-t-lg"
            style={{
              background: `${emotion.color}`,
            }}
          />
        </div>
        
        {/* 气泡 */}
        <div
          className="absolute w-1 h-1 bg-white/60 rounded-full animate-bubble"
          style={{
            top: '30%',
            left: '30%',
            animationDelay: `${Math.random() * 2}s`,
          }}
        />
      </div>
    </div>
  );
};

// 背景星星粒子
const StarParticle = ({ index }) => {
  const size = 1 + Math.random() * 2;
  const delay = Math.random() * 5;
  
  return (
    <div
      className="absolute rounded-full bg-white animate-twinkle-subtle"
      style={{
        width: `${size}px`,
        height: `${size}px`,
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        opacity: 0.3 + Math.random() * 0.7,
        animationDelay: `${delay}s`,
        animationDuration: `${2 + Math.random() * 3}s`,
      }}
    />
  );
};

export default function UniversePage({
  theme = 'dark',
  onPostEmotion,
}) {
  const [driftMessages, setDriftMessages] = useState([]);
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [showPostModal, setShowPostModal] = useState(false);
  const [newPost, setNewPost] = useState('');
  const [selectedEmotion, setSelectedEmotion] = useState('anxious');
  const [onlineCount] = useState(Math.floor(1200 + Math.random() * 200));

  // 初始化漂流消息
  useEffect(() => {
    setDriftMessages(generateDriftMessages());
  }, []);

  // 随机生成新的漂流消息
  useEffect(() => {
    const interval = setInterval(() => {
      const emotions = Object.keys(EMOTION_TYPES);
      const randomEmotion = emotions[Math.floor(Math.random() * emotions.length)];
      
      const newMessage = {
        id: Date.now(),
        emotion: randomEmotion,
        text: EMOTION_TYPES[randomEmotion].description,
        time: '刚刚',
        form: EMOTION_TYPES[randomEmotion].form,
        x: Math.random() * 80 + 10,
        y: Math.random() * 60 + 20,
      };
      
      setDriftMessages(prev => {
        const filtered = prev.slice(-15);
        return [...filtered, newMessage];
      });
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  const handleMessageClick = (message) => {
    setSelectedMessage(selectedMessage?.id === message.id ? null : message);
  };

  const handlePost = () => {
    if (!newPost.trim()) return;
    
    const message = {
      id: Date.now(),
      emotion: selectedEmotion,
      text: newPost,
      time: '刚刚',
      form: EMOTION_TYPES[selectedEmotion].form,
      x: Math.random() * 80 + 10,
      y: Math.random() * 60 + 20,
    };
    
    setDriftMessages(prev => [...prev, message]);
    setNewPost('');
    setShowPostModal(false);
  };

  const currentEmotion = selectedMessage ? EMOTION_TYPES[selectedMessage.emotion] : null;

  return (
    <div className="relative min-h-screen overflow-hidden" style={{
      background: 'linear-gradient(180deg, #0a0a1a 0%, #1a1035 30%, #0f0a20 70%, #050510 100%)',
    }}>
      {/* 星空背景粒子 */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(100)].map((_, i) => (
          <StarParticle key={i} index={i} />
        ))}
      </div>

      {/* 银河效果 */}
      <div
        className="absolute inset-0 pointer-events-none opacity-30"
        style={{
          background: `
            radial-gradient(ellipse at 20% 50%, rgba(135, 206, 235, 0.15) 0%, transparent 50%),
            radial-gradient(ellipse at 80% 30%, rgba(232, 213, 247, 0.1) 0%, transparent 40%),
            radial-gradient(ellipse at 50% 80%, rgba(255, 170, 165, 0.08) 0%, transparent 45%)
          `,
          filter: 'blur(60px)',
        }}
      />

      {/* 顶部标题区域 */}
      <div className="absolute top-0 left-0 right-0 z-20 p-4">
        <div className="max-w-xl mx-auto text-center">
          {/* 在线人数统计 */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 mb-4">
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-sm text-white/80">
              今晚有 <span className="text-white font-semibold">{onlineCount}</span> 人和你一样失眠
            </span>
          </div>

          {/* 标题 */}
          <h1 className="text-2xl font-bold text-white mb-2 flex items-center justify-center gap-2">
            <Sparkles className="text-yellow-400" size={24} />
            同频宇宙
            <Sparkles className="text-yellow-400" size={24} />
          </h1>
          <p className="text-sm text-white/60">
            匿名情绪漂流 · 孤独但温柔
          </p>
        </div>
      </div>

      {/* 宇宙主体区域 */}
      <div className="relative w-full h-screen pt-32 pb-32">
        {/* 漂浮的情绪物体 */}
        {driftMessages.map((message) => {
          const isSelected = selectedMessage?.id === message.id;
          
          if (message.form === 'planet') {
            return (
              <Planet
                key={message.id}
                data={message}
                onClick={handleMessageClick}
                isSelected={isSelected}
              />
            );
          } else if (message.form === 'bottle') {
            return (
              <DriftBottle
                key={message.id}
                data={message}
                onClick={handleMessageClick}
                isSelected={isSelected}
              />
            );
          } else {
            return (
              <StarDrift
                key={message.id}
                data={message}
                onClick={handleMessageClick}
                isSelected={isSelected}
              />
            );
          }
        })}

        {/* 选中的情绪详情卡片 */}
        {selectedMessage && currentEmotion && (
          <div className="absolute bottom-32 left-1/2 transform -translate-x-1/2 z-30 animate-scale-in">
            <div
              className="relative p-5 rounded-3xl backdrop-blur-xl border border-white/20 max-w-sm"
              style={{
                background: `linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)`,
                boxShadow: `0 20px 60px rgba(0,0,0,0.5), 0 0 40px ${currentEmotion.color}30`,
              }}
            >
              {/* 发光效果 */}
              <div
                className="absolute -top-10 left-1/2 transform -translate-x-1/2 text-5xl"
                style={{
                  filter: `drop-shadow(0 0 20px ${currentEmotion.color})`,
                }}
              >
                {currentEmotion.emoji}
              </div>

              {/* 内容 */}
              <div className="mt-6 text-center">
                <div className="flex items-center justify-center gap-2 mb-3">
                  <span
                    className="px-3 py-1 rounded-full text-xs"
                    style={{
                      background: `${currentEmotion.color}30`,
                      color: currentEmotion.color,
                    }}
                  >
                    {currentEmotion.name}
                  </span>
                  <span className="text-xs text-white/40">{selectedMessage.time}</span>
                </div>
                
                <p className="text-white/90 text-sm leading-relaxed mb-4">
                  {selectedMessage.text}
                </p>
                
                <div className="flex items-center justify-center gap-2 text-xs text-white/40">
                  <Heart size={12} />
                  <span>找到 1276 个同频的灵魂</span>
                </div>
              </div>

              {/* 关闭按钮 */}
              <button
                onClick={() => setSelectedMessage(null)}
                className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white/60 hover:bg-white/20 transition-colors"
              >
                ✕
              </button>
            </div>
          </div>
        )}
      </div>

      {/* 底部发布按钮 */}
      <div className="absolute bottom-8 left-0 right-0 z-20 px-4">
        <div className="max-w-xl mx-auto">
          <button
            onClick={() => setShowPostModal(true)}
            className="w-full py-4 rounded-2xl backdrop-blur-xl border border-white/20 text-white font-medium flex items-center justify-center gap-3 transition-all hover:bg-white/10 active:scale-[0.98]"
            style={{
              background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)',
              boxShadow: '0 10px 40px rgba(0,0,0,0.3)',
            }}
          >
            <Send size={20} />
            投放我的情绪到宇宙
          </button>
        </div>
      </div>

      {/* 发布情绪弹窗 */}
      {showPostModal && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 backdrop-blur-sm">
          <div
            className="relative w-full max-w-xl p-6 rounded-t-3xl animate-slide-up"
            style={{
              background: 'linear-gradient(180deg, #1a1035 0%, #0f0a20 100%)',
            }}
          >
            {/* 拖动条 */}
            <div className="w-12 h-1 bg-white/20 rounded-full mx-auto mb-6" />

            <h3 className="text-xl font-bold text-white text-center mb-6">
              🌌 投放情绪到宇宙
            </h3>

            {/* 情绪选择 */}
            <div className="mb-4">
              <p className="text-sm text-white/60 mb-3">选择你的情绪</p>
              <div className="grid grid-cols-5 gap-2">
                {Object.entries(EMOTION_TYPES).map(([key, emotion]) => {
                  const Icon = emotion.icon;
                  const isSelected = selectedEmotion === key;
                  
                  return (
                    <button
                      key={key}
                      onClick={() => setSelectedEmotion(key)}
                      className={`p-3 rounded-2xl text-center transition-all ${
                        isSelected ? 'scale-110' : 'opacity-60 hover:opacity-100'
                      }`}
                      style={{
                        background: isSelected ? `${emotion.color}30` : 'rgba(255,255,255,0.05)',
                        border: `2px solid ${isSelected ? emotion.color : 'transparent'}`,
                      }}
                    >
                      <Icon size={24} style={{ color: emotion.color }} className="mx-auto mb-1" />
                      <span className="text-xs text-white">{emotion.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 文字输入 */}
            <div className="mb-6">
              <p className="text-sm text-white/60 mb-3">写下你的心情</p>
              <textarea
                value={newPost}
                onChange={(e) => setNewPost(e.target.value)}
                placeholder="这一刻你在想什么..."
                className="w-full h-32 p-4 rounded-2xl bg-white/5 border border-white/10 text-white placeholder-white/40 resize-none focus:outline-none focus:border-white/30 transition-colors"
                maxLength={200}
              />
              <p className="text-xs text-white/40 text-right mt-2">
                {newPost.length}/200
              </p>
            </div>

            {/* 按钮 */}
            <div className="flex gap-3">
              <button
                onClick={() => setShowPostModal(false)}
                className="flex-1 py-3 rounded-2xl bg-white/5 text-white/80 font-medium hover:bg-white/10 transition-colors"
              >
                取消
              </button>
              <button
                onClick={handlePost}
                disabled={!newPost.trim()}
                className="flex-1 py-3 rounded-2xl font-medium flex items-center justify-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                style={{
                  background: newPost.trim() 
                    ? `linear-gradient(135deg, ${EMOTION_TYPES[selectedEmotion].color} 0%, ${EMOTION_TYPES[selectedEmotion].color}99 100%)`
                    : 'rgba(255,255,255,0.1)',
                  color: newPost.trim() ? '#1a1625' : 'white',
                }}
              >
                <Send size={18} />
                投放到宇宙
              </button>
            </div>

            {/* 提示 */}
            <p className="text-xs text-white/40 text-center mt-4">
              你的情绪将化作星辰，漂流在同频宇宙中，等待共鸣的灵魂
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
