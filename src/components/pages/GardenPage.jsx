import React, { useState, useEffect, useMemo } from 'react';
import { Sparkles } from 'lucide-react';

// 情绪植物配置 - 低饱和柔和配色
const EMOTION_PLANTS = {
  anxious: {
    name: '宁静花',
    color: '#a8e6cf',
    glowColor: 'rgba(168, 230, 207, 0.4)',
    description: '焦虑化作宁静',
  },
  lonely: {
    name: '月光花',
    color: '#e8d5f7',
    glowColor: 'rgba(232, 213, 247, 0.4)',
    description: '孤独化作月光',
  },
  sad: {
    name: '雨滴草',
    color: '#b8e0f8',
    glowColor: 'rgba(184, 224, 248, 0.4)',
    description: '悲伤化作雨滴',
  },
  happy: {
    name: '暖阳花',
    color: '#ffd3b6',
    glowColor: 'rgba(255, 211, 182, 0.4)',
    description: '快乐化作阳光',
  },
  calm: {
    name: '云之花',
    color: '#c1f0e4',
    glowColor: 'rgba(193, 240, 228, 0.4)',
    description: '平静化作云朵',
  },
};

// 生成情绪植物（控制数量在3-5个）
const generateGardenPlants = (moodData = {}) => {
  const baseEmotions = ['anxious', 'lonely', 'sad', 'happy', 'calm'];
  const plants = [];
  
  // 筛选有数据的情绪
  const activeEmotions = baseEmotions.filter(emotion => moodData[emotion] > 0);
  
  // 选择3-5个情绪
  const selectedEmotions = activeEmotions.length > 0 
    ? activeEmotions.slice(0, 5)
    : ['happy', 'calm', 'anxious'];
  
  // 生成植物位置（随机但不重叠）
  const positions = [
    { x: 25, y: 55 },
    { x: 45, y: 60 },
    { x: 65, y: 50 },
    { x: 35, y: 65 },
    { x: 55, y: 70 },
  ];
  
  selectedEmotions.forEach((emotion, index) => {
    plants.push({
      id: `${emotion}-${Date.now()}`,
      emotion,
      ...positions[index],
      scale: 0.8 + Math.random() * 0.4,
      rotation: -8 + Math.random() * 16,
      swayOffset: Math.random() * Math.PI * 2,
      glow: Math.random() > 0.5,
    });
  });
  
  return plants;
};

