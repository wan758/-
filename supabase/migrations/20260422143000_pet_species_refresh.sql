-- 萌宠形象迭代：统一为奶猫 / 柯基柴犬 / 小兔 / 海豹 / 云朵精灵
-- 兼容前一版 fox/panda 数据

ALTER TABLE public.pet_status DROP CONSTRAINT IF EXISTS pet_status_pet_type_check;

UPDATE public.pet_status SET pet_type = 'dog' WHERE pet_type = 'fox';
UPDATE public.pet_status SET pet_type = 'cat' WHERE pet_type = 'panda';

ALTER TABLE public.pet_status ADD CONSTRAINT pet_status_pet_type_check
  CHECK (pet_type IN ('cat', 'dog', 'rabbit', 'seal', 'cloud'));
