import { createClient } from '@supabase/supabase-js';
import {
  computePetLevel,
  normalizePetRow,
  mergeUnlockedItems,
  validateEquipped,
} from './petLogic';

const url = import.meta.env.VITE_SUPABASE_URL;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(url && anonKey);

export const supabase = isSupabaseConfigured
  ? createClient(url, anonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    })
  : null;

/** 与 Supabase 控制台「Anonymous sign-ins」一致：关则不要请求 /signup，避免控制台 422 */
const ANONYMOUS_DISABLED_KEY = 'healing_supabase_anonymous_disabled';

function isAnonymousSignInDisabledByEnv() {
  return import.meta.env.VITE_SUPABASE_ANONYMOUS === 'false';
}

function isAnonymousSignInDisabledCached() {
  try {
    return sessionStorage.getItem(ANONYMOUS_DISABLED_KEY) === '1';
  } catch {
    return false;
  }
}

function rememberAnonymousSignInDisabled() {
  try {
    sessionStorage.setItem(ANONYMOUS_DISABLED_KEY, '1');
  } catch {
    /* ignore */
  }
}

function shouldAttemptAnonymousSignIn() {
  if (isAnonymousSignInDisabledByEnv()) return false;
  if (isAnonymousSignInDisabledCached()) return false;
  return true;
}

function isAnonymousDisabledError(error) {
  if (!error) return false;
  const status = error.status ?? error.code;
  if (status === 422) return true;
  const msg = String(error.message || '').toLowerCase();
  return (
    msg.includes('anonymous sign-ins are disabled') ||
    msg.includes('anonymous signups are disabled')
  );
}

export function mapComplaintRow(row) {
  if (!row) return null;
  return {
    id: row.id,
    content: row.content,
    moodTag: row.mood_tag,
    createdAt: row.created_at,
  };
}

async function getSessionUser() {
  if (!supabase) return null;
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return user;
}

/** 是否为匿名会话（未绑定邮箱） */
export function isAnonymousUser(user) {
  if (!user) return true;
  if (user.is_anonymous === true) return true;
  if (user.app_metadata?.provider === 'anonymous') return true;
  return !user.email;
}

export const authService = {
  async ensureSession() {
    if (!supabase) return null;
    const {
      data: { session },
    } = await supabase.auth.getSession();
    if (session?.user) return session.user;
    if (!shouldAttemptAnonymousSignIn()) return null;
    const { data, error } = await supabase.auth.signInAnonymously();
    if (error) {
      if (isAnonymousDisabledError(error)) {
        rememberAnonymousSignInDisabled();
        return null;
      }
      throw error;
    }
    return data.user ?? null;
  },

  async getCurrentUser() {
    return getSessionUser();
  },

  async signOut() {
    if (!supabase) return;
    await supabase.auth.signOut();
  },

  async ensureProfile() {
    if (!supabase) return;
    const user = await getSessionUser();
    if (!user) return;

    const { data: existing, error: selErr } = await supabase
      .from('user_profiles')
      .select('id')
      .eq('id', user.id)
      .maybeSingle();

    if (selErr) throw selErr;
    if (existing) return;

    const { error: insErr } = await supabase.from('user_profiles').insert({
      id: user.id,
      display_name: '匿名用户',
    });
    if (insErr) throw insErr;
  },

  onAuthStateChange(callback) {
    if (!supabase) {
      return { data: { subscription: { unsubscribe: () => {} } } };
    }
    return supabase.auth.onAuthStateChange(callback);
  },

  async signInWithEmail(email, password) {
    if (!supabase) throw new Error('Supabase not configured');
    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    if (error) throw error;
    await authService.ensureProfile();
    return data.user;
  },

  async signUpWithEmail(email, password) {
    if (!supabase) throw new Error('Supabase not configured');
    const { data, error } = await supabase.auth.signUp({
      email: email.trim(),
      password,
    });
    if (error) throw error;
    if (data.user) await authService.ensureProfile();
    return data;
  },

  async resetPasswordForEmail(email) {
    if (!supabase) throw new Error('Supabase not configured');
    const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
      redirectTo: typeof window !== 'undefined' ? `${window.location.origin}/` : undefined,
    });
    if (error) throw error;
  },
};

