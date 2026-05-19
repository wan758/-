import React from 'react';
import { getOutfitItem } from '../../lib/petLogic';

const ANCHOR_BY_TYPE = {
  cat: {
    hat: '-top-2 left-1/2 -translate-x-1/2',
    glasses: 'top-[36%] left-1/2 -translate-x-1/2',
    scarf: 'top-[62%] left-1/2 -translate-x-1/2',
    outfit: 'top-[78%] left-1/2 -translate-x-1/2',
    bag: 'top-[45%] -right-2',
    charm: 'top-[30%] -left-2',
  },
  dog: {
    hat: '-top-1 left-1/2 -translate-x-1/2',
    glasses: 'top-[37%] left-1/2 -translate-x-1/2',
    scarf: 'top-[63%] left-1/2 -translate-x-1/2',
    outfit: 'top-[79%] left-1/2 -translate-x-1/2',
    bag: 'top-[46%] -right-2',
    charm: 'top-[31%] -left-2',
  },
  rabbit: {
    hat: '-top-3 left-1/2 -translate-x-1/2',
    glasses: 'top-[35%] left-1/2 -translate-x-1/2',
    scarf: 'top-[61%] left-1/2 -translate-x-1/2',
    outfit: 'top-[77%] left-1/2 -translate-x-1/2',
    bag: 'top-[43%] -right-2',
    charm: 'top-[28%] -left-2',
  },
  seal: {
    hat: '-top-1 left-1/2 -translate-x-1/2',
    glasses: 'top-[38%] left-1/2 -translate-x-1/2',
    scarf: 'top-[64%] left-1/2 -translate-x-1/2',
    outfit: 'top-[80%] left-1/2 -translate-x-1/2',
    bag: 'top-[49%] -right-1',
    charm: 'top-[34%] -left-1',
  },
  cloud: {
    hat: '-top-2 left-1/2 -translate-x-1/2',
    glasses: 'top-[39%] left-1/2 -translate-x-1/2',
    scarf: 'top-[65%] left-1/2 -translate-x-1/2',
    outfit: 'top-[81%] left-1/2 -translate-x-1/2',
    bag: 'top-[50%] -right-1',
    charm: 'top-[34%] -left-1',
  },
};

export default function PetOutfitDecor({ equipped, compact, petType = 'cat' }) {
  const scale = compact ? 0.9 : 1;
  const wrap = 'absolute pointer-events-none';
  const pos = ANCHOR_BY_TYPE[petType] || ANCHOR_BY_TYPE.cat;
  return (
    <>
      {equipped?.hat && (
        <div className={`${wrap} ${pos.hat} z-20`}>
          <div style={{ transform: `scale(${scale})` }}>
            <HatWear itemId={equipped.hat} />
          </div>
        </div>
      )}
      {equipped?.glasses && (
        <div className={`${wrap} ${pos.glasses} z-20`}>
          <div style={{ transform: `scale(${scale})` }}>
            <GlassesWear itemId={equipped.glasses} />
          </div>
        </div>
      )}
      {equipped?.scarf && (
        <div className={`${wrap} ${pos.scarf} z-[12]`}>
          <div style={{ transform: `scale(${scale})` }}>
            <ScarfWear itemId={equipped.scarf} />
          </div>
        </div>
      )}
      {equipped?.outfit && (
        <div className={`${wrap} ${pos.outfit} z-[7] opacity-95`}>
          <div style={{ transform: `scale(${scale})` }}>
            <OutfitWear itemId={equipped.outfit} petType={petType} />
          </div>
        </div>
      )}
      {equipped?.bag && (
        <div className={`${wrap} ${pos.bag} z-20`}>
          <div style={{ transform: `scale(${scale})` }}>
            <BagWear itemId={equipped.bag} />
          </div>
        </div>
      )}
      {equipped?.charm && (
        <div className={`${wrap} ${pos.charm} z-20`}>
          <div style={{ transform: `scale(${scale})` }}>
            <CharmWear itemId={equipped.charm} />
          </div>
        </div>
      )}
    </>
  );
}

