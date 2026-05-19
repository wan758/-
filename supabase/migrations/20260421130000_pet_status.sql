-- Q版萌宠陪伴：与用户档案 1:1，等级与解锁与 user_profiles.healing_value 逻辑同步（客户端写入快照）

CREATE TABLE IF NOT EXISTS public.pet_status (
    user_id UUID PRIMARY KEY REFERENCES public.user_profiles (id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    pet_type TEXT CHECK (pet_type IN ('cat', 'dog')),
    setup_complete BOOLEAN NOT NULL DEFAULT FALSE,

    pet_level INTEGER NOT NULL DEFAULT 1 CHECK (pet_level >= 1 AND pet_level <= 99),
    last_healing_sync INTEGER NOT NULL DEFAULT 128 CHECK (last_healing_sync >= 0 AND last_healing_sync <= 999),

    equipped_skin TEXT NOT NULL DEFAULT 'default',
    unlocked_skins JSONB NOT NULL DEFAULT '["default"]'::jsonb,

    check_in_streak INTEGER NOT NULL DEFAULT 0 CHECK (check_in_streak >= 0),
    last_check_in_date DATE,

    metadata JSONB NOT NULL DEFAULT '{}'::jsonb
);

CREATE INDEX IF NOT EXISTS idx_pet_status_level ON public.pet_status (pet_level);

ALTER TABLE public.pet_status ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "pet_select_own" ON public.pet_status;
CREATE POLICY "pet_select_own" ON public.pet_status
    FOR SELECT TO authenticated
    USING (user_id = auth.uid());

DROP POLICY IF EXISTS "pet_insert_own" ON public.pet_status;
CREATE POLICY "pet_insert_own" ON public.pet_status
    FOR INSERT TO authenticated
    WITH CHECK (user_id = auth.uid());

DROP POLICY IF EXISTS "pet_update_own" ON public.pet_status;
CREATE POLICY "pet_update_own" ON public.pet_status
    FOR UPDATE TO authenticated
    USING (user_id = auth.uid())
    WITH CHECK (user_id = auth.uid());

DROP POLICY IF EXISTS "pet_delete_own" ON public.pet_status;
CREATE POLICY "pet_delete_own" ON public.pet_status
    FOR DELETE TO authenticated
    USING (user_id = auth.uid());

DROP TRIGGER IF EXISTS update_pet_status_updated_at ON public.pet_status;
CREATE TRIGGER update_pet_status_updated_at
    BEFORE UPDATE ON public.pet_status
    FOR EACH ROW
    EXECUTE FUNCTION public.update_updated_at_column();
