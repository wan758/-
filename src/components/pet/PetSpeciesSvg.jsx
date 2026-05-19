import React from 'react';

/** 情绪精灵：由用户情绪诞生的陪伴精灵 */
export default function PetSpeciesSvg({ petType = 'rabbit', mood = 'calm', equipped = {}, compact = true, stage = 2 }) {
  const isHappy = mood === 'happy';
  const isSad = mood === 'sad';
  const isAnxious = mood === 'anxious';
  const isCalm = mood === 'calm';
  
  const eyeRy = isHappy ? 5.5 : isSad ? 3.5 : isAnxious ? 4 : 4.5;
  const tilt = isSad ? -6 : isAnxious ? 2 : 0;
  
  // 根据成长阶段调整大小
  const stageScale = stage === 1 ? 0.75 : stage === 2 ? 1 : stage === 3 ? 1.15 : 1.3;

  // 根据情绪生成表情
  const renderEars = () => {
    if (isSad) {
      return (
        <>
          <path
            d="M24 20 L18 30 L28 28 Z M76 20 L82 30 L72 28 Z"
            fill="url(#pg)"
            stroke="#e5e7eb"
            strokeWidth="1"
            transform="rotate(15 25 25)"
            opacity="0.9"
          />
        </>
      );
    }
    return (
      <>
        <path
          d="M24 18 L20 4 L30 14 Z M76 18 L80 4 L70 14 Z"
          fill="url(#pg)"
          stroke="#e5e7eb"
          strokeWidth="1"
        />
      </>
    );
  };

  const face = {
    cat: (
      <>
        <path d="M24 36 L18 16 L34 28 Z M76 36 L82 16 L66 28 Z" fill="url(#catg)" stroke="#f97316" strokeWidth="1" />
        <ellipse cx="50" cy="50" rx="31" ry="27" fill="url(#catg)" stroke="#f97316" strokeWidth="1.2" />
      </>
    ),
    dog: (
      <>
        <ellipse cx="24" cy="52" rx="8" ry="18" fill="url(#dogg)" stroke="#d97706" strokeWidth="1" transform="rotate(-12 24 52)" />
        <ellipse cx="76" cy="52" rx="8" ry="18" fill="url(#dogg)" stroke="#d97706" strokeWidth="1" transform="rotate(12 76 52)" />
        <ellipse cx="50" cy="52" rx="31" ry="26" fill="url(#dogg)" stroke="#d97706" strokeWidth="1.2" />
        <ellipse cx="64" cy="65" rx="11" ry="6" fill="#f4b97e" opacity="0.55" />
      </>
    ),
    rabbit: (
      <>
        {renderEars()}
        <ellipse cx="50" cy="49" rx="31" ry="27" fill="url(#pg)" stroke="#e5e7eb" strokeWidth="1.2" />
      </>
    ),
    seal: (
      <>
        <ellipse cx="50" cy="54" rx="34" ry="24" fill="url(#se)" stroke="#94a3b8" strokeWidth="1.2" />
        <ellipse cx="28" cy="56" rx="7" ry="4.5" fill="url(#se)" stroke="#94a3b8" strokeWidth="1" transform="rotate(-20 28 56)" />
        <ellipse cx="72" cy="56" rx="7" ry="4.5" fill="url(#se)" stroke="#94a3b8" strokeWidth="1" transform="rotate(20 72 56)" />
        <ellipse cx="50" cy="46" rx="10" ry="7" fill="#f8fafc" opacity="0.95" />
      </>
    ),
    cloud: (
      <>
        <path
          d="M22 56 Q12 46 22 38 Q18 24 35 26 Q42 12 58 18 Q72 10 78 26 Q92 28 88 42 Q98 52 82 58 Q76 68 58 66 Q40 72 28 62 Q14 64 22 56Z"
          fill="url(#cl)"
          stroke="#bae6fd"
          strokeWidth="1.2"
        />
        <ellipse cx="50" cy="47" rx="20" ry="14" fill="#ffffff" opacity="0.35" />
      </>
    ),
  }[petType];

  const body = {
    cat: (
      <>
        <ellipse cx="50" cy="78" rx="24" ry="16" fill="url(#catg)" stroke="#f97316" strokeWidth="1" />
        <ellipse cx="39" cy="90" rx="5.5" ry="3.2" fill="#fed7aa" opacity="0.85" />
        <ellipse cx="61" cy="90" rx="5.5" ry="3.2" fill="#fed7aa" opacity="0.85" />
      </>
    ),
    dog: (
      <>
        <ellipse cx="50" cy="79" rx="27" ry="16" fill="url(#dogg)" stroke="#d97706" strokeWidth="1" />
        <ellipse cx="50" cy="83" rx="10" ry="6" fill="#fff2db" opacity="0.75" />
        <ellipse cx="39" cy="90" rx="6" ry="3.2" fill="#f6cda1" opacity="0.9" />
        <ellipse cx="61" cy="90" rx="6" ry="3.2" fill="#f6cda1" opacity="0.9" />
      </>
    ),
    rabbit: (
      <>
        <ellipse cx="50" cy="78" rx="24" ry="16" fill="url(#pg)" stroke="#e5e7eb" strokeWidth="1" />
        <ellipse cx="50" cy="84" rx="8" ry="5" fill="#ffffff" opacity="0.8" />
        <ellipse cx="40" cy="90" rx="5.5" ry="3" fill="#f9fafb" opacity="0.9" />
        <ellipse cx="60" cy="90" rx="5.5" ry="3" fill="#f9fafb" opacity="0.9" />
      </>
    ),
    seal: (
      <>
        <ellipse cx="50" cy="80" rx="31" ry="14" fill="url(#se)" stroke="#94a3b8" strokeWidth="1" />
        <ellipse cx="50" cy="84" rx="11" ry="4.5" fill="#eef5fb" opacity="0.8" />
        <ellipse cx="38" cy="90" rx="6" ry="3" fill="#d5e3ee" opacity="0.85" />
        <ellipse cx="62" cy="90" rx="6" ry="3" fill="#d5e3ee" opacity="0.85" />
      </>
    ),
    cloud: (
      <>
        <ellipse cx="50" cy="80" rx="29" ry="14" fill="url(#cl)" stroke="#bae6fd" strokeWidth="1" />
        <ellipse cx="50" cy="84" rx="10" ry="4.5" fill="#ffffff" opacity="0.55" />
        <ellipse cx="39" cy="90" rx="5.5" ry="2.8" fill="#e8f4ff" opacity="0.9" />
        <ellipse cx="61" cy="90" rx="5.5" ry="2.8" fill="#e8f4ff" opacity="0.9" />
      </>
    ),
  }[petType];

  const blush = (
    <>
      <ellipse cx="34" cy="55" rx="6" ry="3.5" fill="#fda4af" opacity="0.45" />
      <ellipse cx="66" cy="55" rx="6" ry="3.5" fill="#fda4af" opacity="0.45" />
    </>
  );

  const anchor = OUTFIT_ANCHOR[petType] || OUTFIT_ANCHOR.cat;
  const wearScale = compact ? 0.92 : 1;
  const sceneId = equipped?.scene;
  const scenePetDy = sceneId ? getScenePetLift(sceneId) : 0;

  // 根据阶段渲染不同的精灵形态
  const renderStageForm = () => {
    if (stage === 1) {
      // 情绪蛋阶段 - 温暖发光的蛋
      return (
        <g transform={`translate(0 ${scenePetDy})`}>
          <ellipse cx="50" cy="60" rx="25" ry="30" fill="url(#eggGradient)" stroke="#ffd3b6" strokeWidth="2" />
          <ellipse cx="50" cy="55" rx="20" ry="24" fill="url(#eggInner)" opacity="0.7" />
          {/* 蛋的表情 */}
          <ellipse cx="42" cy="58" rx="4" ry="5" fill="white" />
          <ellipse cx="58" cy="58" rx="4" ry="5" fill="white" />
          <circle cx="42" cy="59" r="2.5" fill="#1f2937" />
          <circle cx="58" cy="59" r="2.5" fill="#1f2937" />
          <path d="M43 68 Q50 73 57 68" fill="none" stroke="#1f2937" strokeWidth="1.5" strokeLinecap="round" />
          <ellipse cx="35" cy="64" rx="4" ry="2.5" fill="#fda4af" opacity="0.5" />
          <ellipse cx="65" cy="64" rx="4" ry="2.5" fill="#fda4af" opacity="0.5" />
        </g>
      );
    }
    
    if (stage === 4) {
      // 守梦兽阶段 - 更加梦幻，更大
      return (
        <g transform={`translate(0 ${scenePetDy}) rotate(${tilt} 50 74) scale(${stageScale})`}>
          {/* 守护光环 */}
          <circle cx="50" cy="50" r="45" fill="none" stroke="url(#dreamAura)" strokeWidth="3" opacity="0.6" />
          {body}
          {equipped?.outfit && renderOutfit(equipped.outfit, anchor.body, wearScale)}
          {face}
          {equipped?.scarf && renderScarf(equipped.scarf, anchor.neck, wearScale)}
          {equipped?.glasses && renderGlasses(equipped.glasses, anchor.eyes, wearScale)}
          {equipped?.hat && renderHat(equipped.hat, anchor.hat, wearScale)}
          {equipped?.bag && renderBag(equipped.bag, anchor.bag, wearScale)}
          {equipped?.charm && renderCharm(equipped.charm, anchor.charm, wearScale)}
        </g>
      );
    }

    return (
      <g transform={`translate(0 ${scenePetDy}) rotate(${tilt} 50 74) scale(${stageScale})`}>
        {body}
        {equipped?.outfit && renderOutfit(equipped.outfit, anchor.body, wearScale)}
        {face}
        {equipped?.scarf && renderScarf(equipped.scarf, anchor.neck, wearScale)}
        {equipped?.glasses && renderGlasses(equipped.glasses, anchor.eyes, wearScale)}
        {equipped?.hat && renderHat(equipped.hat, anchor.hat, wearScale)}
        {equipped?.bag && renderBag(equipped.bag, anchor.bag, wearScale)}
        {equipped?.charm && renderCharm(equipped.charm, anchor.charm, wearScale)}
      </g>
    );
  };

  // 根据情绪渲染表情
  const renderFacialExpression = () => {
    if (stage === 1) return null;

    return (
      <g transform={`translate(0 ${scenePetDy}) rotate(${tilt * 0.5} 50 50) scale(${stageScale})`}>
        <ellipse cx="38" cy="49" rx="5" ry={eyeRy + 1} fill="white" className="pet-eye" />
        <ellipse cx="62" cy="49" rx="5" ry={eyeRy + 1} fill="white" className="pet-eye" />
        <circle cx="38" cy="50" r="3.2" fill="#1f2937" />
        <circle cx="62" cy="50" r="3.2" fill="#1f2937" />

        {/* 焦虑时的额头汗珠 */}
        {isAnxious && (
          <>
            <ellipse cx="70" cy="42" rx="3" ry="4" fill="#87ceeb" opacity="0.7" />
            <circle cx="70" cy="40" r="1.5" fill="#ffffff" opacity="0.5" />
          </>
        )}

        {/* 开心时的微笑 */}
        {isHappy && (
          <path
            d="M40 61 Q50 69 60 61"
            fill="none"
            stroke="#1f2937"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        )}

        {/* 悲伤时的扁嘴 */}
        {isSad && (
          <path
            d="M42 65 Q50 61 58 65"
            fill="none"
            stroke="#1f2937"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        )}

        {/* 平静时的柔和表情 */}
        {isCalm && (
          <path
            d="M44 61 Q50 64 56 61"
            fill="none"
            stroke="#1f2937"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        )}

        {/* 焦虑时的紧张表情 */}
        {isAnxious && (
          <path
            d="M45 62 L55 62"
            fill="none"
            stroke="#1f2937"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        )}
      </g>
    );
  };

  // 平静状态的柔光效果
  const renderCalmGlow = () => {
    if (!isCalm || stage === 1) return null;

    return (
      <g className="pet-glow">
        <ellipse cx="50" cy="55" rx="38" ry="40" fill="url(#calmGlow)" opacity="0.6" />
        <ellipse cx="50" cy="55" rx="30" ry="32" fill="url(#calmGlow2)" opacity="0.4" />
      </g>
    );
  };

  return (
    <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible" aria-hidden>
      <defs>
        <linearGradient id="pg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#f3f4f6" />
        </linearGradient>
        <linearGradient id="catg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fff7ed" />
          <stop offset="100%" stopColor="#fb923c" />
        </linearGradient>
        <linearGradient id="dogg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fff7d6" />
          <stop offset="100%" stopColor="#f4b97e" />
        </linearGradient>
        <linearGradient id="se" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#e2e8f0" />
          <stop offset="100%" stopColor="#94a3b8" />
        </linearGradient>
        <linearGradient id="cl" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f0f9ff" />
          <stop offset="100%" stopColor="#bae6fd" />
        </linearGradient>
        {/* 情绪蛋渐变 */}
        <radialGradient id="eggGradient" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#ffe4c4" />
          <stop offset="50%" stopColor="#ffd3b6" />
          <stop offset="100%" stopColor="#ffaaa5" />
        </radialGradient>
        <radialGradient id="eggInner" cx="40%" cy="35%" r="50%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#fff5ee" />
        </radialGradient>
        {/* 平静状态的柔光 */}
        <radialGradient id="calmGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#87e8de" />
          <stop offset="100%" stopColor="#87e8de00" />
        </radialGradient>
        <radialGradient id="calmGlow2" cx="50%" cy="50%" r="40%">
          <stop offset="0%" stopColor="#b8e0f8" />
          <stop offset="100%" stopColor="#b8e0f800" />
        </radialGradient>
        {/* 守梦兽光环 */}
        <linearGradient id="dreamAura" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#e8d5f7" />
          <stop offset="50%" stopColor="#b8e0f8" />
          <stop offset="100%" stopColor="#87e8de" />
        </linearGradient>
      </defs>

      {/* 平静状态的柔光 */}
      {renderCalmGlow()}

      {/* 场景层 */}
      {sceneId ? (
        <g className="pointer-events-none" opacity={0.97}>
          {renderSceneLayer(sceneId)}
        </g>
      ) : null}

      {/* 影子 */}
      <ellipse cx="50" cy="88" rx="26" ry="8" fill="black" opacity="0.06" />

      {/* 情绪精灵本体 */}
      {renderStageForm()}

      {/* 腮红 */}
      {stage !== 1 && blush}

      {/* 表情 */}
      {renderFacialExpression()}
    </svg>
  );
}

