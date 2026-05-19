import { useState, useEffect, useCallback, useRef } from 'react';
import {
  supabase,
  isSupabaseConfigured,
  isAnonymousUser,
  authService,
  complaintsService,
  healingService,
  petService,
} from '../lib/supabase';
import { getDailyEncouragement } from '../lib/healingApi';
import { STORAGE_KEYS } from '../constants';
import {
  defaultPetState,
  computePetLevel,
  mergeUnlockedItems,
  validateEquipped,
  getOutfitItem,
} from '../lib/petLogic';

function loadLocalComplaints() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.COMPLAINTS);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function loadLocalHealingValue() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.HEALING_VALUE);
    if (raw == null) return 128;
    const n = parseInt(raw, 10);
    return Number.isFinite(n) ? n : 128;
  } catch {
    return 128;
  }
}

function migrateLocalPet(parsed) {
  const base = { ...defaultPetState(), ...parsed };
  if (!base.setup_complete) return base;
  const hv = base.last_healing_sync ?? 128;
  const lvl = computePetLevel(hv);
  const streak = base.check_in_streak ?? 0;
  const legacySkins = Array.isArray(base.unlocked_skins) ? base.unlocked_skins : [];
  const u = mergeUnlockedItems(
    base.unlocked_items || [],
    hv,
    lvl,
    streak,
    legacySkins
  );
  base.unlocked_items = u;
  base.equipped_items = validateEquipped(
    new Set(u),
    base.equipped_items && typeof base.equipped_items === 'object' ? base.equipped_items : {}
  );
  return base;
}

function loadLocalPet() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.PET_STATUS);
    if (!raw) return defaultPetState();
    return migrateLocalPet(JSON.parse(raw));
  } catch {
    return defaultPetState();
  }
}

function saveLocalPet(p) {
  try {
    localStorage.setItem(STORAGE_KEYS.PET_STATUS, JSON.stringify(p));
  } catch (e) {
    console.warn('saveLocalPet', e);
  }
}

