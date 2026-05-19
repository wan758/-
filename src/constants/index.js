// 心情标签
export const MOOD_TAGS = [
  { id: 'sad', label: '难过', emoji: '😔' },
  { id: 'angry', label: '生气', emoji: '😤' },
  { id: 'anxious', label: '焦虑', emoji: '😰' },
  { id: 'happy', label: '开心', emoji: '😊' },
];

// 疗愈仪式
export const RITUALS = [
  { id: 'fire', label: '烧烦恼', emoji: '🔥' },
  { id: 'star', label: '许愿星', emoji: '⭐' },
  { id: 'rainbow', label: '画彩虹', emoji: '🌈' },
];

// 情绪场景
export const EMOTION_SCENES = [
  { id: 'forest', label: '森林', icon: 'Trees', color: { from: 'from-emerald-100', to: 'to-green-100' }, textColor: 'text-emerald-500' },
  { id: 'ocean', label: '海洋', icon: 'Wave', color: { from: 'from-sky-100', to: 'to-blue-100' }, textColor: 'text-sky-500' },
  { id: 'stars', label: '星空', icon: 'Star', color: { from: 'from-purple-100', to: 'to-indigo-100' }, textColor: 'text-indigo-500' },
  { id: 'cafe', label: '咖啡馆', icon: 'Coffee', color: { from: 'from-amber-100', to: 'to-orange-100' }, textColor: 'text-amber-500' },
];

// 安慰消息
export const COMFORT_MESSAGES = [
  "抱抱你，一切都会好起来的",
  "你的感受是重要的",
  "你不是一个人在战斗",
  "今天辛苦你了，好好休息吧",
  "没关系，慢慢来",
];

// 表情包
export const EMOJI_PACKS = [
  {
    id: 'heal',
    title: '治愈',
    subtitle: '温暖人心',
    items: ['💕', '💞', '💗', '💖', '💓', '✨', '🌸', '🌸', '💫', '🌟', '🌙', '🍀', '🌺', '🎀', '💎', '🦋'],
  },
  {
    id: 'cute',
    title: '温柔',
    subtitle: '可爱爆棚',
    items: ['🥰', '😊', '🥳', '🤗', '😇', '😆', '😋', '😌', '😊', '🥰', '😘', '😚', '🤩', '😉', '😝', '🤭'],
  },
  {
    id: 'mood',
    title: '吐槽',
    subtitle: '轻松表达',
    items: ['😫', '😤', '😠', '😡', '🤬', '😒', '🙄', '😑', '😐', '🤨', '🤔', '😥', '😩', '🥺', '😢', '😭'],
  },
  {
    id: 'fun',
    title: '安慰',
    subtitle: '给予力量',
    items: ['💪', '👍', '✊', '🙌', '👏', '🤝', '💛', '💙', '💚', '💜', '🧡', '💝', '❤️', '🤍', '🖤', '💗'],
  },
];

// 本地存储键
export const STORAGE_KEYS = {
  COMPLAINTS: 'healing_complaints',
  HEALING_VALUE: 'healing_value',
  PET_STATUS: 'healing_pet_status',
  THEME: 'healing_theme',
  SOUND: 'healing_sound',
  HEALING_TIMER_MIN: 'healing_timer_min',
  HEALING_TIMER_UNLIMITED: 'healing_timer_unlimited',
  EMOJI_FAVORITES: 'healing_emoji_favorites',
};

// 页面路由配置
export const ROUTES = {
  SPLASH: 'splash',
  PET_SELECT: 'petSelect',
  HOME: 'home',
  HEALING: 'healing',
  ME: 'me',
  /** 全屏萌宠装扮与治愈商店 */
  PET_SHOP: 'petShop',
  PET: 'pet',
  VENT: 'vent',
  FEEDBACK: 'feedback',
  COMFORT: 'comfort',
  RELIEF: 'relief',
  RELIEF_BURN: 'reliefBurn',
  HISTORY: 'history',
  PROFILE: 'profile',
  EMOJIS: 'emojis',
  LOGIN: 'login',
  GARDEN: 'garden',
};
