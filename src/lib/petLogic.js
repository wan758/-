/** @typedef {'cat'|'dog'|'rabbit'|'seal'|'cloud'} PetSpecies */
/** @typedef {'hat'|'scarf'|'glasses'|'outfit'|'bag'|'charm'|'scene'} OutfitSlot */
/** @typedef {'idle'|'happy'|'comfort'|'sad'} PetMood */

export const PET_SPECIES = ['cat', 'dog', 'rabbit', 'seal', 'cloud'];

export const PET_TYPE_LABELS = {
  cat: '圆滚滚小奶猫',
  dog: '小柯基柴犬',
  rabbit: '软软兔',
  seal: '小海豹',
  cloud: '云朵精灵',
};

/** 选宠页一行说明 */
export const PET_TYPE_BLURB = {
  cat: '呼噜呼噜，安静趴在你旁边',
  dog: '短腿摇摇尾，元气小憨憨',
  rabbit: '长耳朵超好rua',
  seal: '圆滚滚滑溜溜',
  cloud: '软乎乎飘在身边',
};

/** PetHomePage 等：按等级取 stages[n].icon 展示 */
export const PET_CONFIGS = {
  cat: {
    description: '用小呼噜接住你的疲惫，装扮小窝一起慢慢变好～',
    stages: [{ icon: '🐱' }, { icon: '😺' }, { icon: '😸' }],
  },
  dog: {
    description: '尾巴摇摇给你打气，治愈商店里挑件新装扮吧！',
    stages: [{ icon: '🐕' }, { icon: '🐶' }, { icon: '🦮' }],
  },
  rabbit: {
    description: '软软耳朵听见你的碎碎念，换身小衣服心情也亮一点。',
    stages: [{ icon: '🐰' }, { icon: '🐇' }, { icon: '🐰' }],
  },
  seal: {
    description: '圆滚滚贴贴你，白噪音和同频安慰都在疗愈馆等你。',
    stages: [{ icon: '🦭' }, { icon: '🦭' }, { icon: '🌊' }],
  },
  cloud: {
    description: '轻轻飘在你身边，烦恼丢进垃圾桶就让它随风散掉。',
    stages: [{ icon: '☁️' }, { icon: '🌤️' }, { icon: '⛅' }],
  },
};

export const OUTFIT_SLOT_LABELS = {
  hat: '帽子',
  scarf: '围巾',
  glasses: '眼镜',
  outfit: '小衣服',
  bag: '背包',
  charm: '挂件',
  scene: '场景',
};

/** 商店分类顺序（装扮与场景分开） */
export const SHOP_CATEGORY_ORDER = [
  { slot: 'hat', label: '帽子' },
  { slot: 'glasses', label: '眼镜' },
  { slot: 'scarf', label: '围巾' },
  { slot: 'outfit', label: '衣服' },
  { slot: 'bag', label: '背包' },
  { slot: 'charm', label: '挂件' },
  { slot: 'scene', label: '场景' },
];

