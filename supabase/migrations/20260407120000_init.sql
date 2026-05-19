--- 情绪垃圾桶 Pro — Supabase 初始化（PostgreSQL 15 + Auth）
-- 用户档案与 auth.users 一一对应；吐槽/治愈数据全部走 RLS

-- ============================================
-- 用户档案（与 Supabase Auth 用户 id 对齐）
-- ============================================
CREATE TABLE IF NOT EXISTS public.user_profiles (
    id UUID PRIMARY KEY REFERENCES auth.users (id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    display_name TEXT NOT NULL DEFAULT '匿名用户',
    avatar_url TEXT,
    healing_value INTEGER NOT NULL DEFAULT 128 CHECK (healing_value >= 0 AND healing_value <= 999),
    total_vent_count INTEGER NOT NULL DEFAULT 0,
    total_comfort_count INTEGER NOT NULL DEFAULT 0,
    total_relief_count INTEGER NOT NULL DEFAULT 0,
    metadata JSONB NOT NULL DEFAULT '{}'::jsonb
);

-- ============================================
-- 吐槽记录
-- ============================================
CREATE TABLE IF NOT EXISTS public.complaints (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES public.user_profiles (id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    content TEXT NOT NULL CHECK (char_length(content) >= 1 AND char_length(content) <= 2000),
    mood_tag TEXT CHECK (mood_tag IN ('委屈', '焦虑', 'emo', '烦躁', '失落', '难过')),
    is_anonymous BOOLEAN NOT NULL DEFAULT TRUE,
    comfort_count INTEGER NOT NULL DEFAULT 0,
    view_count INTEGER NOT NULL DEFAULT 0,
    is_deleted BOOLEAN NOT NULL DEFAULT FALSE,
    deleted_at TIMESTAMPTZ,
    metadata JSONB NOT NULL DEFAULT '{}'::jsonb
);

CREATE INDEX IF NOT EXISTS idx_complaints_user_id ON public.complaints (user_id);
CREATE INDEX IF NOT EXISTS idx_complaints_mood_tag ON public.complaints (mood_tag);
CREATE INDEX IF NOT EXISTS idx_complaints_created_at ON public.complaints (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_complaints_pool ON public.complaints (is_deleted) WHERE is_deleted = FALSE;

-- ============================================
-- 同频安慰记录
-- ============================================
CREATE TABLE IF NOT EXISTS public.comfort_records (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    complaint_id UUID NOT NULL REFERENCES public.complaints (id) ON DELETE CASCADE,
    comfort_user_id UUID REFERENCES public.user_profiles (id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    comfort_type TEXT CHECK (comfort_type IN ('我懂', '抱抱', '都会好的', '你不是一个人', '心疼')),
    metadata JSONB NOT NULL DEFAULT '{}'::jsonb
);

CREATE INDEX IF NOT EXISTS idx_comfort_complaint_id ON public.comfort_records (complaint_id);
CREATE INDEX IF NOT EXISTS idx_comfort_user_id ON public.comfort_records (comfort_user_id);

-- ============================================
-- 治愈流水（用于统计与审计）
-- ============================================
CREATE TABLE IF NOT EXISTS public.healing_records (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES public.user_profiles (id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    healing_type TEXT NOT NULL CHECK (healing_type IN ('vent', 'comfort', 'relief', 'daily')),
    healing_amount INTEGER NOT NULL CHECK (healing_amount > 0),
    related_id UUID,
    metadata JSONB NOT NULL DEFAULT '{}'::jsonb
);

CREATE INDEX IF NOT EXISTS idx_healing_user_id ON public.healing_records (user_id);
CREATE INDEX IF NOT EXISTS idx_healing_created_at ON public.healing_records (created_at DESC);

-- ============================================
-- 触发器：updated_at
-- ============================================
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
    NEW.updated_at := NOW();
    RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS update_user_profiles_updated_at ON public.user_profiles;
CREATE TRIGGER update_user_profiles_updated_at
    BEFORE UPDATE ON public.user_profiles
    FOR EACH ROW
    EXECUTE FUNCTION public.update_updated_at_column();

DROP TRIGGER IF EXISTS update_complaints_updated_at ON public.complaints;
CREATE TRIGGER update_complaints_updated_at
    BEFORE UPDATE ON public.complaints
    FOR EACH ROW
    EXECUTE FUNCTION public.update_updated_at_column();

-- ============================================
-- 触发器：吐槽条数统计
-- ============================================
CREATE OR REPLACE FUNCTION public.update_user_vent_count()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
    IF TG_OP = 'INSERT' THEN
        UPDATE public.user_profiles
        SET total_vent_count = total_vent_count + 1
        WHERE id = NEW.user_id;
    ELSIF TG_OP = 'DELETE' THEN
        UPDATE public.user_profiles
        SET total_vent_count = GREATEST(total_vent_count - 1, 0)
        WHERE id = OLD.user_id;
    END IF;
    RETURN NULL;
END;
$$;

DROP TRIGGER IF EXISTS update_vent_count_trigger ON public.complaints;
CREATE TRIGGER update_vent_count_trigger
    AFTER INSERT OR DELETE ON public.complaints
    FOR EACH ROW
    EXECUTE FUNCTION public.update_user_vent_count();

-- ============================================
-- 行级安全
-- ============================================
ALTER TABLE public.user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.complaints ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.comfort_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.healing_records ENABLE ROW LEVEL SECURITY;

-- user_profiles
DROP POLICY IF EXISTS "profiles_select_own" ON public.user_profiles;
CREATE POLICY "profiles_select_own" ON public.user_profiles
    FOR SELECT TO authenticated
    USING (id = auth.uid());

DROP POLICY IF EXISTS "profiles_insert_own" ON public.user_profiles;
CREATE POLICY "profiles_insert_own" ON public.user_profiles
    FOR INSERT TO authenticated
    WITH CHECK (id = auth.uid());

DROP POLICY IF EXISTS "profiles_update_own" ON public.user_profiles;
CREATE POLICY "profiles_update_own" ON public.user_profiles
    FOR UPDATE TO authenticated
    USING (id = auth.uid())
    WITH CHECK (id = auth.uid());

-- complaints：本人可读；社区池可读他人未删除内容
DROP POLICY IF EXISTS "complaints_select_own" ON public.complaints;
CREATE POLICY "complaints_select_own" ON public.complaints
    FOR SELECT TO authenticated
    USING (user_id = auth.uid() AND is_deleted = FALSE);

DROP POLICY IF EXISTS "complaints_select_community" ON public.complaints;
CREATE POLICY "complaints_select_community" ON public.complaints
    FOR SELECT TO authenticated
    USING (
        user_id IS DISTINCT FROM auth.uid()
        AND is_deleted = FALSE
    );

DROP POLICY IF EXISTS "complaints_insert_own" ON public.complaints;
CREATE POLICY "complaints_insert_own" ON public.complaints
    FOR INSERT TO authenticated
    WITH CHECK (user_id = auth.uid());

DROP POLICY IF EXISTS "complaints_update_own" ON public.complaints;
CREATE POLICY "complaints_update_own" ON public.complaints
    FOR UPDATE TO authenticated
    USING (user_id = auth.uid())
    WITH CHECK (user_id = auth.uid());

DROP POLICY IF EXISTS "complaints_delete_own" ON public.complaints;
CREATE POLICY "complaints_delete_own" ON public.complaints
    FOR DELETE TO authenticated
    USING (user_id = auth.uid());

-- comfort_records
DROP POLICY IF EXISTS "comfort_select_own_or_target" ON public.comfort_records;
CREATE POLICY "comfort_select_own_or_target" ON public.comfort_records
    FOR SELECT TO authenticated
    USING (
        comfort_user_id = auth.uid()
        OR EXISTS (
            SELECT 1 FROM public.complaints c
            WHERE c.id = complaint_id AND c.user_id = auth.uid()
        )
    );

DROP POLICY IF EXISTS "comfort_insert" ON public.comfort_records;
CREATE POLICY "comfort_insert" ON public.comfort_records
    FOR INSERT TO authenticated
    WITH CHECK (comfort_user_id = auth.uid());

-- healing_records
DROP POLICY IF EXISTS "healing_select_own" ON public.healing_records;
CREATE POLICY "healing_select_own" ON public.healing_records
    FOR SELECT TO authenticated
    USING (user_id = auth.uid());

DROP POLICY IF EXISTS "healing_insert_own" ON public.healing_records;
CREATE POLICY "healing_insert_own" ON public.healing_records
    FOR INSERT TO authenticated
    WITH CHECK (user_id = auth.uid());

-- ============================================
-- 视图：社区活跃吐槽（供后台/分析；客户端主要查 complaints）
-- ============================================
CREATE OR REPLACE VIEW public.active_complaints
WITH (security_invoker = true) AS
SELECT
    c.id,
    c.user_id,
    c.content,
    c.mood_tag,
    c.created_at,
    c.comfort_count,
    c.view_count,
    u.healing_value AS author_healing_value
FROM public.complaints c
LEFT JOIN public.user_profiles u ON c.user_id = u.id
WHERE c.is_deleted = FALSE
ORDER BY c.created_at DESC;