export const complaintsService = {
  async create({ content, moodTag }) {
    if (!supabase) throw new Error('Supabase not configured');
    const user = await getSessionUser();
    if (!user) throw new Error('Not authenticated');

    const { data, error } = await supabase
      .from('complaints')
      .insert({
        content,
        mood_tag: moodTag,
        user_id: user.id,
        is_anonymous: true,
      })
      .select('id, content, mood_tag, created_at')
      .single();

    if (error) throw error;
    return mapComplaintRow(data);
  },

  async getMyComplaints() {
    if (!supabase) return [];
    const user = await getSessionUser();
    if (!user) return [];

    const { data, error } = await supabase
      .from('complaints')
      .select('id, content, mood_tag, created_at')
      .eq('user_id', user.id)
      .eq('is_deleted', false)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return (data || []).map(mapComplaintRow);
  },

  async delete(id) {
    if (!supabase) return;
    const { error } = await supabase.from('complaints').delete().eq('id', id);
    if (error) throw error;
  },

  async deleteAllMine() {
    if (!supabase) return;
    const user = await getSessionUser();
    if (!user) return;
    const { error } = await supabase.from('complaints').delete().eq('user_id', user.id);
    if (error) throw error;
  },

  /** 同频安慰：随机一条「他人」未删除吐槽 */
  async getRandomComplaintForComfort() {
    if (!supabase) return null;
    const user = await getSessionUser();
    if (!user) return null;

    const { data, error } = await supabase
      .from('complaints')
      .select('id, content, mood_tag, created_at')
      .neq('user_id', user.id)
      .eq('is_deleted', false)
      .limit(100);

    if (error) throw error;
    if (!data?.length) return null;
    const row = data[Math.floor(Math.random() * data.length)];
    return mapComplaintRow(row);
  },
};

export const healingService = {
  async getHealingValue() {
    if (!supabase) return 128;
    const user = await getSessionUser();
    if (!user) return 128;

    const { data, error } = await supabase
      .from('user_profiles')
      .select('healing_value')
      .eq('id', user.id)
      .maybeSingle();

    if (error) throw error;
    return data?.healing_value ?? 128;
  },

  async addHealingValue(amount, healingType = 'daily') {
    if (!supabase) return;
    const user = await getSessionUser();
    if (!user) return;

    const { data: profile, error: pErr } = await supabase
      .from('user_profiles')
      .select('healing_value')
      .eq('id', user.id)
      .single();

    if (pErr) throw pErr;

    const raw = (profile?.healing_value ?? 0) + amount;
    const next = Math.max(0, Math.min(999, raw));

    const { error: uErr } = await supabase
      .from('user_profiles')
      .update({ healing_value: next })
      .eq('id', user.id);

    if (uErr) throw uErr;

    const { error: rErr } = await supabase.from('healing_records').insert({
      user_id: user.id,
      healing_type: healingType,
      healing_amount: amount,
    });

    if (rErr) throw rErr;
  },

  async resetHealingValue() {
    if (!supabase) return;
    const user = await getSessionUser();
    if (!user) return;

    const { error } = await supabase
      .from('user_profiles')
      .update({ healing_value: 128 })
      .eq('id', user.id);

    if (error) throw error;
  },
};

