// 梦幻马卡龙治愈系情绪星球主题配色方案

// 马卡龙核心色系
export const macaronColors = {
  mint: '#a8e6cf', // 薄荷绿
  sky: '#b8e0f8', // 云朵蓝
  cream: '#fff9e6', // 奶油黄
  peach: '#ffd3b6', // 蜜桃粉
  lavender: '#e8d5f7', // 薰衣草紫
  coral: '#ffaaa5', // 珊瑚粉
  yellow: '#ffdc95', // 暖阳黄
  turquoise: '#c1f0e4', // 湖绿
};

export const lightTheme = {
  name: 'light',
  colors: {
    // 梦幻马卡龙渐变背景
    background: 'linear-gradient(180deg, #fef9f3 0%, #f8f6ff 35%, #f0fbf5 70%, #fff8f0 100%)',
    backgroundSecondary: 'linear-gradient(180deg, #ffffff 0%, #fcf8f5 100%)',
    backgroundTertiary: '#faf8ff',
    
    // 奶油质感卡片 - 不同模块用不同低饱和色块
    cardMint: 'linear-gradient(145deg, #f0fdf7 0%, #e8f7ef 100%)',
    cardSky: 'linear-gradient(145deg, #f0f8ff 0%, #e8f3ff 100%)',
    cardCream: 'linear-gradient(145deg, #fffdf7 0%, #fff6e6 100%)',
    cardPeach: 'linear-gradient(145deg, #fff7f2 0%, #ffe8df 100%)',
    cardLavender: 'linear-gradient(145deg, #faf7ff 0%, #f0eaff 100%)',
    cardTurquoise: 'linear-gradient(145deg, #edfdf8 0%, #d6f7ef 100%)',
    
    // 默认卡片（柔和的奶白色）
    card: 'linear-gradient(145deg, rgba(255, 255, 255, 0.92), rgba(252, 248, 243, 0.88))',
    cardSolid: '#ffffff',
    
    // 温柔文字色
    text: '#5a4d61',
    textSecondary: '#8a7f8c',
    textMuted: '#a89fad',
    textInverse: '#ffffff',
    
    // 主题渐变色
    primary: {
      DEFAULT: '#87e8de',
      light: '#bff8ef',
      dark: '#5dd9cd',
    },
    secondary: {
      DEFAULT: '#a9d4f5',
      light: '#d4ebff',
      dark: '#7db6e8',
    },
    
    // 治愈心情色
    mood: {
      peach: '#ffd3b6',
      mint: '#a8e6cf',
      sky: '#b8e0f8',
      lavender: '#e8d5f7',
      yellow: '#ffdc95',
      coral: '#ffaaa5',
    },
    
    // 柔和功能色
    success: '#a8e6cf',
    warning: '#ffdc95',
    error: '#ffaaa5',
    
    // 半透明边框（营造毛绒感）
    border: 'rgba(255, 255, 255, 0.7)',
    borderLight: 'rgba(255, 255, 255, 0.5)',
    
    // 梦幻渐变组合
    gradient: {
      primary: 'from-mint-200 via-sky-200 to-peach-200',
      mood: 'from-peach-300 via-cream-200 to-lavender-300',
      relief: 'from-yellow-300 via-cream-200 to-mint-300',
      background: 'from-[#fef9f3] via-[#f8f6ff] to-[#f0fbf5]',
    },
    
    // 柔和圆润阴影（奶油质感）
    shadow: 'rgba(167, 145, 185, 0.15)',
    shadowDark: 'rgba(100, 80, 120, 0.18)',
  },
  
  // 梦幻背景装饰
  decorations: {
    gradientFrom: '#fef9f3',
    gradientVia: '#f8f6ff',
    gradientTo: '#f0fbf5',
    orbColors: [
      'from-mint-200/60 via-sky-200/60 to-peach-200/60',
      'from-lavender-200/60 via-cream-200/60 to-turquoise-200/60',
      'from-peach-200/60 via-yellow-200/60 to-sky-200/60',
    ],
    floatingEmojis: ['🌸', '✨', '☁️', '🌿', '💫', '🦋', '🌙', '⭐', '🌷', '🌟'],
  },
};