/** 有坐具场景时整体上移，脚底落在道具上 */
function getScenePetLift(sceneId) {
  switch (sceneId) {
    case 'scene_beach_cradle':
    case 'scene_moon_swing':
      return -3.2;
    case 'scene_picnic_meadow':
    case 'scene_sunny_window':
      return -2.5;
    case 'scene_cloud_nest':
      return -2.9;
    case 'scene_starry_rug':
      return -1.3;
    default:
      return 0;
  }
}

/** 画在萌宠身后的场景层（不随 tilt 旋转，保持地平线稳定） */
function renderSceneLayer(id) {
  switch (id) {
    case 'scene_beach_cradle':
      return (
        <g>
          <path d="M6 96 L94 96 L92 100 L8 100 Z" fill="#38bdf8" opacity="0.25" />
          <path d="M10 93 Q50 78 90 93 Q50 88 10 93" fill="#bae6fd" stroke="#7dd3fc" strokeWidth="0.85" />
          <path d="M14 91 Q50 84 86 91" fill="none" stroke="#e0f2fe" strokeWidth="0.55" />
          <ellipse cx="50" cy="88.5" rx="21" ry="4.8" fill="#fffbeb" stroke="#fbbf24" strokeWidth="0.5" opacity="0.92" />
          <path d="M18 92 Q50 87 82 92" fill="none" stroke="#7dd3fc" strokeWidth="0.45" opacity="0.75" />
          <circle cx="78" cy="88" r="2" fill="#fffbeb" opacity="0.85" />
          <circle cx="85" cy="86" r="1.5" fill="#fffbeb" opacity="0.75" />
          <circle cx="72" cy="90" r="1.2" fill="#fffbeb" opacity="0.7" />
          <circle cx="15" cy="89" r="2.5" fill="#fffbeb" opacity="0.8" />
          <circle cx="22" cy="87" r="1.8" fill="#fffbeb" opacity="0.7" />
          <ellipse cx="88" cy="80" rx="4" ry="6" fill="#90cdf4" opacity="0.5" />
          <ellipse cx="12" cy="82" rx="3" ry="5" fill="#90cdf4" opacity="0.4" />
        </g>
      );
    case 'scene_moon_swing':
      return (
        <g>
          <path d="M50 8 L50 28" stroke="#cbd5e1" strokeWidth="0.9" strokeLinecap="round" />
          <path d="M32 28 Q50 22 68 28" fill="none" stroke="#e2e8f0" strokeWidth="1.1" />
          <path d="M38 30 L38 52" stroke="#94a3b8" strokeWidth="0.65" />
          <path d="M62 30 L62 52" stroke="#94a3b8" strokeWidth="0.65" />
          <path
            d="M36 52 Q50 48 64 52 Q62 58 50 60 Q38 58 36 52"
            fill="#f8fafc"
            stroke="#c4b5fd"
            strokeWidth="0.7"
            opacity="0.95"
          />
          <path d="M42 18 Q50 12 58 18" fill="#fef9c3" stroke="#fde047" strokeWidth="0.5" opacity="0.9" />
          <circle cx="25" cy="35" r="1" fill="#ffffff" opacity="0.8" />
          <circle cx="75" cy="40" r="1.2" fill="#ffffff" opacity="0.7" />
          <circle cx="28" cy="55" r="0.8" fill="#ffffff" opacity="0.65" />
          <circle cx="72" cy="58" r="0.9" fill="#ffffff" opacity="0.75" />
          <circle cx="18" cy="48" r="0.7" fill="#ffffff" opacity="0.6" />
          <circle cx="82" cy="45" r="0.8" fill="#ffffff" opacity="0.65" />
          <circle cx="35" cy="65" r="0.6" fill="#fef08a" opacity="0.8" />
          <circle cx="65" cy="62" r="0.7" fill="#fef08a" opacity="0.75" />
        </g>
      );
    case 'scene_picnic_meadow':
      return (
        <g>
          <ellipse cx="50" cy="96" rx="44" ry="6" fill="#bbf7d0" opacity="0.5" />
          <ellipse cx="50" cy="93" rx="38" ry="4" fill="#86efac" opacity="0.4" />
          <rect x="26" y="86" width="16" height="10" rx="2" fill="#fde68a" stroke="#f59e0b" strokeWidth="0.5" opacity="0.92" />
          <rect x="28" y="82" width="12" height="6" rx="1" fill="#fcd34d" opacity="0.75" />
          <circle cx="68" cy="90" r="3.5" fill="#fca5a5" opacity="0.9" />
          <circle cx="75" cy="88" r="3" fill="#fdba74" opacity="0.9" />
          <circle cx="65" cy="93" r="2.5" fill="#a7f3d0" opacity="0.85" />
          <circle cx="80" cy="92" r="2" fill="#fda4af" opacity="0.8" />
          <circle cx="18" cy="91" r="2.5" fill="#fdba74" opacity="0.85" />
          <circle cx="22" cy="89" r="2" fill="#fca5a5" opacity="0.8" />
          <ellipse cx="82" cy="78" rx="8" ry="12" fill="#90cdf4" opacity="0.4" />
          <rect x="78" y="70" width="10" height="14" rx="1" fill="#4299e1" opacity="0.3" />
          <ellipse cx="18" cy="76" rx="6" ry="10" fill="#c6f6d5" opacity="0.5" />
          <ellipse cx="18" cy="68" rx="8" ry="6" fill="#68d391" opacity="0.4" />
          <path d="M32 72 Q36 68 34 62" stroke="#68d391" strokeWidth="0.8" fill="none" />
          <path d="M34 70 Q38 66 36 60" stroke="#68d391" strokeWidth="0.7" fill="none" />
          <circle cx="28" cy="94" r="1.5" fill="#fca5a5" opacity="0.7" />
          <circle cx="35" cy="95" r="1.2" fill="#a7f3d0" opacity="0.75" />
          <circle cx="72" cy="95" r="1.3" fill="#fdba74" opacity="0.7" />
          <circle cx="78" cy="96" r="1.5" fill="#fda4af" opacity="0.75" />
        </g>
      );
    case 'scene_cloud_nest':
      return (
        <g>
          <ellipse cx="50" cy="94" rx="40" ry="6" fill="#e0f2fe" opacity="0.6" />
          <ellipse cx="32" cy="92" rx="14" ry="5" fill="#ffffff" opacity="0.8" />
          <ellipse cx="68" cy="92" rx="14" ry="5" fill="#ffffff" opacity="0.8" />
          <ellipse cx="50" cy="90" rx="22" ry="6" fill="#f0f9ff" stroke="#bae6fd" strokeWidth="0.5" opacity="0.95" />
          <ellipse cx="20" cy="88" rx="10" ry="4" fill="#ffffff" opacity="0.6" />
          <ellipse cx="80" cy="87" rx="8" ry="3.5" fill="#ffffff" opacity="0.55" />
          <ellipse cx="45" cy="86" rx="16" ry="5" fill="#f0f9ff" opacity="0.85" />
          <ellipse cx="55" cy="85" rx="14" ry="4.5" fill="#ffffff" opacity="0.7" />
          <circle cx="25" cy="96" r="1" fill="#bae6fd" opacity="0.5" />
          <circle cx="75" cy="95" r="1.2" fill="#bae6fd" opacity="0.45" />
          <circle cx="40" cy="97" r="0.8" fill="#e0f2fe" opacity="0.6" />
          <circle cx="60" cy="96" r="0.9" fill="#e0f2fe" opacity="0.55" />
        </g>
      );
    case 'scene_starry_rug':
      return (
        <g>
          <ellipse cx="50" cy="95" rx="42" ry="5" fill="#312e81" opacity="0.4" />
          <circle cx="28" cy="91" r="1.2" fill="#fde68a" opacity="0.95" />
          <circle cx="44" cy="89" r="0.9" fill="#fef08a" opacity="0.9" />
          <circle cx="58" cy="92" r="1" fill="#fef9c3" opacity="0.85" />
          <circle cx="72" cy="90" r="0.8" fill="#fef08a" opacity="0.8" />
          <circle cx="20" cy="89" r="0.6" fill="#c4b5fd" opacity="0.7" />
          <circle cx="35" cy="93" r="0.5" fill="#e9d5ff" opacity="0.65" />
          <circle cx="65" cy="88" r="0.7" fill="#fde68a" opacity="0.75" />
          <circle cx="80" cy="91" r="0.5" fill="#c4b5fd" opacity="0.6" />
          <circle cx="15" cy="92" r="0.4" fill="#fef08a" opacity="0.6" />
          <circle cx="85" cy="93" r="0.45" fill="#e9d5ff" opacity="0.55" />
          <circle cx="50" cy="87" r="1.5" fill="#fef08a" opacity="0.6" />
          <circle cx="42" cy="94" r="0.5" fill="#c4b5fd" opacity="0.5" />
          <circle cx="58" cy="86" r="0.4" fill="#fef9c3" opacity="0.65" />
        </g>
      );
    case 'scene_sunny_window':
      return (
        <g>
          <rect x="12" y="58" width="76" height="38" rx="2" fill="#fffbeb" stroke="#fcd34d" strokeWidth="0.6" opacity="0.55" />
          <path d="M50 58 V96 M12 77 H88" stroke="#fde68a" strokeWidth="0.45" opacity="0.65" />
          <ellipse cx="50" cy="96" rx="36" ry="4.5" fill="#fef3c7" opacity="0.45" />
          <ellipse cx="68" cy="70" rx="6" ry="4" fill="#fef9c3" opacity="0.5" />
          <ellipse cx="32" cy="72" rx="5" ry="3.5" fill="#fef08a" opacity="0.45" />
          <ellipse cx="78" cy="85" rx="4" ry="3" fill="#fef3c7" opacity="0.4" />
          <rect x="28" y="88" width="8" height="6" rx="1" fill="#fef08a" opacity="0.6" />
          <rect x="64" y="86" width="10" height="8" rx="1" fill="#fef9c3" opacity="0.55" />
          <circle cx="30" cy="94" r="1.5" fill="#fde68a" opacity="0.7" />
          <circle cx="70" cy="95" r="1.2" fill="#fef08a" opacity="0.65" />
        </g>
      );
    default:
      return null;
  }
}