/** 每件装扮：部位、展示名、Lucide 图标名、解锁条件（null = 领养即得） */
export const OUTFIT_ITEMS = [
  // —— 帽子 ——
  {
    id: 'hat_mushroom',
    slot: 'hat',
    name: '嘟嘟蘑菇帽',
    icon: 'CircleDot',
    unlock: { type: 'level', value: 2 },
  },
  {
    id: 'hat_beret',
    slot: 'hat',
    name: '画家贝雷帽',
    icon: 'Palette',
    unlock: { type: 'healing', value: 80 },
  },
  {
    id: 'hat_party',
    slot: 'hat',
    name: '生日小尖帽',
    icon: 'PartyPopper',
    unlock: { type: 'streak', value: 5 },
  },

  // —— 围巾 ——
  {
    id: 'scarf_soft',
    slot: 'scarf',
    name: '绒绒围巾',
    icon: 'Ribbon',
    unlock: null,
  },
  {
    id: 'scarf_knit',
    slot: 'scarf',
    name: '针织围巾',
    icon: 'Waves',
    unlock: { type: 'healing', value: 120 },
  },
  {
    id: 'scarf_stripe',
    slot: 'scarf',
    name: '条纹围巾',
    icon: 'Shirt',
    unlock: { type: 'level', value: 5 },
  },

  // —— 眼镜 ——
  {
    id: 'glass_round',
    slot: 'glasses',
    name: '圆圆眼镜',
    icon: 'Glasses',
    unlock: { type: 'level', value: 3 },
  },
  {
    id: 'glass_star',
    slot: 'glasses',
    name: '星星眼镜',
    icon: 'Star',
    unlock: { type: 'healing', value: 200 },
  },
  {
    id: 'glass_sun',
    slot: 'glasses',
    name: '酷酷墨镜',
    icon: 'Sun',
    unlock: { type: 'streak', value: 10 },
  },

  // —— 衣服 ——
  {
    id: 'outfit_onesie',
    slot: 'outfit',
    name: '奶云连体衣',
    icon: 'Shirt',
    unlock: null,
  },
  {
    id: 'outfit_macaron',
    slot: 'outfit',
    name: '马卡龙斗篷',
    icon: 'Sparkles',
    unlock: { type: 'level', value: 2 },
  },
  {
    id: 'outfit_rain',
    slot: 'outfit',
    name: '小雨衣',
    icon: 'CloudRain',
    unlock: { type: 'level', value: 4 },
  },
  {
    id: 'outfit_hoodie',
    slot: 'outfit',
    name: '抱抱连帽衫',
    icon: 'Heart',
    unlock: { type: 'healing', value: 280 },
  },
  {
    id: 'outfit_cloud',
    slot: 'outfit',
    name: '精灵云纹袍',
    icon: 'Cloud',
    unlock: { type: 'level', value: 12 },
  },

  // —— 背包 ——
  {
    id: 'bag_mini',
    slot: 'bag',
    name: '迷你方包',
    icon: 'Backpack',
    unlock: { type: 'level', value: 6 },
  },
  {
    id: 'bag_heart',
    slot: 'bag',
    name: '爱心小包',
    icon: 'Heart',
    unlock: { type: 'streak', value: 14 },
  },

  // —— 挂件 ——
  {
    id: 'charm_dot',
    slot: 'charm',
    name: '圆圆贴贴',
    icon: 'Circle',
    unlock: null,
  },
  {
    id: 'charm_bell',
    slot: 'charm',
    name: '脆脆小铃铛',
    icon: 'Bell',
    unlock: { type: 'level', value: 2 },
  },
  {
    id: 'charm_clover',
    slot: 'charm',
    name: '幸运四叶草',
    icon: 'Flower2',
    unlock: { type: 'healing', value: 150 },
  },
  {
    id: 'charm_moon',
    slot: 'charm',
    name: '月牙光',
    icon: 'Moon',
    unlock: { type: 'level', value: 8 },
  },

  // —— 场景（仅店铺用治愈值购买解锁）——
  {
    id: 'scene_beach_cradle',
    slot: 'scene',
    name: '海边摇篮',
    icon: 'Waves',
    unlock: { type: 'shop' },
  },
  {
    id: 'scene_moon_swing',
    slot: 'scene',
    name: '月亮秋千',
    icon: 'Moon',
    unlock: { type: 'shop' },
  },
  {
    id: 'scene_picnic_meadow',
    slot: 'scene',
    name: '草坪野餐',
    icon: 'Flower2',
    unlock: { type: 'shop' },
  },
  {
    id: 'scene_cloud_nest',
    slot: 'scene',
    name: '软云小窝',
    icon: 'Cloud',
    unlock: { type: 'shop' },
  },
  {
    id: 'scene_starry_rug',
    slot: 'scene',
    name: '星空地毯',
    icon: 'Star',
    unlock: { type: 'shop' },
  },
  {
    id: 'scene_sunny_window',
    slot: 'scene',
    name: '阳光窗台',
    icon: 'Sun',
    unlock: { type: 'shop' },
  },
];

const LEGACY_SKIN_TO_ITEMS = {
  default: ['outfit_onesie', 'scarf_soft'],
  pastel: ['outfit_macaron'],
  ribbon: ['scarf_stripe'],
  star: ['glass_star'],
  flower: ['charm_clover'],
  crown: ['hat_beret'],
};

/** @param {string} id */
export function getOutfitItemSlot(id) {
  const it = OUTFIT_ITEMS.find((x) => x.id === id);
  return it?.slot ?? null;
}

export function getOutfitItem(id) {
  return OUTFIT_ITEMS.find((x) => x.id === id) ?? null;
}