export const darkTheme = {
  name: 'dark',
  colors: {
    // 深夜梦幻星空背景
    background: 'linear-gradient(180deg, #1a1625 0%, #1c1a2d 35%, #171a23 70%, #15131f 100%)',
    backgroundSecondary: 'linear-gradient(180deg, #1f1c2a 0%, #1a1723 100%)',
    backgroundTertiary: '#1d1a28',
    
    // 深色模式卡片（半透明梦幻）
    cardMint: 'linear-gradient(145deg, rgba(168,230,207,0.12) 0%, rgba(135,232,222,0.08) 100%)',
    cardSky: 'linear-gradient(145deg, rgba(184,224,248,0.12) 0%, rgba(169,212,245,0.08) 100%)',
    cardCream: 'linear-gradient(145deg, rgba(255,249,230,0.12) 0%, rgba(255,220,149,0.08) 100%)',
    cardPeach: 'linear-gradient(145deg, rgba(255,211,182,0.12) 0%, rgba(255,170,165,0.08) 100%)',
    cardLavender: 'linear-gradient(145deg, rgba(232,213,247,0.12) 0%, rgba(200,180,230,0.08) 100%)',
    cardTurquoise: 'linear-gradient(145deg, rgba(193,240,228,0.12) 0%, rgba(168,230,207,0.08) 100%)',
    
    card: 'linear-gradient(145deg, rgba(45, 40, 60, 0.9), rgba(35, 30, 45, 0.88))',
    cardSolid: '#2d283c',
    
    text: '#f0e8f7',
    textSecondary: '#c5b8d3',
    textMuted: '#9a8da8',
    textInverse: '#1a1625',
    
    primary: {
      DEFAULT: '#9ce7dd',
      light: '#cbf8f1',
      dark: '#6dd9ce',
    },
    secondary: {
      DEFAULT: '#b8e0f8',
      light: '#d4ebff',
      dark: '#7db6e8',
    },
    
    mood: {
      peach: '#ffd3b6',
      mint: '#a8e6cf',
      sky: '#b8e0f8',
      lavender: '#e8d5f7',
      yellow: '#ffdc95',
      coral: '#ffaaa5',
    },
    
    success: '#a8e6cf',
    warning: '#ffdc95',
    error: '#ffaaa5',
    
    border: 'rgba(255, 255, 255, 0.12)',
    borderLight: 'rgba(255, 255, 255, 0.06)',
    
    gradient: {
      primary: 'from-mint-400 via-sky-400 to-peach-400',
      mood: 'from-peach-400 via-cream-300 to-lavender-400',
      relief: 'from-yellow-400 via-cream-300 to-mint-400',
      background: 'from-[#1a1625] via-[#1c1a2d] to-[#171a23]',
    },
    
    shadow: 'rgba(0, 0, 0, 0.4)',
    shadowDark: 'rgba(0, 0, 0, 0.6)',
  },
  
  decorations: {
    gradientFrom: '#1a1625',
    gradientVia: '#1c1a2d',
    gradientTo: '#171a23',
    orbColors: [
      'from-mint-400/20 via-sky-400/20 to-peach-400/20',
      'from-lavender-400/20 via-cream-300/20 to-turquoise-400/20',
      'from-peach-400/20 via-yellow-400/20 to-sky-400/20',
    ],
    floatingEmojis: ['✨', '🌙', '💫', '⭐', '🌟', '🌌', '🦋', '🌿', '🌸', '☁️'],
  },
};

// 获取主题颜色类名
export function getThemeClasses(theme) {
  const t = theme === 'dark' ? darkTheme : lightTheme;
  const isDark = theme === 'dark';
  
  return {
    bg: isDark 
      ? 'bg-[#1a1625]' 
      : 'bg-gradient-to-br from-[#fef9f3] via-[#f8f6ff] to-[#f0fbf5]',
    card: isDark 
      ? 'bg-gradient-to-br from-[rgba(45,40,60,0.9)] to-[rgba(35,30,45,0.88)]' 
      : 'bg-gradient-to-br from-[rgba(255,255,255,0.92)] to-[rgba(252,248,243,0.88)]',
    cardSolid: isDark ? 'bg-[#2d283c]' : 'bg-white',
    text: isDark ? 'text-[#f0e8f7]' : 'text-[#5a4d61]',
    textSecondary: isDark ? 'text-[#c5b8d3]' : 'text-[#8a7f8c]',
    textMuted: isDark ? 'text-[#9a8da8]' : 'text-[#a89fad]',
    border: isDark ? 'border-white/15' : 'border-white/60',
    borderLight: isDark ? 'border-white/8' : 'border-white/40',
    
    // 马卡龙卡片配色
    cardMint: isDark ? 'bg-gradient-to-br from-[rgba(168,230,207,0.12)] to-[rgba(135,232,222,0.08)]' : 'bg-gradient-to-br from-[#f0fdf7] to-[#e8f7ef]',
    cardSky: isDark ? 'bg-gradient-to-br from-[rgba(184,224,248,0.12)] to-[rgba(169,212,245,0.08)]' : 'bg-gradient-to-br from-[#f0f8ff] to-[#e8f3ff]',
    cardCream: isDark ? 'bg-gradient-to-br from-[rgba(255,249,230,0.12)] to-[rgba(255,220,149,0.08)]' : 'bg-gradient-to-br from-[#fffdf7] to-[#fff6e6]',
    cardPeach: isDark ? 'bg-gradient-to-br from-[rgba(255,211,182,0.12)] to-[rgba(255,170,165,0.08)]' : 'bg-gradient-to-br from-[#fff7f2] to-[#ffe8df]',
    cardLavender: isDark ? 'bg-gradient-to-br from-[rgba(232,213,247,0.12)] to-[rgba(200,180,230,0.08)]' : 'bg-gradient-to-br from-[#faf7ff] to-[#f0eaff]',
    cardTurquoise: isDark ? 'bg-gradient-to-br from-[rgba(193,240,228,0.12)] to-[rgba(168,230,207,0.08)]' : 'bg-gradient-to-br from-[#edfdf8] to-[#d6f7ef]',
    
    // 快捷使用
    c: {
      bg: isDark ? 'bg-[#1a1625]' : 'bg-gradient-to-br from-[#fef9f3] via-[#f8f6ff] to-[#f0fbf5]',
      card: isDark ? 'bg-gradient-to-br from-[rgba(45,40,60,0.9)] to-[rgba(35,30,45,0.88)]' : 'bg-gradient-to-br from-[rgba(255,255,255,0.92)] to-[rgba(252,248,243,0.88)]',
      cardSolid: isDark ? 'bg-[#2d283c]' : 'bg-white',
      text: isDark ? 'text-[#f0e8f7]' : 'text-[#5a4d61]',
      textSecondary: isDark ? 'text-[#c5b8d3]' : 'text-[#8a7f8c]',
      textMuted: isDark ? 'text-[#9a8da8]' : 'text-[#a89fad]',
      border: isDark ? 'border-white/15' : 'border-white/60',
    },
    
    // 完整主题对象
    ...t.colors,
  };
}