/** neck：下颌与胸口之间，需低于嘴(约 y61)避免挡嘴 */
const OUTFIT_ANCHOR = {
  cat: { hat: { x: 50, y: 19 }, eyes: { x: 50, y: 49 }, neck: { x: 50, y: 71 }, body: { x: 50, y: 74 }, bag: { x: 71, y: 72 }, charm: { x: 29, y: 66 } },
  dog: { hat: { x: 50, y: 21 }, eyes: { x: 50, y: 50 }, neck: { x: 50, y: 72 }, body: { x: 50, y: 75 }, bag: { x: 72, y: 73 }, charm: { x: 29, y: 67 } },
  rabbit: { hat: { x: 50, y: 17 }, eyes: { x: 50, y: 48 }, neck: { x: 50, y: 70 }, body: { x: 50, y: 73 }, bag: { x: 71, y: 72 }, charm: { x: 28, y: 66 } },
  seal: { hat: { x: 50, y: 22 }, eyes: { x: 50, y: 50 }, neck: { x: 50, y: 73 }, body: { x: 50, y: 77 }, bag: { x: 73, y: 75 }, charm: { x: 30, y: 69 } },
  cloud: { hat: { x: 50, y: 22 }, eyes: { x: 50, y: 50 }, neck: { x: 50, y: 74 }, body: { x: 50, y: 78 }, bag: { x: 73, y: 76 }, charm: { x: 30, y: 69 } },
};