export function useHealingData() {
  const [userId, setUserId] = useState(null);
  const [authUser, setAuthUser] = useState(null);
  const [complaints, setComplaints] = useState([]);
  const [healingValue, setHealingValue] = useState(128);
  const [petStatus, setPetStatus] = useState(() => defaultPetState());
  const [dailyEncouragement, setDailyEncouragement] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isOnline, setIsOnline] = useState(false);
  const didPetDailyRef = useRef(false);
  const healingRef = useRef(128);
  const petStatusRef = useRef(defaultPetState());

  useEffect(() => {
    healingRef.current = healingValue;
  }, [healingValue]);

  useEffect(() => {
    petStatusRef.current = petStatus;
  }, [petStatus]);

  const persistLocal = useCallback((nextComplaints, nextValue) => {
    try {
      localStorage.setItem(STORAGE_KEYS.COMPLAINTS, JSON.stringify(nextComplaints));
      localStorage.setItem(STORAGE_KEYS.HEALING_VALUE, String(nextValue));
    } catch (e) {
      console.error('persistLocal failed', e);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;

    function applyLocalFallback() {
      if (cancelled) return;
      setComplaints(loadLocalComplaints());
      setHealingValue(loadLocalHealingValue());
      setPetStatus(loadLocalPet());
      setIsOnline(false);
    }

    async function init() {
      const encouragement = await getDailyEncouragement();
      if (!cancelled) setDailyEncouragement(encouragement);

      if (!isSupabaseConfigured || !supabase) {
        if (!cancelled) {
          setComplaints(loadLocalComplaints());
          const hv = loadLocalHealingValue();
          setHealingValue(hv);
          setPetStatus(loadLocalPet());
          setIsOnline(false);
          setIsLoading(false);
        }
        return;
      }

      try {
        await authService.ensureSession();
        await authService.ensureProfile();

        const {
          data: { user },
        } = await supabase.auth.getUser();
        if (!user) {
          applyLocalFallback();
          return;
        }

        if (!cancelled) {
          setUserId(user.id);
          setAuthUser(user);
          setIsOnline(true);
        }

        const [complaintsData, value] = await Promise.all([
          complaintsService.getMyComplaints(),
          healingService.getHealingValue(),
        ]);

        if (!cancelled) {
          setComplaints(complaintsData);
          setHealingValue(value);
          persistLocal(complaintsData, value);
        }

        if (!cancelled) {
          try {
            const pet = await petService.getStatus();
            if (pet) setPetStatus(pet);
            else setPetStatus(defaultPetState());
          } catch {
            if (!cancelled) setPetStatus(defaultPetState());
          }
        }
      } catch (e) {
        console.warn('Supabase unavailable, using local storage', e);
        applyLocalFallback();
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    }

    init();
    
    // 强制超时，防止加载状态卡死
    const timeoutId = setTimeout(() => {
      if (!cancelled) setIsLoading(false);
    }, 5000);

    return () => {
      cancelled = true;
      clearTimeout(timeoutId);
    };
  }, [persistLocal]);

  useEffect(() => {
    if (isLoading) return;
    persistLocal(complaints, healingValue);
  }, [complaints, healingValue, isLoading, persistLocal]);

  useEffect(() => {
    if (isLoading || !petStatus?.setup_complete) return;
    const lvl = computePetLevel(healingValue);
    setPetStatus((prev) => {
      if (!prev?.setup_complete) return prev;
      const streak = prev.check_in_streak ?? 0;
      const unlocked = mergeUnlockedItems(
        prev.unlocked_items || [],
        healingValue,
        lvl,
        streak,
        []
      );
      const equipped = validateEquipped(new Set(unlocked), prev.equipped_items || {});
      if (
        prev.pet_level === lvl &&
        prev.last_healing_sync === healingValue &&
        JSON.stringify(prev.unlocked_items) === JSON.stringify(unlocked) &&
        JSON.stringify(prev.equipped_items) === JSON.stringify(equipped)
      ) {
        return prev;
      }
      return {
        ...prev,
        pet_level: lvl,
        unlocked_items: unlocked,
        equipped_items: equipped,
        last_healing_sync: healingValue,
      };
    });
  }, [healingValue, isLoading, petStatus?.setup_complete]);

  useEffect(() => {
    if (isLoading || !petStatus?.setup_complete) return;
    const id = setTimeout(() => {
      if (isSupabaseConfigured && supabase && isOnline) {
        petService.syncFromHealing(healingValue).catch(() => {});
      }
    }, 400);
    return () => clearTimeout(id);
  }, [healingValue, isLoading, petStatus?.setup_complete, isOnline]);

  useEffect(() => {
    if (!petStatus?.setup_complete || isOnline) return;
    saveLocalPet(petStatus);
  }, [petStatus, isOnline]);

  useEffect(() => {
    if (
      isLoading ||
      !petStatus?.setup_complete ||
      !isOnline ||
      !isSupabaseConfigured ||
      didPetDailyRef.current
    ) {
      return;
    }
    didPetDailyRef.current = true;
    let cancelled = false;
    petService
      .dailyCheckIn()
      .then(() => petService.getStatus())
      .then((p) => {
        if (!cancelled && p) setPetStatus(p);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [isLoading, petStatus?.setup_complete, isOnline]);

  const addHealingPoints = useCallback(
    async (amount, healingType = 'daily') => {
      if (isOnline && isSupabaseConfigured) {
        try {
          await healingService.addHealingValue(amount, healingType);
        } catch (e) {
          console.warn('addHealingPoints remote failed', e);
        }
      }
      setHealingValue((v) => {
        const next = Math.min(v + amount, 999);
        try {
          localStorage.setItem(STORAGE_KEYS.HEALING_VALUE, String(next));
        } catch (e) {
          console.warn('save healing value failed', e);
        }
        return next;
      });
      // 增加提示，方便用户知道积分变了
      console.log(`治愈值增加: ${amount}`);
    },
    [isOnline]
  );

  const addComplaint = useCallback(
    async (content, moodTag) => {
      const localItem = {
        id: `local-${Date.now()}`,
        content,
        moodTag,
        createdAt: new Date().toISOString(),
      };

      if (isOnline && isSupabaseConfigured) {
        try {
          const created = await complaintsService.create({ content, moodTag });
          await addHealingPoints(10, 'vent');
          setComplaints((prev) => [created, ...prev]);
          return created;
        } catch (e) {
          console.warn('Remote vent failed, using local', e);
        }
      }

      setComplaints((prev) => {
        const next = [localItem, ...prev];
        try {
          localStorage.setItem(STORAGE_KEYS.COMPLAINTS, JSON.stringify(next));
        } catch (e) {
          console.error('save complaints failed', e);
        }
        return next;
      });
      await addHealingPoints(10, 'vent');
      return localItem;
    },
    [isOnline, addHealingPoints]
  );

  const deleteComplaint = useCallback(
    async (id) => {
      if (isOnline && isSupabaseConfigured) {
        try {
          await complaintsService.delete(id);
        } catch (e) {
          console.error('deleteComplaint remote', e);
        }
      }
      setComplaints((prev) => prev.filter((c) => c.id !== id));
    },
    [isOnline]
  );

  const clearAllData = useCallback(async () => {
    if (isOnline && isSupabaseConfigured) {
      try {
        await complaintsService.deleteAllMine();
        await healingService.resetHealingValue();
        await petService.resetAfterDataClear();
      } catch (e) {
        console.error('clearAllData remote', e);
      }
    }
    setComplaints([]);
    setHealingValue(128);
    try {
      localStorage.removeItem(STORAGE_KEYS.COMPLAINTS);
      localStorage.removeItem(STORAGE_KEYS.HEALING_VALUE);
    } catch (e) {
      console.warn('clearAllData local failed', e);
    }
    setPetStatus((prev) => {
      if (!prev?.setup_complete) return prev;
      const u = mergeUnlockedItems([], 128, 1, 0, []);
      const next = {
        ...prev,
        pet_level: 1,
        last_healing_sync: 128,
        equipped_items: {},
        unlocked_items: u,
        check_in_streak: 0,
        last_check_in_date: null,
      };
      if (!isOnline) saveLocalPet(next);
      return next;
    });
  }, [isOnline]);

  const fetchRandomComplaintForComfort = useCallback(async () => {
    if (isOnline && isSupabaseConfigured) {
      try {
        const remote = await complaintsService.getRandomComplaintForComfort();
        if (remote) return remote;
      } catch (e) {
        console.warn('fetchRandomComplaintForComfort', e);
      }
    }
    if (complaints.length > 0) {
      return complaints[Math.floor(Math.random() * complaints.length)];
    }
    return null;
  }, [isOnline, complaints]);

  const refreshEncouragement = useCallback(async () => {
    const encouragement = await getDailyEncouragement();
    setDailyEncouragement(encouragement);
  }, []);

  const refreshSessionData = useCallback(async () => {
    if (!isSupabaseConfigured || !supabase) return;
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      setAuthUser(user ?? null);
      if (!user) {
        setIsOnline(false);
        return;
      }
      await authService.ensureProfile();
      const [complaintsData, value] = await Promise.all([
        complaintsService.getMyComplaints(),
        healingService.getHealingValue(),
      ]);
      setUserId(user.id);
      setIsOnline(true);
      setComplaints(complaintsData);
      setHealingValue(value);
      persistLocal(complaintsData, value);
      try {
        const p = await petService.getStatus();
        if (p) setPetStatus(p);
      } catch {
        /* ignore */
      }
    } catch (e) {
      console.warn('refreshSessionData', e);
    }
  }, [persistLocal]);

  const signOutUser = useCallback(async () => {
    if (!isSupabaseConfigured || !supabase) return;
    try {
      await authService.signOut();
      await authService.ensureSession();
      await authService.ensureProfile();
      const {
        data: { user },
      } = await supabase.auth.getUser();
      setAuthUser(user ?? null);
      if (!user) {
        setIsOnline(false);
        return;
      }
      const [complaintsData, value] = await Promise.all([
        complaintsService.getMyComplaints(),
        healingService.getHealingValue(),
      ]);
      setUserId(user.id);
      setIsOnline(true);
      setComplaints(complaintsData);
      setHealingValue(value);
      persistLocal(complaintsData, value);
      try {
        const p = await petService.getStatus();
        if (p) setPetStatus(p);
        else setPetStatus(defaultPetState());
      } catch {
        setPetStatus(defaultPetState());
      }
      didPetDailyRef.current = false;
    } catch (e) {
      console.warn('signOutUser', e);
    }
  }, [persistLocal]);

  const adoptPet = useCallback(
    async (petType) => {
      const hv = loadLocalHealingValue();
      const lvl = computePetLevel(hv);
      const unlocked = mergeUnlockedItems([], hv, lvl, 0, []);
      const equipped = validateEquipped(new Set(unlocked), {});
      const next = {
        ...defaultPetState(),
        pet_type: petType,
        setup_complete: true,
        pet_level: lvl,
        last_healing_sync: hv,
        unlocked_items: unlocked,
        equipped_items: equipped,
      };

      if (isSupabaseConfigured && supabase && isOnline) {
        try {
          const p = await petService.adoptPet(petType);
          setPetStatus(p);
          saveLocalPet(p);
          return p;
        } catch (e) {
          console.warn('Remote adopt failed, falling back to local', e);
        }
      }
      
      setPetStatus(next);
      saveLocalPet(next);
      return next;
    },
    [isOnline]
  );

  const equipPetItem = useCallback(
    (slot, itemId) => {
      const prev = petStatusRef.current;
      if (!prev?.setup_complete) return;
      const unlocked = new Set(prev.unlocked_items || []);
      if (itemId != null && !unlocked.has(itemId)) return;
      if (itemId != null) {
        const meta = getOutfitItem(itemId);
        if (!meta || meta.slot !== slot) return;
      }
      const draft = { ...(prev.equipped_items || {}) };
      if (itemId == null || itemId === '') delete draft[slot];
      else draft[slot] = itemId;
      const nextEquipped = validateEquipped(unlocked, draft);
      const next = { ...prev, equipped_items: nextEquipped };
      petStatusRef.current = next;
      setPetStatus(next);
      if (!isOnline) saveLocalPet(next);
      if (isSupabaseConfigured && isOnline) {
        void petService.updateEquippedItems(nextEquipped, prev.unlocked_items || []);
      }
    },
    [isOnline]
  );

  const clearPetOutfits = useCallback(() => {
    setPetStatus((prev) => {
      if (!prev?.setup_complete) return prev;
      const next = { ...prev, equipped_items: {} };
      if (!isOnline) saveLocalPet(next);
      if (isSupabaseConfigured && isOnline) {
        void petService.updateEquippedItems({}, prev.unlocked_items || []);
      }
      return next;
    });
  }, [isOnline]);

  const purchasePetOutfitWithHealing = useCallback(
    async (itemId, cost) => {
      const meta = getOutfitItem(itemId);
      if (!meta || cost <= 0) return { ok: false, reason: 'invalid' };

      const prev = petStatusRef.current;
      if (!prev?.setup_complete) return { ok: false, reason: 'no_pet' };
      const unlocked = new Set(prev.unlocked_items || []);
      if (unlocked.has(itemId)) return { ok: false, reason: 'owned' };
      const hv = healingRef.current;
      if (hv < cost) return { ok: false, reason: 'low' };

      const nextH = hv - cost;
      healingRef.current = nextH;
      const lvl = computePetLevel(nextH);
      const streak = prev.check_in_streak ?? 0;
      const merged = mergeUnlockedItems([...unlocked, itemId], nextH, lvl, streak, []);
      const nextEquipped = validateEquipped(new Set(merged), prev.equipped_items || {});
      const next = {
        ...prev,
        unlocked_items: merged,
        equipped_items: nextEquipped,
        last_healing_sync: nextH,
        pet_level: lvl,
      };
      petStatusRef.current = next;
      setPetStatus(next);
      if (!isOnline) saveLocalPet(next);

      setHealingValue(nextH);
      try {
        localStorage.setItem(STORAGE_KEYS.HEALING_VALUE, String(nextH));
      } catch (e) {
        console.warn('save healing after purchase', e);
      }
      persistLocal(complaints, nextH);

      if (isSupabaseConfigured && isOnline) {
        try {
          await healingService.addHealingValue(-cost, 'outfit_shop');
          await petService.updateUnlockedAndSync({
            unlocked_items: next.unlocked_items,
            last_healing_sync: nextH,
            pet_level: next.pet_level,
            equipped_items: next.equipped_items,
          });
        } catch (e) {
          console.warn('purchasePetOutfitWithHealing remote', e);
        }
      }

      return { ok: true };
    },
    [complaints, isOnline, persistLocal]
  );

  const isAuthAnonymous = authUser ? isAnonymousUser(authUser) : true;

  return {
    userId,
    authUser,
    isAuthAnonymous,
    complaints,
    healingValue,
    petStatus,
    adoptPet,
    equipPetItem,
    clearPetOutfits,
    purchasePetOutfitWithHealing,
    dailyEncouragement,
    isLoading,
    isOnline,
    addComplaint,
    deleteComplaint,
    clearAllData,
    addHealingPoints,
    fetchRandomComplaintForComfort,
    refreshEncouragement,
    refreshSessionData,
    signOutUser,
  };
}

export function useTheme() {
  const [theme, setTheme] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.THEME);
      return stored || 'light';
    } catch {
      return 'light';
    }
  });

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const newTheme = prev === 'light' ? 'dark' : 'light';
      try {
        localStorage.setItem(STORAGE_KEYS.THEME, newTheme);
      } catch (e) {
        console.warn('save theme failed', e);
      }
      return newTheme;
    });
  }, []);

  return { theme, setTheme, toggleTheme, isDark: theme === 'dark' };
}

export function useSound() {
  const [soundEnabled, setSoundEnabled] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.SOUND);
      return stored !== 'false';
    } catch {
      return true;
    }
  });

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(STORAGE_KEYS.SOUND, String(next));
      } catch (e) {
        console.warn('save sound failed', e);
      }
      return next;
    });
  }, []);

  const playSound = useCallback(
    (type) => {
      if (!soundEnabled) return;
      console.log(`Playing sound: ${type}`);
    },
    [soundEnabled]
  );

  return { soundEnabled, toggleSound, playSound };
}