// 心情标签颜色映射（马卡龙色）
export function getMoodColorClasses(moodId) {
  const moodColors = {
    '委屈': { bg: 'bg-[#fff7f2]', darkBg: 'bg-[#ffd3b6]/15', text: 'text-[#e87b5e]', gradient: 'from-[#ffd3b6] to-[#ffaaa5]' },
    '焦虑': { bg: 'bg-[#f0f8ff]', darkBg: 'bg-[#b8e0f8]/15', text: 'text-[#4a8fc7]', gradient: 'from-[#b8e0f8] to-[#a9d4f5]' },
    'emo': { bg: 'bg-[#faf7ff]', darkBg: 'bg-[#e8d5f7]/15', text: 'text-[#8a6fb5]', gradient: 'from-[#e8d5f7] to-[#c8b0d8]' },
    '烦躁': { bg: 'bg-[#fffdf7]', darkBg: 'bg-[#ffdc95]/15', text: 'text-[#d4933a]', gradient: 'from-[#ffdc95] to-[#ffd3b6]' },
    '失落': { bg: 'bg-[#edfdf8]', darkBg: 'bg-[#a8e6cf]/15', text: 'text-[#4a9d7f]', gradient: 'from-[#a8e6cf] to-[#87e8de]' },
    '难过': { bg: 'bg-[#f0fdf7]', darkBg: 'bg-[#c1f0e4]/15', text: 'text-[#6b8a9c]', gradient: 'from-[#c1f0e4] to-[#b8e0f8]' },
  };
  
  return moodColors[moodId] || moodColors['难过'];
}

// 功能入口颜色映射（马卡龙色系）
export function getFeatureColorClasses(color) {
  const colors = {
    mint: { bg: 'bg-[#f0fdf7]', darkBg: 'bg-[#a8e6cf]/20', icon: 'text-[#5dd9cd]' },
    sky: { bg: 'bg-[#f0f8ff]', darkBg: 'bg-[#b8e0f8]/20', icon: 'text-[#7db6e8]' },
    peach: { bg: 'bg-[#fff7f2]', darkBg: 'bg-[#ffd3b6]/20', icon: 'text-[#e87b5e]' },
    lavender: { bg: 'bg-[#faf7ff]', darkBg: 'bg-[#e8d5f7]/20', icon: 'text-[#9b7cc7]' },
    cream: { bg: 'bg-[#fffdf7]', darkBg: 'bg-[#ffdc95]/20', icon: 'text-[#d4933a]' },
    turquoise: { bg: 'bg-[#edfdf8]', darkBg: 'bg-[#c1f0e4]/20', icon: 'text-[#4abaa6]' },
  };
  
  return colors[color] || colors.sky;
}

// 获取随机马卡龙卡片样式
export function getRandomCardColor(index = 0) {
  const cardColors = ['cardMint', 'cardSky', 'cardCream', 'cardPeach', 'cardLavender', 'cardTurquoise'];
  return cardColors[index % cardColors.length];
}
