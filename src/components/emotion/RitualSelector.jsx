import React, { useState } from 'react';
import { Flame, Send, Flower, ArrowRightCircle } from 'lucide-react';

const RitualSelector = ({
  isDark = false,
  selectedRitual = null,
  onSelectRitual = () => {},
  onConfirmRitual = () => {},
}) => {
  const [hoveredRitual, setHoveredRitual] = useState(null);
  const [selectedColor, setSelectedColor] = useState(null);

  const rituals = [
    {
      id: 'burn',
      icon: Flame,
      label: '烧成星星',
      emoji: '⭐',
      description: '将情绪化为星光',
      color: '#ffd3b6',
      glowColor: 'rgba(255,211,182,0.4)',
      bgGradient: isDark
        ? 'linear-gradient(135deg, rgba(255,170,165,0.2) 0%, rgba(255,211,182,0.15) 100%)'
        : 'linear-gradient(135deg, #fff0ea 0%, #ffe8df 100%)',
    },
    {
      id: 'balloon',
      icon: Send,
      label: '放飞气球',
      emoji: '🎈',
      description: '让气球带走烦恼',
      color: '#ffaaa5',
      glowColor: 'rgba(255,170,165,0.4)',
      bgGradient: isDark
        ? 'linear-gradient(135deg, rgba(255,170,165,0.2) 0%, rgba(255,211,182,0.15) 100%)'
        : 'linear-gradient(135deg, #ffe8df 0%, #fff0ea 100%)',
    },
    {
      id: 'garden',
      icon: Flower,
      label: '埋进花园',
      emoji: '🌸',
      description: '在泥土中化作养分',
      color: '#e8d5f7',
      glowColor: 'rgba(232,213,247,0.4)',
      bgGradient: isDark
        ? 'linear-gradient(135deg, rgba(232,213,247,0.2) 0%, rgba(168,230,207,0.15) 100%)'
        : 'linear-gradient(135deg, #f5eef9 0%, #e8f7ef 100%)',
    },
    {
      id: 'airplane',
      icon: ArrowRightCircle,
      label: '变成纸飞机',
      emoji: '✈️',
      description: '飞向远方消散',
      color: '#87e8de',
      glowColor: 'rgba(135,232,222,0.4)',
      bgGradient: isDark
        ? 'linear-gradient(135deg, rgba(135,232,222,0.2) 0%, rgba(184,224,248,0.15) 100%)'
        : 'linear-gradient(135deg, #e8f7ef 0%, #dff4f9 100%)',
    },
  ];

  const colorOptions = [
    { id: 'pink', color: '#ffaaa5', label: '粉色' },
    { id: 'blue', color: '#87e8de', label: '蓝色' },
    { id: 'purple', color: '#e8d5f7', label: '紫色' },
    { id: 'yellow', color: '#ffdc95', label: '黄色' },
    { id: 'green', color: '#a8e6cf', label: '绿色' },
  ];

  const handleRitualClick = (ritual) => {
    if (selectedRitual?.id === ritual.id) {
      setSelectedColor(null);
      onSelectRitual(null);
    } else {
      onSelectRitual(ritual);
    }
  };

  const handleConfirm = () => {
    if (selectedRitual && selectedColor) {
      onConfirmRitual(selectedRitual, selectedColor);
    }
  };

  return (
    <div className="space-y-5">
      {/* 仪式标题 */}
      <div className="text-center">
        <h3 className="text-lg font-semibold mb-1" style={{ color: isDark ? '#f0e8f7' : '#5a4d61' }}>
          选择治愈仪式
        </h3>
        <p className="text-sm" style={{ color: isDark ? '#c5b8d3' : '#8a7f8c' }}>
          用仪式感好好告别坏心情 ✨
        </p>
      </div>

      {/* 仪式卡片 */}
      <div className="grid grid-cols-2 gap-3">
        {rituals.map((ritual) => {
          const Icon = ritual.icon;
          const isSelected = selectedRitual?.id === ritual.id;
          const isHovered = hoveredRitual === ritual.id;

          return (
            <button
              key={ritual.id}
              type="button"
              onClick={() => handleRitualClick(ritual)}
              onMouseEnter={() => setHoveredRitual(ritual.id)}
              onMouseLeave={() => setHoveredRitual(null)}
              className="relative p-4 rounded-2xl transition-all duration-300 text-left overflow-hidden"
              style={{
                background: isSelected ? ritual.bgGradient : (isDark ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.7)'),
                border: isSelected
                  ? `2px solid ${ritual.color}`
                  : isDark
                  ? '1px solid rgba(255,255,255,0.15)'
                  : '1.5px solid rgba(255,255,255,0.9)',
                boxShadow: isSelected
                  ? isDark
                    ? `0 8px 25px rgba(0,0,0,0.3), 0 0 25px ${ritual.glowColor}`
                    : `0 10px 30px rgba(167,145,185,0.2), 0 0 20px ${ritual.glowColor}`
                  : isHovered
                  ? isDark
                    ? `0 6px 20px rgba(0,0,0,0.25)`
                    : `0 8px 25px rgba(167,145,185,0.15)`
                  : isDark
                  ? '0 4px 12px rgba(0,0,0,0.2)'
                  : '0 5px 15px rgba(167,145,185,0.1)',
                transform: isHovered && !isSelected ? 'scale(1.02) translateY(-2px)' : (isSelected ? 'scale(1.02)' : 'scale(1)'),
              }}
            >
              {/* 选中光环 */}
              {isSelected && (
                <div
                  className="absolute inset-0 rounded-2xl"
                  style={{
                    background: `radial-gradient(circle at 50% 0%, ${ritual.color}40 0%, transparent 60%)`,
                  }}
                />
              )}

              {/* 选中标记 */}
              {isSelected && (
                <div className="absolute top-2 right-2">
                  <span className="text-lg">✓</span>
                </div>
              )}

              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-3xl">{ritual.emoji}</span>
                </div>
                <h4 className="font-semibold text-sm mb-1" style={{ color: isDark ? '#f0e8f7' : '#5a4d61' }}>
                  {ritual.label}
                </h4>
                <p className="text-xs" style={{ color: isDark ? '#c5b8d3' : '#8a7f8c' }}>
                  {ritual.description}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* 颜色选择 */}
      {selectedRitual && (
        <div className="animate-scale-in">
          <p className="text-sm font-medium mb-3 text-center" style={{ color: isDark ? '#f0e8f7' : '#5a4d61' }}>
            选择情绪颜色
          </p>
          <div className="flex justify-center gap-3">
            {colorOptions.map((color) => {
              const isSelected = selectedColor?.id === color.id;

              return (
                <button
                  key={color.id}
                  type="button"
                  onClick={() => setSelectedColor(color)}
                  className="relative w-12 h-12 rounded-full transition-all duration-300"
                  style={{
                    backgroundColor: color.color,
                    boxShadow: isSelected
                      ? `0 0 20px ${color.color}, 0 0 40px ${color.color}50`
                      : `0 4px 12px ${color.color}50`,
                    transform: isSelected ? 'scale(1.15)' : 'scale(1)',
                    border: isSelected ? '3px solid white' : '3px solid transparent',
                  }}
                  title={color.label}
                >
                  {isSelected && (
                    <span className="absolute inset-0 flex items-center justify-center text-white text-lg">
                      ✓
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* 确认按钮 */}
      {selectedRitual && selectedColor && (
        <button
          type="button"
          onClick={handleConfirm}
          className="w-full py-4 rounded-2xl font-semibold text-white transition-all duration-300 glow-breathe"
          style={{
            background: `linear-gradient(135deg, ${selectedRitual.color} 0%, ${selectedColor.color} 100%)`,
            boxShadow: `0 10px 30px ${selectedRitual.glowColor}, 0 0 20px ${selectedColor.color}50`,
            transform: 'scale(1)',
          }}
        >
          开始仪式 ✨
        </button>
      )}
    </div>
  );
};

export default RitualSelector;