/** 各萌宠装扮店：专属于该形象的装扮 + 治愈值解锁价 */
export const PET_SHOP_CATALOG = {
  cat: [
    { id: 'hat_mushroom', price: 42, emoji: '🍄' },
    { id: 'hat_party', price: 48, emoji: '🎉' },
    { id: 'hat_beret', price: 52, emoji: '🎨' },
    { id: 'glass_round', price: 38, emoji: '👓' },
    { id: 'glass_star', price: 72, emoji: '✨' },
    { id: 'scarf_knit', price: 55, emoji: '🧶' },
    { id: 'scarf_stripe', price: 50, emoji: '🧣' },
    { id: 'outfit_macaron', price: 48, emoji: '🍡' },
    { id: 'outfit_rain', price: 65, emoji: '🌧️' },
    { id: 'bag_mini', price: 62, emoji: '🎒' },
    { id: 'bag_heart', price: 70, emoji: '💝' },
    { id: 'charm_bell', price: 35, emoji: '🔔' },
    { id: 'charm_clover', price: 44, emoji: '🍀' },
    { id: 'scene_beach_cradle', price: 95, emoji: '🌊' },
    { id: 'scene_moon_swing', price: 88, emoji: '🌙' },
    { id: 'scene_starry_rug', price: 82, emoji: '⭐' },
  ],
  dog: [
    { id: 'hat_party', price: 45, emoji: '🎉' },
    { id: 'hat_mushroom', price: 40, emoji: '🍄' },
    { id: 'scarf_stripe', price: 52, emoji: '🧣' },
    { id: 'scarf_knit', price: 58, emoji: '🧶' },
    { id: 'glass_sun', price: 58, emoji: '🕶️' },
    { id: 'glass_round', price: 36, emoji: '👓' },
    { id: 'outfit_rain', price: 68, emoji: '🌧️' },
    { id: 'outfit_hoodie', price: 88, emoji: '🧥' },
    { id: 'outfit_macaron', price: 50, emoji: '🍡' },
    { id: 'bag_heart', price: 72, emoji: '💝' },
    { id: 'bag_mini', price: 60, emoji: '🎒' },
    { id: 'charm_clover', price: 40, emoji: '🍀' },
    { id: 'charm_bell', price: 34, emoji: '🔔' },
    { id: 'scene_picnic_meadow', price: 90, emoji: '🧺' },
    { id: 'scene_sunny_window', price: 85, emoji: '☀️' },
    { id: 'scene_beach_cradle', price: 98, emoji: '🌊' },
  ],
  rabbit: [
    { id: 'hat_beret', price: 44, emoji: '🎨' },
    { id: 'hat_party', price: 46, emoji: '🎀' },
    { id: 'scarf_knit', price: 55, emoji: '🧶' },
    { id: 'scarf_stripe', price: 48, emoji: '🧣' },
    { id: 'glass_round', price: 38, emoji: '👓' },
    { id: 'glass_star', price: 75, emoji: '✨' },
    { id: 'outfit_hoodie', price: 85, emoji: '🧥' },
    { id: 'outfit_macaron', price: 46, emoji: '🍡' },
    { id: 'outfit_cloud', price: 92, emoji: '👘' },
    { id: 'bag_mini', price: 62, emoji: '🎒' },
    { id: 'charm_dot', price: 28, emoji: '💫' },
    { id: 'charm_bell', price: 32, emoji: '🔔' },
    { id: 'charm_moon', price: 68, emoji: '🌙' },
    { id: 'scene_cloud_nest', price: 92, emoji: '☁️' },
    { id: 'scene_moon_swing', price: 86, emoji: '🌙' },
    { id: 'scene_starry_rug', price: 80, emoji: '⭐' },
  ],
  seal: [
    { id: 'hat_mushroom', price: 42, emoji: '🍄' },
    { id: 'hat_party', price: 44, emoji: '🎉' },
    { id: 'scarf_stripe', price: 52, emoji: '🧣' },
    { id: 'scarf_knit', price: 56, emoji: '🧶' },
    { id: 'outfit_rain', price: 68, emoji: '🌧️' },
    { id: 'outfit_onesie', price: 30, emoji: '☁️' },
    { id: 'glass_round', price: 38, emoji: '👓' },
    { id: 'glass_sun', price: 54, emoji: '🕶️' },
    { id: 'bag_heart', price: 72, emoji: '💝' },
    { id: 'bag_mini', price: 58, emoji: '🎒' },
    { id: 'charm_moon', price: 78, emoji: '🌙' },
    { id: 'charm_clover', price: 42, emoji: '🍀' },
    { id: 'charm_bell', price: 36, emoji: '🔔' },
    { id: 'scene_beach_cradle', price: 96, emoji: '🌊' },
    { id: 'scene_picnic_meadow', price: 88, emoji: '🧺' },
    { id: 'scene_cloud_nest', price: 90, emoji: '☁️' },
  ],
  cloud: [
    { id: 'hat_party', price: 45, emoji: '🎂' },
    { id: 'hat_beret', price: 50, emoji: '🎨' },
    { id: 'scarf_soft', price: 32, emoji: '🤍' },
    { id: 'scarf_knit', price: 54, emoji: '🧶' },
    { id: 'glass_star', price: 88, emoji: '✨' },
    { id: 'glass_round', price: 40, emoji: '👓' },
    { id: 'outfit_cloud', price: 95, emoji: '👘' },
    { id: 'outfit_hoodie', price: 85, emoji: '🧥' },
    { id: 'outfit_macaron', price: 48, emoji: '🍡' },
    { id: 'charm_clover', price: 40, emoji: '🍀' },
    { id: 'charm_dot', price: 26, emoji: '💫' },
    { id: 'bag_mini', price: 64, emoji: '🎒' },
    { id: 'charm_moon', price: 72, emoji: '🌙' },
    { id: 'scene_cloud_nest', price: 94, emoji: '☁️' },
    { id: 'scene_moon_swing', price: 87, emoji: '🌙' },
    { id: 'scene_sunny_window', price: 84, emoji: '☀️' },
  ],
};

