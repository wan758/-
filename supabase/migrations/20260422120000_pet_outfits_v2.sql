-- 萌宠养成的装扮系统：多部位装备 + 五类初始形象
-- 兼容旧版 cat/dog → rabbit/fox；新增 equipped_items / unlocked_items

ALTER TABLE public.pet_status DROP CONSTRAINT IF EXISTS pet_status_pet_type_check;

UPDATE public.pet_status SET pet_type = 'rabbit' WHERE pet_type = 'cat';
UPDATE public.pet_status SET pet_type = 'fox' WHERE pet_type = 'dog';

ALTER TABLE public.pet_status ADD CONSTRAINT pet_status_pet_type_check
  CHECK (pet_type IN ('rabbit', 'fox', 'panda', 'seal', 'cloud'));

ALTER TABLE public.pet_status
  ADD COLUMN IF NOT EXISTS equipped_items JSONB NOT NULL DEFAULT '{}'::jsonb;

ALTER TABLE public.pet_status
  ADD COLUMN IF NOT EXISTS unlocked_items JSONB NOT NULL DEFAULT '[]'::jsonb;

-- 从旧字段拷贝一版（应用层会把 legacy 装扮 id 映射成新道具 id）
UPDATE public.pet_status
SET unlocked_items = COALESCE(unlocked_skins, '[]'::jsonb)
WHERE jsonb_array_length(COALESCE(unlocked_items, '[]'::jsonb)) = 0
  AND unlocked_skins IS NOT NULL;

UPDATE public.pet_status
SET unlocked_items = '["outfit_onesie","scarf_soft","charm_dot"]'::jsonb
WHERE jsonb_array_length(COALESCE(unlocked_items, '[]'::jsonb)) = 0;

UPDATE public.pet_status
SET equipped_items = '{"outfit":"outfit_onesie","scarf":"scarf_soft"}'::jsonb
WHERE equipped_items = '{}'::jsonb OR equipped_items IS NULL;
