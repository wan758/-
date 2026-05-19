// AI 治愈 API 服务
// 这里可以接入真实的 AI API（如 OpenAI、Claude 等）

const AI_RESPONSES = [
  "虽然生活偶尔像团乱麻，但你处理得已经很棒啦！乖，先喝口水，我一直在这。",
  "我知道你现在很不容易，但请相信，这只是暂时的。阳光总在风雨后~",
  "抱抱你，能说出来已经很勇敢了。有时候倾诉本身就是最好的治愈。",
  "你已经很努力了，偶尔疲惫是正常的。给自己一个大大的拥抱吧！",
  "烦恼像云朵，会飘走的。我在这里陪你，等它慢慢散开。",
  "今天的不开心就到此为止吧，明天依然要闪闪发光哦 ✨",
  "你已经比想象中坚强多了。深呼吸，我们一起慢慢来。",
  "有时候，什么都不做，仅仅是说出来，就已经是一种疗愈了。",
];

const ENCOURAGEMENTS = [
  "每一天都是新的开始，烦恼终会随风而去 🌿",
  "你已经很棒了，给自己一个拥抱吧 🤗",
  "难过的时候，记得还有我在 🌸",
  "把心事说出来，会轻松很多的 ✨",
  "无论发生什么，你都值得被温柔以待 🍀",
  "今天也是元气满满的一天！💪",
  "生活总会给你惊喜的，保持希望 🌈",
  "你比自己想象的更强大 💫",
];

// 获取 AI 安慰回复
export async function getAIResponse(moodTag, content) {
  // 模拟 API 延迟
  await new Promise(resolve => setTimeout(resolve, 800 + Math.random() * 500));
  
  // 根据心情标签选择更贴切的回复
  const moodResponses = {
    '委屈': [
      "抱抱你，受委屈了真的很不容易...",
      "我知道你受了很多委屈，想哭就哭出来吧 🥺",
    ],
    '焦虑': [
      "深呼吸，慢慢来，你已经很棒了 🌸",
      "焦虑的时候，试着把大目标拆成小步骤吧 💪",
    ],
    'emo': [
      "emo 了呀，没关系的，我陪着你 🌧️",
      "低落的时候，就让自己休息一下吧 🌙",
    ],
    '烦躁': [
      "烦躁的时候，试着深呼吸几次 🌿",
      "我知道你很烦躁，先冷静一下，一切都会好的 💫",
    ],
    '失落': [
      "失落感谁都有呢，你要相信美好还在前方 ✨",
      "暂时的失落不代表什么，你依然很棒 🌟",
    ],
    '难过': [
      "难过了呀，想说什么都可以告诉我 🫂",
      "我一直在这里陪着你 💕",
    ],
  };

  const responses = moodResponses[moodTag] || AI_RESPONSES;
  return responses[Math.floor(Math.random() * responses.length)];
}

// 获取每日鼓励语
export async function getDailyEncouragement() {
  await new Promise(resolve => setTimeout(resolve, 200));
  return ENCOURAGEMENTS[Math.floor(Math.random() * ENCOURAGEMENTS.length)];
}

// AI 情感分析（简化版）
export function analyzeMood(content) {
  const keywords = {
    '委屈': ['委屈', '不公平', '被冤枉', '难受', '憋屈'],
    '焦虑': ['焦虑', '担心', '害怕', '紧张', '不安'],
    'emo': ['emo', '难过', '心情不好', '低落', '郁闷'],
    '烦躁': ['烦躁', '烦', '躁', '火大', '生气'],
    '失落': ['失落', '失望', '沮丧', '没希望', '绝望'],
    '难过': ['难过', '伤心', '心痛', '痛', '哭'],
  };

  let maxCount = 0;
  let detectedMood = null;

  for (const [mood, words] of Object.entries(keywords)) {
    const count = words.filter(word => content.includes(word)).length;
    if (count > maxCount) {
      maxCount = count;
      detectedMood = mood;
    }
  }

  return detectedMood;
}

// 生成治愈小贴士
export function getHealingTips(moodTag) {
  const tips = {
    '委屈': [
      '找信任的人倾诉一下',
      '写下来，把情绪释放出来',
      '给自己一个拥抱',
    ],
    '焦虑': [
      '深呼吸，专注当下',
      '把焦虑写下来，逐项解决',
      '听一些舒缓的音乐',
    ],
    'emo': [
      '出门走走，晒晒太阳',
      '吃点甜食，让自己开心一下',
      '和朋友聊聊天',
    ],
    '烦躁': [
      '做几次深呼吸',
      '暂时离开让你烦躁的环境',
      '运动一下发泄精力',
    ],
    '失落': [
      '给自己一些独处的时间',
      '想想让你开心的事',
      '看一部治愈的电影',
    ],
    '难过': [
      '想哭就哭出来，不要憋着',
      '找信任的人陪伴',
      '做一些让自己开心的小事',
    ],
  };

  const moodTips = tips[moodTag] || tips['难过'];
  return moodTips[Math.floor(Math.random() * moodTips.length)];
}