// 情绪植物组件
const EmotionPlant = ({ data, onClick, isSelected }) => {
  const emotionData = EMOTION_PLANTS[data.emotion];
  
  return (
    <div
      className={`absolute cursor-pointer transition-all duration-700 ease-out`}
      style={{
        left: `${data.x}%`,
        top: `${data.y}%`,
        transform: `translate(-50%, -50%) scale(${isSelected ? 1.2 : data.scale}) rotate(${data.rotation}deg)`,
        zIndex: isSelected ? 20 : 10,
      }}
      onClick={() => onClick(data)}
    >
      {/* 发光光晕 */}
      {data.glow && (
        <div
          className="absolute inset-0 rounded-full animate-plant-glow"
          style={{
            background: `radial-gradient(circle, ${emotionData.glowColor} 0%, transparent 70%)`,
            filter: 'blur(8px)',
            transform: 'scale(2.5)',
          }}
        />
      )}
      
      {/* 植物本体 - 极简风格 */}
      <div
        className="relative animate-plant-sway"
        style={{
          animationDelay: `${data.swayOffset}s`,
        }}
      >
        {/* 茎 */}
        <div
          className="absolute left-1/2 -translate-x-1/2 bottom-0 w-1 h-10"
          style={{
            background: `linear-gradient(180deg, ${emotionData.color} 0%, #a8e6cf 100%)`,
            borderRadius: '2px',
          }}
        />
        
        {/* 花朵/叶子 */}
        <div
          className="relative z-10"
          style={{
            filter: isSelected ? `drop-shadow(0 0 12px ${emotionData.color})` : `drop-shadow(0 0 4px ${emotionData.glowColor})`,
          }}
        >
          {/* 主花瓣 */}
          <div
            className="w-10 h-10 rounded-full"
            style={{
              background: `radial-gradient(circle at 30% 30%, ${emotionData.color} 0%, ${emotionData.color}aa 100%)`,
            }}
          />
          
          {/* 小花瓣 */}
          {[0, 72, 144, 216, 288].map((angle, i) => (
            <div
              key={i}
              className="absolute w-6 h-6 rounded-full"
              style={{
                background: `radial-gradient(circle at 30% 30%, ${emotionData.color}dd 0%, ${emotionData.color}88 100%)`,
                left: '20px',
                top: '20px',
                transform: `rotate(${angle}deg) translateY(-18px)`,
                transformOrigin: '-10px 10px',
                opacity: 0.7,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

// 主树组件
const MainTree = () => {
  return (
    <div className="absolute left-1/2 bottom-8 -translate-x-1/2">
      {/* 树干 */}
      <div
        className="absolute left-1/2 -translate-x-1/2 bottom-0 w-6 h-32 rounded-full"
        style={{
          background: 'linear-gradient(180deg, #c9a066 0%, #8b6f47 100%)',
        }}
      />
      
      {/* 树冠 - 极简风格 */}
      <div
        className="absolute left-1/2 -translate-x-1/2 bottom-28 w-36 h-36 rounded-full animate-tree-breath"
        style={{
          background: `radial-gradient(circle at 40% 30%, #a8e6cf 0%, #87e8deaa 40%, #a8e6cf66 100%)`,
          filter: 'blur(1px)',
        }}
      />
      
      {/* 第二树冠层 */}
      <div
        className="absolute left-1/2 -translate-x-1/2 bottom-36 w-28 h-28 rounded-full animate-tree-breath"
        style={{
          background: `radial-gradient(circle at 40% 30%, #c1f0e4 0%, #a8e6cfaa 40%, #c1f0e466 100%)`,
          filter: 'blur(1px)',
          animationDelay: '0.5s',
        }}
      />
      
      {/* 第三树冠层（最上） */}
      <div
        className="absolute left-1/2 -translate-x-1/2 bottom-44 w-20 h-20 rounded-full animate-tree-breath"
        style={{
          background: `radial-gradient(circle at 40% 30%, #e8f7ef 0%, #c1f0e4aa 40%, #c1f0e466 100%)`,
          filter: 'blur(1px)',
          animationDelay: '1s',
        }}
      />
    </div>
  );
};

// 慢速粒子背景
const SlowParticles = () => {
  const particles = useMemo(() => {
    return Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 8,
      size: 2 + Math.random() * 3,
      opacity: 0.3 + Math.random() * 0.3,
    }));
  }, []);
  
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {particles.map(particle => (
        <div
          key={particle.id}
          className="absolute rounded-full bg-white/40 animate-slow-particle"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            opacity: particle.opacity,
            animationDelay: `${particle.delay}s`,
          }}
        />
      ))}
    </div>
  );
};

// 情绪详情浮窗
const PlantDetail = ({ data, onClose }) => {
  const emotionData = EMOTION_PLANTS[data.emotion];
  
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-sm" onClick={onClose}>
      <div
        className="relative mx-4 p-8 rounded-3xl max-w-xs w-full"
        style={{
          background: 'rgba(255, 255, 255, 0.85)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.6)',
          boxShadow: '0 20px 60px rgba(0, 0, 0, 0.1)',
        }}
        onClick={e => e.stopPropagation()}
      >
        {/* 关闭按钮 */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/50 flex items-center justify-center text-gray-500 hover:bg-white/80 transition-colors"
        >
          ✕
        </button>
        
        {/* 植物图标 */}
        <div className="text-center mb-6">
          <div
            className="w-20 h-20 mx-auto rounded-full mb-4"
            style={{
              background: `radial-gradient(circle at 30% 30%, ${emotionData.color} 0%, ${emotionData.color}aa 100%)`,
              boxShadow: `0 0 30px ${emotionData.glowColor}`,
            }}
          />
          <h3 className="text-xl font-semibold text-gray-700">{emotionData.name}</h3>
        </div>
        
        {/* 描述 */}
        <p className="text-gray-600 text-center mb-6">{emotionData.description}</p>
        
        {/* 情绪统计 */}
        <div className="text-center text-sm text-gray-500">
          这朵花在花园里静静绽放
        </div>
      </div>
    </div>
  );
};

export default function GardenPage({
  theme = 'light',
  healingValue = 0,
  moodHistory = [],
}) {
  const [plants, setPlants] = useState([]);
  const [selectedPlant, setSelectedPlant] = useState(null);
  const isDark = theme === 'dark';
  
  // 统计情绪数据
  const emotionStats = useMemo(() => {
    const stats = { anxious: 0, lonely: 0, sad: 0, happy: 0, calm: 0 };
    moodHistory.forEach(mood => {
      if (stats[mood] !== undefined) {
        stats[mood]++;
      }
    });
    return stats;
  }, [moodHistory]);
  
  // 生成植物
  useEffect(() => {
    setPlants(generateGardenPlants(emotionStats));
  }, [emotionStats]);
  
  return (
    <div className="relative min-h-screen overflow-hidden" style={{
      background: isDark 
        ? 'linear-gradient(180deg, #1a1c25 0%, #202430 50%, #1d2028 100%)'
        : 'linear-gradient(180deg, #e8f7ff 0%, #f0f9f0 40%, #faf9f6 100%)',
    }}>
      {/* 慢速粒子背景 */}
      <SlowParticles />
      
      {/* 顶部极简标题 */}
      <div className="absolute top-0 left-0 right-0 z-10 p-8">
        <div className="max-w-sm mx-auto text-center">
          <h1 className="text-2xl font-light tracking-wide mb-2" style={{
            color: isDark ? '#e8e8e8' : '#5a6a5a',
          }}>
            情绪花园
          </h1>
          <p className="text-sm opacity-60" style={{
            color: isDark ? '#a0a0a0' : '#7a8a7a',
          }}>
            每一份情绪都值得被温柔对待
          </p>
        </div>
      </div>
      
      {/* 主场景 */}
      <div className="relative w-full h-screen">
        {/* 草地 */}
        <div 
          className="absolute bottom-0 left-0 right-0 h-1/3"
          style={{
            background: isDark
              ? 'linear-gradient(180deg, rgba(60, 80, 60, 0.6) 0%, rgba(40, 60, 40, 0.8) 100%)'
              : 'linear-gradient(180deg, rgba(200, 240, 210, 0.4) 0%, rgba(160, 220, 180, 0.6) 100%)',
          }}
        />
        
        {/* 主树 */}
        <MainTree />
        
        {/* 情绪植物 */}
        {plants.map(plant => (
          <EmotionPlant
            key={plant.id}
            data={plant}
            onClick={setSelectedPlant}
            isSelected={selectedPlant?.id === plant.id}
          />
        ))}
      </div>
      
      {/* 底部统计条（极简风格） */}
      <div className="absolute bottom-0 left-0 right-0 p-6 pb-10">
        <div className="max-w-sm mx-auto flex items-center justify-center gap-4 text-xs opacity-50" style={{
          color: isDark ? '#c0c0c0' : '#6a7a6a',
        }}>
          <Sparkles size={14} />
          <span>共 {plants.length} 株情绪植物在花园中</span>
        </div>
      </div>
      
      {/* 情绪详情浮窗 */}
      {selectedPlant && (
        <PlantDetail
          data={selectedPlant}
          onClose={() => setSelectedPlant(null)}
        />
      )}
      
      {/* 统一动效样式 */}
      <style>{`
        /* 植物呼吸发光 */
        @keyframes plantGlow {
          0%, 100% {
            opacity: 0.4;
            transform: scale(2.5);
          }
          50% {
            opacity: 0.8;
            transform: scale(3);
          }
        }
        .animate-plant-glow {
          animation: plantGlow 4s ease-in-out infinite;
        }
        
        /* 植物微风摆动 */
        @keyframes plantSway {
          0%, 100% {
            transform: rotate(-2deg);
          }
          50% {
            transform: rotate(2deg);
          }
        }
        .animate-plant-sway {
          animation: plantSway 6s ease-in-out infinite;
        }
        
        /* 树呼吸光效 */
        @keyframes treeBreath {
          0%, 100% {
            opacity: 0.7;
            transform: translateX(-50%) scale(1);
          }
          50% {
            opacity: 0.9;
            transform: translateX(-50%) scale(1.02);
          }
        }
        .animate-tree-breath {
          animation: treeBreath 5s ease-in-out infinite;
        }
        
        /* 慢速粒子漂浮 */
        @keyframes slowParticle {
          0%, 100% {
            transform: translateY(0) translateX(0);
            opacity: 0.3;
          }
          50% {
            transform: translateY(-20px) translateX(10px);
            opacity: 0.5;
          }
        }
        .animate-slow-particle {
          animation: slowParticle 12s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