export function getPetShopEntries(petType) {
  const list = PET_SHOP_CATALOG[petType] || PET_SHOP_CATALOG.cat;
  return list
    .map((row) => {
      const meta = getOutfitItem(row.id);
      if (!meta) return null;
      return {
        id: row.id,
        price: row.price,
        emoji: row.emoji,
        slot: meta.slot,
        name: meta.name,
      };
    })
    .filter(Boolean);
}

/** 按装扮槽分组，顺序与 SHOP_CATEGORY_ORDER 一致（用于店铺分区滚动） */
export function getPetShopCatalogGrouped(petType) {
  const entries = getPetShopEntries(petType);
  const bySlot = new Map();
  for (const row of entries) {
    const slot = row.slot;
    if (!bySlot.has(slot)) bySlot.set(slot, []);
    bySlot.get(slot).push(row);
  }
  return SHOP_CATEGORY_ORDER.map(({ slot, label }) => ({
    slot,
    label,
    entries: bySlot.get(slot) ?? [],
  })).filter((g) => g.entries.length > 0);
}

function itemUnlockedRow(item, healingValue, level, streak) {
  if (!item.unlock) return true;
  const u = item.unlock;
  if (u.type === 'shop') return false;
  if (u.type === 'level') return level >= u.value;
  if (u.type === 'healing') return healingValue >= u.value;
  if (u.type === 'streak') return streak >= u.value;
  return false;
}

/** 根据当前数值计算「应解锁」的装扮 id 集合 */
export function computeUnlockedItemIds(healingValue, level, streak) {
  const set = new Set();
  for (const it of OUTFIT_ITEMS) {
    if (itemUnlockedRow(it, healingValue, level, streak)) set.add(it.id);
  }
  return Array.from(set);
}

/** 合并数据库里的解锁 + 计算解锁 + 旧数据映射，去重 */
export function mergeUnlockedItems(rawIds, healingValue, level, streak, legacySkins) {
  const set = new Set(computeUnlockedItemIds(healingValue, level, streak));
  if (Array.isArray(rawIds)) {
    for (const id of rawIds) {
      if (typeof id === 'string' && id) set.add(id);
    }
  }
  if (Array.isArray(legacySkins)) {
    for (const s of legacySkins) {
      const add = LEGACY_SKIN_TO_ITEMS[s];
      if (add) add.forEach((x) => set.add(x));
    }
  }
  return Array.from(set);
}

/** 萌宠等级：与 healing_value 联动（每 50 点约 1 级，上限 20） */
export function computePetLevel(healingValue) {
  const v = Math.max(0, Math.min(999, Number(healingValue) || 0));
  return clampPetLevel(1 + Math.floor(v / 50));
}

const LEVEL_MAX = 20;

export function clampPetLevel(lvl) {
  return Math.max(1, Math.min(LEVEL_MAX, lvl));
}

/** @deprecated 仅兼容旧逻辑名；按等级估算治愈值用于首装 */
export function unlockedSkinsForLevel(level) {
  const lv = clampPetLevel(level);
  const hv = Math.min(999, lv * 50);
  return computeUnlockedItemIds(hv, lv, 0);
}

export function isVentComfortMood(_moodTag) {
  return true;
}

export const PET_BUBBLE = {
  idle: [
    '今天也想陪陪你～',
    '慢慢来，我在这儿哦',
    '摸摸我，心情会好一点',
  ],
  happy: [
    '耶！和你一起超开心 ✨',
    '治愈值涨涨涨～爱你！',
    '转圈圈！今天也很棒呢',
  ],
  comfort: [
    '蹭蹭你…我在呢，不哭',
    '歪头）说出来会轻松一点吗',
    '我在这里哦，一起慢慢好起来',
  ],
  sad: [
    '呜呜…也想帮你分担一点',
    '抱抱，会好起来的',
    '陪你坐一会儿好不好',
  ],
};