function HatWear({ itemId }) {
  const top =
    itemId === 'hat_party'
      ? 'linear-gradient(180deg,#ffe8b6,#ffc68a)'
      : itemId === 'hat_beret'
        ? 'linear-gradient(180deg,#ffd5e8,#ffbad7)'
        : 'linear-gradient(180deg,#ffe8c8,#f6c68f)';
  return (
    <div className="relative w-8 h-6">
      <div className="absolute left-1/2 -translate-x-1/2 top-0 w-5 h-4 rounded-full border border-white/70" style={{ background: top }} />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-2 rounded-full bg-[#fff4dd] border border-white/70" />
    </div>
  );
}

function GlassesWear({ itemId }) {
  const c =
    itemId === 'glass_sun' ? '#9c7f63' : itemId === 'glass_star' ? '#b8893c' : '#7e6c5b';
  return (
    <div className="relative w-8 h-4">
      <div className="absolute left-0 top-0 w-3.5 h-3.5 rounded-full border-2" style={{ borderColor: c, background: 'rgba(255,255,255,0.35)' }} />
      <div className="absolute right-0 top-0 w-3.5 h-3.5 rounded-full border-2" style={{ borderColor: c, background: 'rgba(255,255,255,0.35)' }} />
      <div className="absolute left-1/2 -translate-x-1/2 top-1.5 w-2 h-[2px] rounded-full" style={{ background: c }} />
    </div>
  );
}

function ScarfWear({ itemId }) {
  const bg =
    itemId === 'scarf_knit'
      ? 'linear-gradient(90deg,#d8f3e6,#b9e8d1)'
      : itemId === 'scarf_stripe'
        ? 'linear-gradient(90deg,#ffe9c8,#ffd6a7)'
        : 'linear-gradient(90deg,#ffe1ef,#ffd1e4)';
  return (
    <div className="relative w-14 h-8">
      <div className="absolute top-1 left-1 right-1 h-4 rounded-[999px] border border-white/75 shadow-[0_2px_4px_rgba(140,116,92,.18)]" style={{ background: bg }} />
      <div className="absolute left-8 top-4 w-3 h-4 rounded-b-[8px] border border-white/75" style={{ background: bg }} />
      <div className="absolute left-4 top-4 w-2.5 h-3.5 rounded-b-[7px] border border-white/70 opacity-90" style={{ background: bg }} />
    </div>
  );
}

function OutfitWear({ itemId, petType }) {
  const it = getOutfitItem(itemId);
  if (!it) return null;
  const bg =
    itemId === 'outfit_macaron'
      ? 'linear-gradient(180deg,#ffe8f4,#ffd4e8)'
      : itemId === 'outfit_rain'
        ? 'linear-gradient(180deg,#dff3ff,#cce7ff)'
        : itemId === 'outfit_hoodie'
          ? 'linear-gradient(180deg,#ffe7d7,#ffd4b6)'
          : itemId === 'outfit_cloud'
            ? 'linear-gradient(180deg,#ecf5ff,#dfedff)'
            : 'linear-gradient(180deg,#e7f7ee,#d6f0e2)';
  const w = petType === 'seal' || petType === 'cloud' ? 48 : 44;
  return (
    <div className="relative" style={{ width: w, height: 30 }}>
      <div className="absolute left-3 right-3 top-0 h-5 rounded-[12px] border border-white/75" style={{ background: bg }} />
      <div className="absolute inset-x-0 bottom-0 h-[22px] rounded-[14px] border border-white/75 shadow-[0_2px_4px_rgba(140,116,92,.16)]" style={{ background: bg }} />
      <div className="absolute top-5 left-2 right-2 h-[2px] rounded-full bg-white/45" />
    </div>
  );
}

function BagWear({ itemId }) {
  const bg =
    itemId === 'bag_heart'
      ? 'linear-gradient(180deg,#ffe0ea,#ffcddf)'
      : 'linear-gradient(180deg,#e4f6ef,#d0efe2)';
  return (
    <div className="relative w-4 h-5">
      <div className="absolute inset-0 rounded-[6px] border border-white/70" style={{ background: bg }} />
      <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2.5 h-1.5 rounded-full border border-white/70 bg-transparent" />
    </div>
  );
}

function CharmWear({ itemId }) {
  const bg =
    itemId === 'charm_clover'
      ? 'linear-gradient(180deg,#e9f8df,#d5efc2)'
      : itemId === 'charm_moon'
        ? 'linear-gradient(180deg,#eee6ff,#e0d5ff)'
        : itemId === 'charm_bell'
          ? 'linear-gradient(180deg,#fff0cb,#ffe3ac)'
          : 'linear-gradient(180deg,#e3f4ff,#d2e9ff)';
  return <div className="w-3.5 h-3.5 rounded-full border border-white/70 shadow-sm" style={{ background: bg }} />;
}