export const petService = {
  async getStatus() {
    if (!supabase) return null;
    const user = await getSessionUser();
    if (!user) return null;
    const { data, error } = await supabase
      .from('pet_status')
      .select('*')
      .eq('user_id', user.id)
      .maybeSingle();
    if (error) throw error;
    return data ? normalizePetRow(data) : null;
  },

  async adoptPet(petType) {
    if (!supabase) throw new Error('Supabase not configured');
    const user = await getSessionUser();
    if (!user) throw new Error('Not authenticated');
    const healing = await healingService.getHealingValue();
    const level = computePetLevel(healing);
    const unlocked = mergeUnlockedItems([], healing, level, 0, []);
    const equipped = {};
    const row = {
      user_id: user.id,
      pet_type: petType,
      setup_complete: true,
      pet_level: level,
      last_healing_sync: healing,
      equipped_items: equipped,
      unlocked_items: unlocked,
    };
    const { error } = await supabase.from('pet_status').upsert(row, {
      onConflict: 'user_id',
    });
    if (error) throw error;
    return normalizePetRow({ ...row, unlocked_items: unlocked });
  },

  async syncFromHealing(healingValue) {
    if (!supabase) return;
    const user = await getSessionUser();
    if (!user) return;
    const { data: pet, error: selErr } = await supabase
      .from('pet_status')
      .select('check_in_streak, unlocked_items, unlocked_skins')
      .eq('user_id', user.id)
      .maybeSingle();
    if (selErr) throw selErr;
    if (!pet) return;
    const level = computePetLevel(healingValue);
    const streak = pet.check_in_streak ?? 0;
    const legacy = pet.unlocked_skins;
    let rawArr = [];
    try {
      const raw = pet.unlocked_items;
      if (Array.isArray(raw)) rawArr = raw;
      else if (typeof raw === 'string') rawArr = JSON.parse(raw || '[]');
    } catch {
      rawArr = [];
    }
    const unlocked = mergeUnlockedItems(
      rawArr,
      healingValue,
      level,
      streak,
      Array.isArray(legacy) ? legacy : []
    );
    await supabase
      .from('pet_status')
      .update({
        pet_level: level,
        last_healing_sync: healingValue,
        unlocked_items: unlocked,
      })
      .eq('user_id', user.id);
  },

  async dailyCheckIn() {
    if (!supabase) return null;
    const user = await getSessionUser();
    if (!user) return null;
    const today = new Date().toISOString().slice(0, 10);
    const { data: cur, error: e1 } = await supabase
      .from('pet_status')
      .select('check_in_streak, last_check_in_date')
      .eq('user_id', user.id)
      .maybeSingle();
    if (e1) throw e1;
    if (!cur) return null;
    if (cur.last_check_in_date === today) {
      return { streak: cur.check_in_streak || 0, already: true };
    }
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yStr = yesterday.toISOString().slice(0, 10);
    const prev = cur.last_check_in_date;
    let streak = 1;
    if (prev === yStr) streak = (cur.check_in_streak || 0) + 1;

    await supabase
      .from('pet_status')
      .update({
        check_in_streak: streak,
        last_check_in_date: today,
      })
      .eq('user_id', user.id);
    return { streak, already: false };
  },

  async updateUnlockedAndSync({
    unlocked_items,
    last_healing_sync,
    pet_level,
    equipped_items,
  }) {
    if (!supabase) return;
    const user = await getSessionUser();
    if (!user) return;
    await supabase
      .from('pet_status')
      .update({
        unlocked_items,
        last_healing_sync,
        pet_level,
        equipped_items,
      })
      .eq('user_id', user.id);
  },

  async updateEquippedItems(equippedItems, unlockedItems) {
    if (!supabase) return;
    const user = await getSessionUser();
    if (!user) return;
    const unlocked = new Set(
      Array.isArray(unlockedItems) ? unlockedItems : []
    );
    const validated = validateEquipped(unlocked, equippedItems);
    await supabase
      .from('pet_status')
      .update({ equipped_items: validated })
      .eq('user_id', user.id);
  },

  async resetAfterDataClear() {
    if (!supabase) return;
    const user = await getSessionUser();
    if (!user) return;
    await supabase
      .from('pet_status')
      .update({
        pet_level: 1,
        last_healing_sync: 128,
        equipped_items: {},
        unlocked_items: mergeUnlockedItems([], 128, 1, 0, []),
        check_in_streak: 0,
        last_check_in_date: null,
      })
      .eq('user_id', user.id);
  },
};
// 把这行（或类似的匿名登录代码）注释掉
// await supabase.auth.signInAnonymously();