export function randomBubble(mood) {
  const list = PET_BUBBLE[mood] || PET_BUBBLE.idle;
  return list[Math.floor(Math.random() * list.length)];
}

const defaultEquipped = () => ({});

export function defaultPetState() {
  return {
    pet_type: null,
    setup_complete: false,
    pet_level: 1,
    last_healing_sync: 128,
    equipped_items: defaultEquipped(),
    unlocked_items: ['outfit_onesie', 'scarf_soft', 'charm_dot'],
    check_in_streak: 0,
    last_check_in_date: null,
    /** @deprecated 本地旧存档 */
    equipped_skin: undefined,
    unlocked_skins: undefined,
  };
}

function parseJsonArray(val) {
  if (Array.isArray(val)) return val;
  if (typeof val === 'string') {
    try {
      const p = JSON.parse(val || '[]');
      return Array.isArray(p) ? p : [];
    } catch {
      return [];
    }
  }
  return [];
}

function parseEquipped(val) {
  if (val && typeof val === 'object' && !Array.isArray(val)) return { ...val };
  if (typeof val === 'string') {
    try {
      const p = JSON.parse(val || '{}');
      return typeof p === 'object' && p ? { ...p } : {};
    } catch {
      return {};
    }
  }
  return {};
}

export function normalizePetRow(row) {
  if (!row) return null;
  const legacySkins = parseJsonArray(row.unlocked_skins);
  const equippedLegacy = row.equipped_skin || 'default';
  let equipped = parseEquipped(row.equipped_items);
  if (!Object.keys(equipped).length && row.equipped_skin != null) {
    equipped = {};
    if (equippedLegacy === 'pastel') {
      equipped.outfit = 'outfit_macaron';
      equipped.scarf = 'scarf_soft';
    } else {
      equipped.outfit = 'outfit_onesie';
      equipped.scarf = 'scarf_soft';
      if (equippedLegacy === 'crown') equipped.hat = 'hat_beret';
      if (equippedLegacy === 'ribbon') equipped.scarf = 'scarf_stripe';
      if (equippedLegacy === 'star') equipped.charm = 'charm_dot';
      if (equippedLegacy === 'flower') equipped.charm = 'charm_clover';
    }
  }
  equipped = validateEquipped(
    new Set(mergeUnlockedItems(parseJsonArray(row.unlocked_items), row.last_healing_sync ?? 128, row.pet_level ?? 1, row.check_in_streak ?? 0, legacySkins)),
    equipped
  );

  const healing = row.last_healing_sync ?? 128;
  const level = row.pet_level ?? computePetLevel(healing);
  const streak = row.check_in_streak ?? 0;

  let rawUnlock = parseJsonArray(row.unlocked_items);
  if (!rawUnlock.length) rawUnlock = parseJsonArray(row.unlocked_skins);

  const unlocked_items = mergeUnlockedItems(rawUnlock, healing, level, streak, legacySkins);

  return {
    pet_type: row.pet_type,
    setup_complete: Boolean(row.setup_complete),
    pet_level: row.pet_level ?? 1,
    last_healing_sync: healing,
    equipped_items: equipped,
    unlocked_items,
    check_in_streak: streak,
    last_check_in_date: row.last_check_in_date ?? null,
  };
}

export function formatUnlockHint(item, { healingValue, level, streak }) {
  if (!item?.unlock) return '初始解锁';
  const u = item.unlock;
  if (u.type === 'shop') return '在萌宠店铺用治愈值购买后解锁';
  if (u.type === 'level') return `等级达到 Lv.${u.value}（当前 Lv.${level}）`;
  if (u.type === 'healing') return `治愈值 ≥ ${u.value}（当前 ${healingValue}）`;
  if (u.type === 'streak') return `连续打卡 ≥ ${u.value} 天（当前 ${streak}）`;
  return '完成任务解锁';
}

export function validateEquipped(unlockedSet, equipped) {
  const next = { ...equipped };
  for (const slot of Object.keys(next)) {
    const id = next[slot];
    if (!id) {
      delete next[slot];
      continue;
    }
    if (!unlockedSet.has(id)) delete next[slot];
    const meta = getOutfitItem(id);
    if (!meta || meta.slot !== slot) delete next[slot];
  }
  return next;
}