/** 先平移到锚点，再单独 scale，避免 translate+scale 从画布原点缩放导致裁切/偏移 */
function anchorScale(p, s, children) {
  return (
    <g transform={`translate(${p.x} ${p.y})`}>
      <g transform={`scale(${s})`}>{children}</g>
    </g>
  );
}

function renderHat(id, p, s) {
  const c = id === 'hat_beret' ? '#ffd2e6' : id === 'hat_party' ? '#ffd59d' : '#ffe7c8';
  return anchorScale(p, s, (
    <>
      <ellipse cx="0" cy="2" rx="10" ry="3.2" fill="#fff3e1" stroke="#fff" strokeWidth="0.9" />
      <ellipse cx="0" cy="-2" rx="6.5" ry="5" fill={c} stroke="#fff" strokeWidth="0.9" />
    </>
  ));
}

function renderGlasses(id, p, s) {
  const stroke = id === 'glass_sun' ? '#87684e' : id === 'glass_star' ? '#b28a3c' : '#7a685a';
  return anchorScale(p, s, (
    <>
      <ellipse cx="-12" cy="0.5" rx="5.5" ry="4.8" fill="rgba(255,255,255,.38)" stroke={stroke} strokeWidth="1.65" />
      <ellipse cx="12" cy="0.5" rx="5.5" ry="4.8" fill="rgba(255,255,255,.38)" stroke={stroke} strokeWidth="1.65" />
      <path d="M-6.5 0.5 H6.5" stroke={stroke} strokeWidth="1.45" strokeLinecap="round" />
      <path d="M-17.5 0.5 L-21 2" stroke={stroke} strokeWidth="1.25" strokeLinecap="round" />
      <path d="M17.5 0.5 L21 2" stroke={stroke} strokeWidth="1.25" strokeLinecap="round" />
    </>
  ));
}

function renderScarf(id, p, s) {
  const bg = id === 'scarf_knit' ? '#c8ead7' : id === 'scarf_stripe' ? '#ffd8b0' : '#ffd7e7';
  return anchorScale(p, s, (
    <>
      <ellipse cx="0" cy="2.2" rx="13.5" ry="5" fill={bg} stroke="#fff" strokeWidth="1.05" />
      <ellipse cx="0" cy="3.2" rx="10.5" ry="3.6" fill={bg} stroke="rgba(255,255,255,.75)" strokeWidth="0.85" opacity="0.92" />
      <rect x="3.2" y="5" width="4.5" height="9" rx="2.2" fill={bg} stroke="#fff" strokeWidth="1" />
      <rect x="-7.2" y="5.2" width="4" height="7.5" rx="2" fill={bg} stroke="#fff" strokeWidth="0.9" opacity="0.96" />
    </>
  ));
}

function renderOutfit(id, p, s) {
  const bg = id === 'outfit_macaron' ? '#ffd9ea' : id === 'outfit_rain' ? '#d5ecff' : id === 'outfit_hoodie' ? '#ffdcbc' : id === 'outfit_cloud' ? '#e2eefe' : '#d7efe1';
  return anchorScale(p, s, (
    <>
      <path d="M-14 -9 Q-9 -13 -5 -9 H5 Q9 -13 14 -9 V9 Q14 13 10 13 H-10 Q-14 13 -14 9 Z" fill={bg} stroke="#fff" strokeWidth="1" />
      <path d="M-8 -4 H8" stroke="rgba(255,255,255,.55)" strokeWidth="1.4" strokeLinecap="round" />
    </>
  ));
}

function renderBag(id, p, s) {
  const bg = id === 'bag_heart' ? '#ffd0df' : '#d5efe3';
  return anchorScale(p, s, (
    <>
      <rect x="-3.8" y="-4.2" width="7.6" height="9.2" rx="2.2" fill={bg} stroke="#fff" strokeWidth="1" />
      <path d="M-2.2 -4.2 Q0 -6 2.2 -4.2" fill="none" stroke="#fff" strokeWidth="0.9" />
    </>
  ));
}

function renderCharm(id, p, s) {
  const bg = id === 'charm_clover' ? '#d9efc4' : id === 'charm_moon' ? '#e0d7ff' : id === 'charm_bell' ? '#ffe3b1' : '#d7eaff';
  return anchorScale(p, s, <circle r="3.3" fill={bg} stroke="#fff" strokeWidth="1" />);
}
